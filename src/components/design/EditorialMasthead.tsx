import type { ReactNode } from 'react';
import { BRAND_ASSETS } from '../../data/brandAssets';

export interface EditorialMastheadProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  photo?: 'makkah' | 'madinah' | 'none';
  tone?: 'dark' | 'light';
  children?: ReactNode;
  className?: string;
}

/**
 * Reusable, art-directed chapter architecture. No bordered cards and no
 * independent arbitrary heading sizes across the interior pages.
 *
 * AI-created imagery is used only as illustrative atmosphere (not documentary).
 */
export function EditorialMasthead({
  index,
  eyebrow,
  title,
  description,
  photo = 'none',
  tone = 'dark',
  children,
  className = '',
}: EditorialMastheadProps) {
  const isLight = tone === 'light';
  const src =
    photo === 'makkah'
      ? BRAND_ASSETS.makkahEditorialPhotoUrl
      : photo === 'madinah'
        ? BRAND_ASSETS.madinahEditorialPhotoUrl
        : undefined;

  return (
    <section className={'lbk-page-intro ' + (isLight ? 'lbk-page-intro--light ' : '') + className}>
      {src ? (
        <>
          <div className="lbk-page-intro__visual" aria-hidden="true">
            <img src={src} alt="" loading="eager" decoding="async" />
          </div>
          <span className="lbk-page-intro__note">Sinematik atmosfer · Sanatsal tasvir</span>
        </>
      ) : (
        <div
          aria-hidden="true"
          className="lbk-page-intro__visual opacity-50"
          style={{
            background:
              'radial-gradient(ellipse 45% 65% at 70% 30%,rgba(182,145,85,.24),transparent 75%),repeating-linear-gradient(102deg,transparent 0,transparent 165px,rgba(184,151,90,.06) 166px,transparent 167px),linear-gradient(135deg,#211710,#0B0A09)',
          }}
        />
      )}
      <div className="lbk-page-intro__wash" aria-hidden="true" />
      <div className="lbk-container lbk-page-intro__content relative z-10">
        <div className="flex items-center gap-5">
          <span className="lbk-number">{index}</span>
          <span className="h-px w-8 bg-[#B8975A]/70" aria-hidden="true" />
          <p className="lbk-overline">{eyebrow}</p>
        </div>
        <h1 className={'lbk-page-intro__title max-w-[1020px] ' + (isLight ? 'text-[#241A13]' : 'text-[#F6F0E5]')}>{title}</h1>
        {description && <p className="lbk-lead max-w-[650px]">{description}</p>}
        {children && <div className="lbk-page-intro__actions">{children}</div>}
      </div>
    </section>
  );
}
