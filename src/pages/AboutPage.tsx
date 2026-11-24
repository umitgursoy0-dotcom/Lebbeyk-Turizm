import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

const VALUES = [
  {
    number: '01',
    title: 'Yalnızca Umre Odağı',
    description:
      'Genel turizm kalabalığı içinde dağılmadan, tüm birikimimizi ve özenimizi yalnızca umre yolculuğunun manevi ve operasyonel derinliğine ayırıyoruz.',
  },
  {
    number: '02',
    title: 'Şeffaflık ve Dürüst Söz',
    description:
      'Kesinleşmemiş otel, mesafe, fiyat veya kontenjan bilgisini hiçbir zaman gerçekmiş gibi sunmuyoruz; misafirimizin güveni her şeyin önündedir.',
  },
  {
    number: '03',
    title: 'İlim ve Mimari Farkındalık',
    description:
      'Kutsal toprakları yalnızca hızlıca gezilen duraklar olarak değil, tarihî hafızası, adabı ve mimari ruhuyla anlaşılan bir emanet olarak ele alıyoruz.',
  },
  {
    number: '04',
    title: 'İnsana Yakışan Sakinlik',
    description:
      'Yaşlı büyüklerimizden ilk kez yola çıkan genç misafirlerimize kadar herkesin kendi ibadet ritmini koruyabileceği sakin ve özenli bir refakat kuruyoruz.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="Hakkımızda"
        description="Lebbeyk Turizm’in kuruluş felsefesi, yalnızca umre odaklı yaklaşımı ve şeffaf rehberlik değerleri."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs tracking-[0.22em] text-[#B8975A]">HAKKIMIZDA · LEBBEYK FELSEFESİ</p>
            <h1 className="font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
              Bir Niyetle Başlayan Yolculuğa Yakışır Bir Emanet Bilinci.
            </h1>
            <p className="text-base leading-relaxed text-[#D7C5A5]/85">
              Lebbeyk Turizm, umre yolculuğunu sıradan bir seyahat paketi olmaktan çıkarıp
              hazırlığıyla, bilgisiyle, mimari duyarlılığıyla ve insani özeniyle bütüncül bir
              deneyime dönüştürme gayesiyle şekillenmiştir.
            </p>
            <p className="font-editorial text-2xl italic text-[#B8975A]">
              “Hep Birlikte Lebbeyk Diyelim.”
            </p>
          </div>
          <div className="lg:col-span-5">
            <ArchitecturalPlate
              variant="journey-horizon"
              alt="Lebbeyk Turizm kurumsal mimari ufuk çizimi"
              caption="Sükûnet, şeffaflık ve yol arkadaşlığı"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {VALUES.map((val) => (
              <div
                key={val.number}
                className="border border-[#D7C5A5]/15 bg-[#120E0B] p-8 space-y-3"
              >
                <p className="font-mono text-xs text-[#B8975A] tabular-nums">{val.number}</p>
                <h2 className="font-editorial text-3xl text-[#F3ECE0]">{val.title}</h2>
                <p className="text-sm leading-relaxed text-[#D7C5A5]/82">{val.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#D7C5A5]/15 pt-12">
            <div className="space-y-1">
              <h2 className="font-editorial text-3xl text-[#F3ECE0]">
                Kurumsal Belgeler ve Şeffaflık İlkelerimiz
              </h2>
              <p className="text-sm text-[#D7C5A5]/75">
                Yetki süreçlerimiz, KVKK yaklaşımımız ve doğrulama politikamızı inceleyin.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/kurumsal-belgeler"
                className="inline-flex items-center gap-2 border border-[#D7C5A5]/30 px-5 py-3 text-xs text-[#F3ECE0] hover:border-[#B8975A]"
              >
                <span>Kurumsal Belgeler</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/on-rezervasyon"
                className="inline-flex items-center gap-2 bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09] hover:bg-[#D7C5A5]"
              >
                <span>Yolculuğunuzu Planlayın</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
