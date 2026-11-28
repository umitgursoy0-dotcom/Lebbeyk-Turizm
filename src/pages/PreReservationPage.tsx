import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso } from '../data/lebbeykTourInventory';
const availableFlights=SOURCE_FLIGHTS.filter(f=>f.departureDate>=localTodayIso()).sort((a,b)=>a.departureDate.localeCompare(b.departureDate));
const months=[...new Set(availableFlights.map(f=>f.departureDate.slice(0,7)))];
const monthName=(m:string)=>new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric'}).format(new Date(m+'-01T12:00:00'));
const departureCityOf=(route:string)=>{const code=route.split('-')[0].toUpperCase(); return code==='ESB'?'Ankara':code==='SAW'||code==='İST'||code==='IST'?'İstanbul':'';};

import { preReservationSchema, type SubmissionConfirmation } from '../lib/validation';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';
import { COMPANY_CONFIG } from '../data/companyConfig';

export function PreReservationPage() {
  const [searchParams] = useSearchParams();
  const flight = SOURCE_FLIGHTS.find(item => item.id === searchParams.get('ucus'));
  const initialProgram = flight?.id || (searchParams.get('program') && (searchParams.get('program') === 'ozel-aile-grubu' || SOURCE_FLIGHTS.some(f=>f.id===searchParams.get('program'))) ? searchParams.get('program')! : 'ozel-aile-grubu');
  const initialMonth = searchParams.get('donem') && searchParams.get('donem') !== 'all'
    ? searchParams.get('donem')!
    : flight?.departureDate.slice(0,7) || months[0] || '2027-01';
  const initialTravelers = Math.max(1, Number(searchParams.get('yolcu')) || 2);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    programSlug: initialProgram,
    preferredMonth: initialMonth,
    durationPreference: (['7-gun','10-gun','14-gun'].includes(searchParams.get('sure') || '') ? searchParams.get('sure') : 'esnek') as '7-gun' | '10-gun' | '14-gun' | 'esnek',
    travelerCount: initialTravelers,
    roomOccupancy: (['2-kisilik','3-kisilik','4-kisilik','aile-odasi'].includes(searchParams.get('oda') || '') ? searchParams.get('oda') : '2-kisilik') as '2-kisilik' | '3-kisilik' | '4-kisilik' | 'aile-odasi',
    departureCity: flight ? departureCityOf(flight.departureRoute) : 'İstanbul',
    fullName: '',
    email: '',
    phone: '',
    specialNotes: '',
    privacyNoticeAcknowledged: false,
  });

  const currentFlight = SOURCE_FLIGHTS.find(item => item.id === formData.programSlug);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = preReservationSchema.safeParse(formData);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/pre-reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const body = await response.json();
      if (!response.ok || !body.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        setServerError(
          body.message || 'Ön rezervasyon talebi sunucu tarafından onaylanamadı. Lütfen alanları kontrol edin.',
        );
        return;
      }

      setConfirmation(body as SubmissionConfirmation);
    } catch {
      setServerError(
        'Çevrimiçi ön rezervasyon sunucusuna şu anda ulaşılamıyor. Lütfen iletişim sayfamızdan doğrulanmış danışman kanallarını kontrol edin.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Ön Rezervasyon"
        description="Lebbeyk Turizm çok adımlı umre ön rezervasyon ve danışmanlık talep formu. Bağlayıcı ödeme olmadan dönem ve oda tercihinizi iletin."
      />

      <EditorialMasthead
        index="07"
        eyebrow="ÖN REZERVASYON · BAĞLAYICI OLMAYAN DANIŞMANLIK"
        title="Yolculuğunuz burada başlar."
        description="Bu form kesin satış veya ödeme taahhüdü oluşturmaz. Tercihleriniz sunucumuzda doğrulandıktan sonra güncel uçuş, otel ve tarife onayı için size dönüş yapılır."
        photo="makkah"
        tone="light"
      />

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
          {confirmation ? (
            <div
              role="status"
              className="border border-[#B8975A]/50 bg-[#14100C] p-8 sm:p-12 space-y-6"
            >
              <div className="flex items-center gap-3 text-[#B8975A]">
                <CheckCircle2 className="h-6 w-6 shrink-0" />
                <span className="text-xs tracking-[0.18em]">SUNUCU TARAFINDAN ONAYLANDI</span>
              </div>
              <h2 className="font-editorial text-3xl text-[#F3ECE0] sm:text-4xl">
                Ön Rezervasyon Talebiniz Alındı.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#D7C5A5]/85">
                {confirmation.message}
              </p>

              <dl className="grid grid-cols-1 gap-4 border-y border-[#D7C5A5]/15 py-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[#D7C5A5]/60">Takip Kodu</dt>
                  <dd className="mt-1 font-mono text-base text-[#B8975A] tabular-nums">
                    {confirmation.referenceCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#D7C5A5]/60">Kayıt Zamanı</dt>
                  <dd className="mt-1 font-mono text-xs text-[#F3ECE0] tabular-nums">
                    {new Date(confirmation.submittedAt).toLocaleString('tr-TR')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#D7C5A5]/60">Başvuru Sahibi</dt>
                  <dd className="mt-1 text-[#F3ECE0]">{formData.fullName}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/"
                  className="bg-[#B8975A] px-6 py-3 text-xs font-medium text-[#0B0A09]"
                >
                  Ana Sayfaya Dön
                </Link>
                <Link
                  to="/umre-rehberi"
                  className="border border-[#D7C5A5]/30 px-6 py-3 text-xs text-[#F3ECE0]"
                >
                  Umre Hazırlık Rehberini Oku
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="lbk-field space-y-8">
              {/* Step Indicator */}
              <div
                role="tablist"
                aria-label="Ön rezervasyon adımları"
                className="grid grid-cols-3 border-b border-[#D7C5A5]/20 bg-[#15100D]/45"
              >
                {[
                  { id: 1 as const, num: '01', label: 'Dönem & Kurgu' },
                  { id: 2 as const, num: '02', label: 'Yolcu & Oda' },
                  { id: 3 as const, num: '03', label: 'İletişim & Onay' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={step === item.id}
                    onClick={() => setStep(item.id)}
                    className={`flex items-center justify-center gap-2 border-r border-[#D7C5A5]/12 px-4 py-4 text-xs transition-colors last:border-r-0 ${
                      step === item.id
                        ? 'bg-[#B8975A] font-semibold text-[#0B0A09]'
                        : 'text-[#D7C5A5]/75 hover:text-[#F3ECE0]'
                    }`}
                  >
                    <span className="font-mono tabular-nums">{item.num}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                ))}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-red-400/40 bg-red-950/35 p-4 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p>{serverError}</p>
                    {COMPANY_CONFIG.phone && (
                      <p className="mt-1 text-xs">
                        Doğrulanmış İletişim Hattı: {COMPANY_CONFIG.phone}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="border-t border-[#D7C5A5]/20 bg-[#15100D]/60 p-7 sm:p-10 space-y-6">
                {step === 1 && (
                  <>
                    <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                      01. Uçuş Planı ve Dönem Tercihi
                    </h2>
                    {flight && <div className="rounded-xl border border-[#B8975A]/35 bg-[#C5A170]/10 p-4 text-sm leading-relaxed text-[#E5D0AE]">
                      <strong className="text-[#ECD4AA]">Seçilen uçuş:</strong> {flight.id} · {flight.departureDate} · {flight.days} gün.
                      <span className="mt-1 block text-xs text-[#C9B69A]">Tur kodu ve tarihiniz özel notlarınıza eklendi; kesin fiyat ve müsaitlik teyide tabidir.</span>
                    </div>}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="pre-program" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          İlgilendiğiniz Uçuş Planı
                        </label>
                        <select
                          id="pre-program"
                          value={formData.programSlug}
                          onChange={(e) =>
                            setFormData((prev) => { const f=SOURCE_FLIGHTS.find(x=>x.id===e.target.value); return { ...prev, programSlug: e.target.value, preferredMonth:f?.departureDate.slice(0,7)||prev.preferredMonth, departureCity:f ? departureCityOf(f.departureRoute)||prev.departureCity:prev.departureCity, durationPreference: f && [7,10,14].includes(f.days) ? (String(f.days)+'-gun') as typeof prev.durationPreference : 'esnek' }; })
                          }
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        >
                          <option value="ozel-aile-grubu">Özel Aile / Grup Talebi</option>
                          {availableFlights.map(f=><option key={f.id} value={f.id}>{f.departureDate} · {f.days} gün · {f.departureRoute} ({f.id})</option>)}
                          {flight && !availableFlights.some(f=>f.id===flight.id) && <option value={flight.id}>{flight.departureDate} · {flight.days} gün (geçmiş plan)</option>}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pre-month" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Tercih Edilen Dönem
                        </label>
                        <select
                          id="pre-month"
                          value={formData.preferredMonth}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, preferredMonth: e.target.value }))
                          }
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        >
                          {months.map(m=><option key={m} value={m}>{monthName(m)}</option>)}
                          {formData.preferredMonth && !months.includes(formData.preferredMonth) && <option value={formData.preferredMonth}>{monthName(formData.preferredMonth)}</option>}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pre-duration" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Süre Tercihi
                        </label>
                        <select
                          id="pre-duration"
                          value={formData.durationPreference}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              durationPreference: e.target.value as typeof formData.durationPreference,
                            }))
                          }
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        >
                          <option value="7-gun">7 Gün</option>
                          <option value="10-gun">10 Gün</option>
                          <option value="14-gun">14 Gün</option>
                          <option value="esnek">Esnek · Danışman Önerisi</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09]"
                      >
                        <span>Yolcu Bilgilerine Geç</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                      02. Yolcu Sayısı, Oda Düzeni ve Hareket Şehri
                    </h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                      <div>
                        <label htmlFor="pre-travelers" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Toplam Yolcu Sayısı
                        </label>
                        <input
                          id="pre-travelers"
                          type="number"
                          min={1}
                          max={50}
                          value={formData.travelerCount}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              travelerCount: Number(e.target.value) || 1,
                            }))
                          }
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm tabular-nums text-[#F3ECE0]"
                        />
                        {fieldErrors.travelerCount && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.travelerCount[0]}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="pre-room" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Oda Düzeni Tercihi
                        </label>
                        <select
                          id="pre-room"
                          value={formData.roomOccupancy}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              roomOccupancy: e.target.value as typeof formData.roomOccupancy,
                            }))
                          }
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        >
                          <option value="2-kisilik">2 Kişilik Oda</option>
                          <option value="3-kisilik">3 Kişilik Oda</option>
                          <option value="4-kisilik">4 Kişilik Oda</option>
                          <option value="aile-odasi">Aile Odası Düzeni</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pre-city" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Hareket Şehri
                        </label>
                        <input
                          id="pre-city"
                          type="text"
                          value={formData.departureCity}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, departureCity: e.target.value }))
                          }
                          placeholder="İstanbul, Ankara, İzmir..."
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        />
                        {fieldErrors.departureCity && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.departureCity[0]}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 border border-[#D7C5A5]/25 px-5 py-3 text-xs text-[#F3ECE0]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Önceki Adım</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09]"
                      >
                        <span>İletişim ve Onaya Geç</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                      03. İletişim Bilgileri ve Ön Kayıt Onayı
                    </h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="pre-name" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Ad Soyad *
                        </label>
                        <input
                          id="pre-name"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                          }
                          placeholder="Adınız ve soyadınız"
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.fullName[0]}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="pre-email" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          E-posta Adresi *
                        </label>
                        <input
                          id="pre-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="ornek@eposta.com"
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.email[0]}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="pre-phone" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Telefon Numarası *
                        </label>
                        <input
                          id="pre-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+90 5XX XXX XX XX"
                          className="h-11 w-full border border-[#D7C5A5]/22 bg-[#0B0A09] px-3.5 text-sm text-[#F3ECE0]"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.phone[0]}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="pre-notes" className="block text-xs text-[#D7C5A5]/80 mb-2">
                          Özel İhtiyaç veya Notlar (İsteğe Bağlı)
                        </label>
                        <textarea
                          id="pre-notes"
                          rows={3}
                          value={formData.specialNotes}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, specialNotes: e.target.value }))
                          }
                          placeholder="Tercih ettiğiniz konaklama bölgesi veya programla ilgili genel sorularınız (sağlık, ilaç, kimlik ve pasaport bilgisi yazmayınız)..."
                          className="w-full border border-[#D7C5A5]/22 bg-[#0B0A09] p-3.5 text-sm text-[#F3ECE0]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#D7C5A5]/85">
                          <input
                            type="checkbox"
                            checked={formData.privacyNoticeAcknowledged}
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, privacyNoticeAcknowledged: e.target.checked }))
                            }
                            className="mt-0.5 h-4 w-4 accent-[#B8975A]"
                          />
                          <span>
                            <Link to="/kvkk-aydinlatma" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[#E2C28B]">KVKK Aydınlatma Metni</Link>'ni okudum; seyahat tercihi ve iletişim bilgilerimin ön talebin değerlendirilmesi için işlenmesi hakkında bilgilendirildim. Bu beyan ticari ileti izni değildir. <Link to="/on-rezervasyon-kosullari" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-[#E2C28B]">Ön Rezervasyon Koşulları</Link>'nı da inceledim.
                          </span>
                        </label>
                        {fieldErrors.privacyNoticeAcknowledged && (
                          <p className="mt-1.5 text-xs text-red-300">{fieldErrors.privacyNoticeAcknowledged[0]}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 border border-[#D7C5A5]/25 px-5 py-3 text-xs text-[#F3ECE0]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Önceki Adım</span>
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 bg-[#B8975A] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#0B0A09] transition-colors hover:bg-[#D7C5A5] disabled:opacity-50"
                      >
                        <span>{submitting ? 'Sunucuda Doğrulanıyor...' : 'Ön Rezervasyon Talebini Gönder'}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
