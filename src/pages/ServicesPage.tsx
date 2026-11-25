import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Hizmetlerimiz"
        description="Lebbeyk Turizm umre hizmet yaklaşımı: hazırlık, ulaşım, Mekke ve Medine rehberlik eşliği ve dönüş organizasyonu."
      />
      <EditorialMasthead
        index="04"
        eyebrow="HİZMETLERİMİZ · DÖRT AŞAMALI REFAKAT"
        title="Her adımda özen."
        description="Lebbeyk Turizm tüm operasyonunu yalnızca umre yolculuğunun hassasiyetine göre kurgular. Her hizmet kalemi kesin program kayıt aşamasında yazılı olarak teyit edilir."
        photo="madinah"
      >
        <Link to="/on-rezervasyon" className="lbk-action">
          Yolculuğunuzu Planlayın <ArrowUpRight className="h-4 w-4" />
        </Link>
      </EditorialMasthead>

      <section className="lbk-section lbk-surface--light">
        <div className="lbk-container">
          <div data-motion-reveal className="mb-16 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="lbk-overline">LEBBEYK HİZMET FELSEFESİ</p>
              <h2 className="lbk-section-title mt-5">
                Yolculuğun dört <span className="italic text-[#886137]">safhası.</span>
              </h2>
            </div>
            <p className="lbk-lead max-w-[480px] lg:col-span-4">
              Hazırlıktan dönüşe uzanan süreçte bilgi ve refakat, her aşamada görünür olmalı.
            </p>
          </div>

          <div className="border-t border-[#382820]/18">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                data-motion-reveal
                className="lbk-editorial-row group grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div className="lg:col-span-1">
                  <span className="lbk-number">{service.number}</span>
                </div>
                <div className="space-y-5 lg:col-span-4">
                  <p className="lbk-overline">{service.stage}</p>
                  <h3 className="font-editorial text-[clamp(2.6rem,3.9vw,5rem)] leading-[1.01] transition-colors duration-300 group-hover:text-[#D9BA81]">
                    {service.title}
                  </h3>
                </div>
                <div className="space-y-8 lg:col-span-7">
                  <p className="max-w-[700px] text-base leading-[1.9] text-[#55483C]">
                    {service.summary}
                  </p>
                  <div className="grid grid-cols-1 gap-x-9 gap-y-4 sm:grid-cols-2">
                    {service.details.map((detail) => (
                      <p key={detail} className="flex items-start gap-3 text-[14px] leading-[1.9] text-[#655446]">
                        <span className="mt-2 h-px w-5 shrink-0 bg-[#B8975A]/70" aria-hidden="true" />
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="border-t border-[#382820]/14 pt-5 font-mono text-[11px] leading-[1.9] tracking-[.025em] text-[#776656]">
                    {service.verificationNote}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 grid gap-9 bg-[#17120D] px-8 py-12 text-[#F6F0E5] sm:px-12 lg:grid-cols-12 lg:items-end lg:py-16">
            <div className="lg:col-span-8">
              <p className="lbk-overline !text-[#D9BA81]">BİREBİR DANIŞMANLIK</p>
              <h2 className="mt-5 font-editorial text-[clamp(2.6rem,4.2vw,5.4rem)]">
                Her yolculuğun <span className="italic text-[#D9BA81]">ritmi farklıdır.</span>
              </h2>
              <p className="mt-5 max-w-[560px] text-sm leading-[1.9] text-[#D7C5A5]/75">
                Özel grup, aile veya bireysel umre planlamanız için ön talep oluşturabilirsiniz.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link to="/on-rezervasyon" className="lbk-action">
                Ön Rezervasyon <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
