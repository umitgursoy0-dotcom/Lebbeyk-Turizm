import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialMasthead } from '../components/design/EditorialMasthead';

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
      <EditorialMasthead
        index="05"
        eyebrow="LEBBEYK FELSEFESİ · KURUMSAL"
        title="Bir yolculuktan daha fazlası."
        description="Lebbeyk Turizm, umre yolculuğunu sıradan bir seyahat paketi olmaktan çıkarıp hazırlığıyla, bilgisiyle, mimari duyarlılığıyla ve insani özeniyle bütüncül bir deneyime dönüştürme gayesiyle şekillenmiştir."
        photo="madinah"
        tone="light"
      >
        <Link to="/on-rezervasyon" className="lbk-action">
          Birlikte Yola Çıkalım <ArrowUpRight className="h-4 w-4" />
        </Link>
      </EditorialMasthead>

      <section className="lbk-section lbk-surface--light">
        <div className="lbk-container">
          <div data-motion-reveal className="grid gap-8 pb-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="lbk-overline">BİZİ BİZ YAPAN DÖRT İLKE</p>
              <h2 className="lbk-section-title mt-5">
                Güvenin <span className="italic text-[#8B6132]">sessiz dili.</span>
              </h2>
            </div>
            <div className="flex items-end lg:col-span-7">
              <p className="lbk-lead max-w-[550px]">
                Bir markanın karakteri söylediklerinde değil, yolculuğun her anında
                taşıdığı sorumlulukta görünür.
              </p>
            </div>
          </div>

          <div className="border-t border-[#382820]/18">
            {VALUES.map((value) => (
              <article
                key={value.number}
                data-motion-reveal
                className="lbk-editorial-row grid gap-6 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14"
              >
                <div className="lg:col-span-1">
                  <span className="lbk-number">{value.number}</span>
                </div>
                <h3 className="font-editorial text-[clamp(2.2rem,3.4vw,4.5rem)] leading-[1.07] text-[#241A13] lg:col-span-5">
                  {value.title}
                </h3>
                <p className="max-w-[610px] text-base leading-[1.9] text-[#5F4D3D] lg:col-span-6">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

          <div data-motion-reveal className="mt-20 flex flex-col items-start justify-between gap-8 bg-[#16110E] px-8 py-12 text-[#F6F0E5] sm:px-12 lg:flex-row lg:items-end lg:py-16">
            <div>
              <p className="lbk-overline !text-[#D9BA81]">BELGELER VE ŞEFFAFLIK</p>
              <h2 className="mt-5 max-w-[780px] font-editorial text-[clamp(2.3rem,4vw,5rem)]">
                Verdiğimiz sözün <span className="italic text-[#D9BA81]">arkasındayız.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#D7C5A5]/70">
                Yetki süreçlerimiz, KVKK yaklaşımımız ve doğrulama politikamızı inceleyin.
              </p>
            </div>
            <Link to="/kurumsal-belgeler" className="lbk-action lbk-action--text shrink-0">
              Kurumsal Belgeler <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
