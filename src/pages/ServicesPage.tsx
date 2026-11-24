import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Hizmetlerimiz"
        description="Lebbeyk Turizm umre hizmet yaklaşımı: hazırlık, ulaşım, Mekke ve Medine rehberlik eşliği ve dönüş organizasyonu."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <p className="text-xs tracking-[0.2em] text-[#B8975A]">
            HİZMETLERİMİZ · DÖRT AŞAMALI REFAKAT
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
            Yolculuğun Her Safhasında Sakin, Planlı ve Şeffaf Destek.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
            Lebbeyk Turizm tüm operasyonunu yalnızca umre yolculuğunun hassasiyetine göre kurgular.
            Her hizmet kalemi kesin program kayıt aşamasında yazılı olarak teyit edilir.
          </p>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] space-y-8 px-6 lg:px-10">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="grid grid-cols-1 gap-8 border border-[#D7C5A5]/15 bg-[#120E0B] p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-4 space-y-2">
                <p className="font-mono text-xs text-[#B8975A] tabular-nums">
                  {service.number} · {service.stage}
                </p>
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">{service.title}</h2>
              </div>
              <div className="lg:col-span-8 space-y-5">
                <p className="text-base leading-relaxed text-[#F3ECE0]/85">{service.summary}</p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-[#D7C5A5]/82">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 bg-[#B8975A] shrink-0" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-[#D7C5A5]/10 pt-4 text-xs text-[#D7C5A5]/60">
                  {service.verificationNote}
                </p>
              </div>
            </article>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-6 border border-[#B8975A]/30 bg-[#14100C] p-8">
            <div>
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                Program Kapsamı Hakkında Birebir Görüşün
              </h2>
              <p className="mt-1 text-sm text-[#D7C5A5]/80">
                Özel grup, aile veya bireysel umre planlamanız için ön talep oluşturabilirsiniz.
              </p>
            </div>
            <Link
              to="/on-rezervasyon"
              className="inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09] hover:bg-[#D7C5A5]"
            >
              <span>Ön Rezervasyon</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
