import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RELIGIOUS_GUIDES } from '../data/editorialContent';
import { PageMeta } from '../components/PageMeta';

export function GuidesTeamPage() {
  return (
    <>
      <PageMeta
        title="Rehberlerimiz"
        description="Lebbeyk Turizm din görevlileri, irşad koordinatörleri ve Mekke-Medine saha ekibi standartları."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <p className="text-xs tracking-[0.2em] text-[#B8975A]">
            REHBERLERİMİZ · İRŞAD VE SAHA EŞLİĞİ
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
            Yolculuğa Anlam Katan İnsan ve İlim Eşliği.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/85 sm:text-base">
            Umre yolculuğunda doğru bilgi kadar sakin üslup ve saha tecrübesi de belirleyicidir.
            Kurgusal veya temsili kişi profilleri yayınlamıyor; görev alan din görevlilerimizin
            doğrulanmış özgeçmişlerini yalnızca kurumsal onayla bu sayfaya ekliyoruz.
          </p>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {RELIGIOUS_GUIDES.map((guide, idx) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between border border-[#D7C5A5]/15 bg-[#120E0B] p-8 space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#B8975A]">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span>{guide.role}</span>
                  </div>
                  <h2 className="font-editorial text-3xl text-[#F3ECE0]">{guide.name}</h2>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/82">{guide.bio}</p>
                </div>

                <div className="space-y-3 border-t border-[#D7C5A5]/12 pt-5 text-xs">
                  <p className="text-[#F3ECE0]/90">
                    Odak Alanları: <span className="text-[#D7C5A5]/75">{guide.focusAreas.join(' · ')}</span>
                  </p>
                  <p className="text-[#D7C5A5]/65">Diller: {guide.languages.join(', ')}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="border border-[#B8975A]/28 bg-[#14100C] p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm text-[#D7C5A5]/85">
              Tercih ettiğiniz umre döneminde görev yapacak rehber ve kafile sorumlusu bilgileri
              kesin program kaydı öncesinde yazılı olarak paylaşılır.
            </p>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 bg-[#B8975A] px-5 py-3 text-xs font-semibold text-[#0B0A09] whitespace-nowrap"
            >
              <span>İletişime Geç</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
