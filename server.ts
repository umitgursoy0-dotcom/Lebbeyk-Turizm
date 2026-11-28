import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { contactEnquirySchema, preReservationSchema } from './src/lib/validation.ts';
import { getGoogleReviewFeed } from './src/lib/googleReviewFeed.ts';

// Derive build paths from this file rather than an environment-specific cwd.
const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');

async function ensureProductionAssets(): Promise<void> {
  try {
    await fs.access(DIST_INDEX);
    return;
  } catch {
    console.warn('Production Vite assets missing. Building frontend before accepting requests...');
  }

  // Some preview hosts launch server.ts directly, bypassing npm's prestart hook.
  // Building here avoids serving a missing dist/index.html as an opaque ENOENT.
  try {
    execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
      cwd: PROJECT_ROOT,
      stdio: 'inherit',
      timeout: 180_000,
      env: process.env,
    });
    await fs.access(DIST_INDEX);
  } catch (error) {
    console.error('Production assets could not be generated. Check Vite build output and install dev dependencies.');
    throw error;
  }
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');

interface StoredSubmissions {
  enquiries: Array<{
    referenceCode: string;
    submittedAt: string;
    payload: Record<string, unknown>;
  }>;
  preReservations: Array<{
    referenceCode: string;
    submittedAt: string;
    payload: Record<string, unknown>;
  }>;
}

// Simple in-memory rate limiter per IP (20 requests / 15 minutes)
const rateBucket = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 20;

function checkRateLimit(req: Request): boolean {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function readSubmissions(): Promise<StoredSubmissions> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredSubmissions>;
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      preReservations: Array.isArray(parsed.preReservations) ? parsed.preReservations : [],
    };
  } catch {
    return { enquiries: [], preReservations: [] };
  }
}

async function writeSubmissions(data: StoredSubmissions): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  // Ensure resolved path remains strictly inside DATA_DIR
  if (!SUBMISSIONS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  const tmpFile = `${SUBMISSIONS_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tmpFile, SUBMISSIONS_FILE);
}

function generateReferenceCode(prefix: 'ILT' | 'ONR'): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `LBK-${prefix}-${year}-${token}`;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const STATIC_SITEMAP_ROUTES = [
  '/',
  '/umre-programlari',
  '/umre-takvimi',
  '/mekke-medine',
  '/ziyaret-noktalari',
  '/otellerimiz',
  '/basinda-biz',
  '/odullerimiz',
  '/hizmetler',
  '/umre-rehberi',
  '/yolculuk-merkezi',
  '/yolculuk-galerisi',
  '/rehberlerimiz',
  '/misafir-deneyimleri',
  '/hakkimizda',
  '/sss',
  '/iletisim',
  '/kurumsal-belgeler',
  '/kvkk-aydinlatma',
  '/gizlilik-politikasi',
  '/cerez-politikasi',
  '/veri-sahibi-basvurusu',
  '/on-rezervasyon-kosullari',
  '/program-karsilastir',
  '/on-rezervasyon',
];

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Permanent redirects for retired duplicate addresses. Keep React Navigate
  // fallbacks for hosts serving the Vite bundle without the Express layer.
  app.get('/konaklama', (_req: Request, res: Response) => res.redirect(308, '/otellerimiz'));
  app.get('/konaklama/:slug', (_req: Request, res: Response) => res.redirect(308, '/otellerimiz#konaklama-standartlari'));
  app.get('/umre-programlari/:slug', (_req: Request, res: Response) => res.redirect(308, '/umre-programlari'));

  // Health & backend capability status (zero PII exposed)
  app.get('/api/health', (_req: Request, res: Response) => {
    const firestoreConfigured = Boolean(process.env.FIREBASE_PROJECT_ID);
    res.json({
      status: 'ok',
      service: 'lebbeyk-turizm-api',
      storageMode: firestoreConfigured ? 'firestore' : 'server-file-store',
      firestoreConfigured,
      timestamp: new Date().toISOString(),
    });
  });

  // Live, server-side Google review feed. Never expose Google API/OAuth credentials.
  app.get('/api/google-reviews', async (_req: Request, res: Response) => {
    const feed = await getGoogleReviewFeed();
    res.set('Cache-Control', 'no-store');
    res.status(200).json(feed);
  });

  // Dynamic Turkish sitemap.xml
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host') || 'localhost:3000'}`).replace(
      /\/$/,
      '',
    );
    const urls = STATIC_SITEMAP_ROUTES.map(
      (route) =>
        `  <url>\n    <loc>${escapeXml(`${baseUrl}${route}`)}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`,
    ).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
  });

  // Validated Contact Enquiry endpoint
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    if (!checkRateLimit(req)) {
      res.status(429).json({
        ok: false,
        message: 'Çok fazla talep gönderildi. Lütfen kısa bir süre sonra tekrar deneyin.',
      });
      return;
    }

    const parsed = contactEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        message: 'Form alanlarında doğrulama hatası bulunuyor.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    try {
      const referenceCode = generateReferenceCode('ILT');
      const submittedAt = new Date().toISOString();
      const store = await readSubmissions();
      store.enquiries.push({
        referenceCode,
        submittedAt,
        payload: parsed.data,
      });
      await writeSubmissions(store);

      res.status(201).json({
        ok: true,
        referenceCode,
        submittedAt,
        storageMode: 'server-file-store',
        message: 'İletişim talebiniz sunucu tarafından doğrulandı ve güvenli olarak kaydedildi.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        message: 'Talebiniz kaydedilirken geçici bir sunucu hatası oluştu. Lütfen tekrar deneyin.',
      });
    }
  });

  // Validated Pre-Reservation Enquiry endpoint
  app.post('/api/pre-reservations', async (req: Request, res: Response) => {
    if (!checkRateLimit(req)) {
      res.status(429).json({
        ok: false,
        message: 'Çok fazla ön kayıt talebi gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.',
      });
      return;
    }

    const parsed = preReservationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        message: 'Ön rezervasyon bilgilerinde eksik veya hatalı alanlar var.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    try {
      const referenceCode = generateReferenceCode('ONR');
      const submittedAt = new Date().toISOString();
      const store = await readSubmissions();
      store.preReservations.push({
        referenceCode,
        submittedAt,
        payload: parsed.data,
      });
      await writeSubmissions(store);

      res.status(201).json({
        ok: true,
        referenceCode,
        submittedAt,
        storageMode: 'server-file-store',
        message: 'Ön rezervasyon talebiniz doğrulandı. Danışman ekibimiz güncel program ve fiyat onayı için sizinle iletişime geçecektir.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        message: 'Ön rezervasyon talebi kaydedilemedi. Lütfen daha sonra tekrar deneyin.',
      });
    }
  });

  // Reject unknown API routes with JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, message: 'API uç noktası bulunamadı.' });
  });

  const isProd =
    process.env.NODE_ENV === 'production' ||
    Boolean(process.env.K_SERVICE) ||
    process.env.npm_lifecycle_event === 'start';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    await ensureProductionAssets();
    app.use(express.static(DIST_DIR));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(DIST_INDEX);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Lebbeyk Turizm server running on http://0.0.0.0:${PORT} (mode=${isProd ? 'production' : 'development'})`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

createApp().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
