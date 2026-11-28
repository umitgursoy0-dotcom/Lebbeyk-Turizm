import { Link } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { contactEnquirySchema, type SubmissionConfirmation } from '../lib/validation';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: 'program-bilgi' as
      | 'program-bilgi'
      | 'ozel-grup'
      | 'konaklama-danismanlik'
      | 'kurumsal-isbirligi'
      | 'diger',
    message: '',
    privacyNoticeAcknowledged: false,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = contactEnquirySchema.safeParse(formData);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const body = await response.json();

      if (!response.ok || !body.ok) {
        if (body.fieldErrors) setFieldErrors(body.fieldErrors);
        setServerError(body.message || 'İletişim talebi sunucu tarafından doğrulanamadı.');
        return;
      }

      setConfirmation(body as SubmissionConfirmation);
    } catch {
      setServerError(
        'Çevrimiçi iletişim formu şu anda sunucuya erişemiyor. Lütfen daha sonra tekrar deneyin veya doğrulanmış kurumsal iletişim kanallarını kullanın.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="İletişim"
        description="Lebbeyk Turizm danışmanlık ve iletişim kanalları. Doğrulanmış sunucu tabanlı iletişim formu ile sorularınızı iletin."
      />

      <EditorialMasthead
        index="08"
        eyebrow="İLETİŞİM · LEBBEYK DANIŞMANLIK MASASI"
        title="Konuşarak başlayalım."
        description="Bireysel veya aile umresi, özel grup planlaması ya da hazırlık süreciyle ilgili tüm sorularınızı aşağıdaki doğrulanmış form aracılığıyla iletebilirsiniz."
        photo="madinah"
        tone="light"
      />

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left: Verified Contact Channel Information */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border-t border-[#D7C5A5]/20 bg-[#15100D]/35 p-7 space-y-6">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">Kurumsal Kanallar</h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-[#B8975A] shrink-0" />
                  <div>
                    <p className="text-xs text-[#D7C5A5]/60">Telefon & WhatsApp</p>
                    <p className="mt-1 text-[#F3ECE0]">
                      {COMPANY_CONFIG.phone ?? 'Resmî hat yapılandırma bekleniyor'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-[#B8975A] shrink-0" />
                  <div>
                    <p className="text-xs text-[#D7C5A5]/60">E-posta</p>
                    <p className="mt-1 text-[#F3ECE0]">
                      {COMPANY_CONFIG.email ?? 'Resmî e-posta yapılandırma bekleniyor'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#B8975A] shrink-0" />
                  <div>
                    <p className="text-xs text-[#D7C5A5]/60">Ofis Adresi</p>
                    <p className="mt-1 text-[#F3ECE0]">
                      {COMPANY_CONFIG.address ?? 'Doğrulanmış ofis adresi yapılandırma bekleniyor'}
                    </p>
                  </div>
                </div>
              </div>

              <p className="border-t border-[#D7C5A5]/12 pt-4 text-xs leading-relaxed text-[#D7C5A5]/65">
                {COMPANY_CONFIG.workingHoursNote} Kurgusal telefon numarası veya adres yayınlanmaz;
                tüm kurumsal bilgiler ortam değişkenlerinden (`VITE_COMPANY_*`) doğrulanarak yüklenir.
              </p>
            </div>
          </aside>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-8">
            {confirmation ? (
              <div
                role="status"
                className="border border-[#B8975A]/45 bg-[#14100C] p-8 sm:p-10 space-y-5"
              >
                <div className="flex items-center gap-2.5 text-[#B8975A]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-xs tracking-[0.16em]">SUNUCU ONAYI TAMAMLANDI</span>
                </div>
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">Mesajınız Kaydedildi.</h2>
                <p className="text-sm leading-relaxed text-[#D7C5A5]/85">{confirmation.message}</p>
                <p className="font-mono text-sm text-[#B8975A] tabular-nums">
                  Referans Kodu: {confirmation.referenceCode}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmation(null);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      topic: 'program-bilgi',
                      message: '',
                      privacyNoticeAcknowledged: false,
                    });
                  }}
                  className="border border-[#D7C5A5]/30 px-5 py-2.5 text-xs text-[#F3ECE0]"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="lbk-field border-t border-[#D7C5A5]/20 bg-[#15100D]/45 p-7 sm:p-10 space-y-6"
              >
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">Danışmanlık Mesajı Gönderin</h2>

                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-400/40 bg-red-950/35 p-4 text-sm text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>{serverError}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="c-name" className="block text-xs text-[#D7C5A5]/80 mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="Adınız ve soyadınız"
                      className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-red-300">{fieldErrors.fullName[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-xs text-[#D7C5A5]/80 mb-2">
                      E-posta *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      placeholder="ornek@eposta.com"
                      className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-300">{fieldErrors.email[0]}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-phone" className="block text-xs text-[#D7C5A5]/80 mb-2">
                      Telefon *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+90 5XX XXX XX XX"
                      className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-red-300">{fieldErrors.phone[0]}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="c-topic" className="block text-xs text-[#D7C5A5]/80 mb-2">
                      Konu
                    </label>
                    <select
                      id="c-topic"
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          topic: e.target.value as typeof formData.topic,
                        }))
                      }
                      className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                    >
                      <option value="program-bilgi">Umre Programları Hakkında Bilgi</option>
                      <option value="ozel-grup">Özel Aile / Kurum Grubu Planlaması</option>
                      <option value="konaklama-danismanlik">Konaklama ve Mesafe Danışmanlığı</option>
                      <option value="kurumsal-isbirligi">Kurumsal İş Birliği</option>
                      <option value="diger">Diğer</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="c-msg" className="block text-xs text-[#D7C5A5]/80 mb-2">
                      Mesajınız *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      placeholder="Sorularınızı, dönem düşüncenizi veya özel taleplerinizi paylaşabilirsiniz..."
                      className="w-full border border-[#D7C5A5]/22 bg-[#0B0A09] p-3.5 text-sm text-[#F3ECE0]"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 text-xs text-red-300">{fieldErrors.message[0]}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 text-xs leading-relaxed text-[#D7C5A5]/85">
                      <input
                        type="checkbox"
                        checked={formData.privacyNoticeAcknowledged}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, privacyNoticeAcknowledged: e.target.checked }))
                        }
                        className="mt-0.5 h-4 w-4 accent-[#B8975A]"
                      />
                      <span>
                        <Link to="/kvkk-aydinlatma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[#E2C28B]">KVKK Aydınlatma Metni</Link>'ni okudum ve kişisel verilerimin talebime yanıt verilmesi amacıyla işlenmesi hakkında bilgilendirildim. Bu beyan pazarlama izni değildir.
                      </span>
                    </label>
                    {fieldErrors.privacyNoticeAcknowledged && (
                      <p className="mt-1.5 text-xs text-red-300">{fieldErrors.privacyNoticeAcknowledged[0]}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#B8975A] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Gönderiliyor...' : 'Mesajı Gönder'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
