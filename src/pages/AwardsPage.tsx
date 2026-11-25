import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { publishedAwards } from '../data/trustContent';
import { mediaPath } from '../components/media/SiteMedia';

const awards = publishedAwards();

export function AwardsPage() {
  return (
    <>
      <PageMeta
        title="Ödüllerimiz — Lebbeyk Turizm"
        description="Lebbeyk Turizm'e ilişkin kaynağı ve veren kurumu doğrulanmış ödül ve takdir kayıtlarının arşivi."
      />
      <section className="relative isolate overflow-hidden bg-[#160F0B] text-[#F6F0E5]">
        <img src={mediaPath('award-ceremony-real.webp')}
          alt="" aria-hidden="true" loading="eager"
          onError={(event) => { event.currentTarget.style.display = 'none'; }}
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[70%] object-cover object-[center_35%] opacity-40" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#160F0B] via-[#160F0B]/80 to-[#160F0B]/25" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 85% at 83% 55%,rgba(185,144,80,.31),transparent 74%),linear-gradient(125deg,#0D0A08 12%,#231810 73%,#3B2A1D 100%)',
          }}
        />
        <div className="lbk-container relative grid min-h-[620px] gap-12 pb-24 pt-36 lg:min-h-[760px] lg:grid-cols-12 lg:items-end lg:pb-32">
          <div className="lg:col-span-9">
            <p className="mb-12 font-mono text-xs tracking-[.18em] text-[#E0C58E]">
              LEBBEYK / KURUMSAL BAŞARILAR
            </p>
            <h1 className="font-editorial text-[clamp(4.8rem,10vw,11rem)] leading-[.99] tracking-[-.025em]">
              Ödüllerimiz<span className="text-[#E0C58E]">.</span>
            </h1>
            <p className="mt-9 max-w-[650px] text-base leading-[1.95] text-[#E7D9C6]/83 sm:text-lg">
              Bizim için değerli olan her takdirin arkasında doğrulanabilir bir kurum, tarih ve emek bulunmalı.
              6. Uluslararası Elmas Ödülleri’nde alınan takdiri, gerçek tören fotoğrafımız ve yayımlanmış basın kaynaklarıyla belgeliyoruz.
            </p>
          </div>
          <div className="relative hidden h-60 items-center justify-center lg:col-span-3 lg:flex">
            <div className="absolute h-52 w-52 rotate-45 border border-[#D5B478]/28" />
            <div className="absolute h-40 w-40 rotate-45 border border-[#D5B478]/14" />
            <Sparkles className="h-20 w-20 text-[#D5B478]/55" strokeWidth={.6} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="bg-[#F6F0E5] py-20 text-[#241A13] lg:py-28">
        <div className="lbk-container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="font-mono text-xs tracking-[.12em] text-[#74512C]">
                DOĞRULANMIŞ ÖDÜL & TAKDİR KAYITLARI
              </p>
              <h2 className="mt-5 font-editorial text-[clamp(2.8rem,5.2vw,6rem)] leading-[1.05]">
                Emeğin <span className="italic text-[#916C40]">karşılığı.</span>
              </h2>
            </div>
            <span className="font-mono text-xs text-[#705D48]">
              {String(awards.length).padStart(2, '0')} DOĞRULANMIŞ KAYIT
            </span>
          </div>

          {awards.length === 0 ? (
            <div className="grid items-center gap-9 border-y border-[#654A32]/25 py-16 lg:grid-cols-12">
              <p className="font-mono text-xs text-[#8B6943] lg:col-span-2">ARŞİV / 00</p>
              <div className="lg:col-span-8">
                <h3 className="font-editorial text-[clamp(2.4rem,4.5vw,5rem)] leading-[1.09]">
                  Teyit edilen ödüller burada yayımlanacak.
                </h3>
                <p className="mt-5 max-w-[660px] text-base leading-[1.85] text-[#645444]">
                  Şu anda yayımlanmış bir ödül kaydı bulunmuyor. Kurum adı, yıl, kategori ve
                  belge bağlantısı onaylanmadan başarı veya ödül iddiasında bulunmuyoruz.
                </p>
              </div>
            </div>
          ) : (
            <div className="border-t border-[#654A32]/25">
              {awards.map((award, index) => (
                <article key={award.id} data-motion-reveal className="grid items-start gap-6 border-b border-[#654A32]/25 py-12 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-2">
                    <span className="font-editorial text-6xl text-[#987247]">{award.awardYear}</span>
                    <p className="mt-2 font-mono text-xs text-[#705D48]">{String(index + 1).padStart(2, '0')}</p>
                  </div>
                  <div className="lg:col-span-8">
                    {award.approvedImageUrl && (
                      <img src={award.approvedImageUrl} alt={award.awardName + ' ödül töreni – gerçek fotoğraf'}
                        loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }}
                        className="mb-9 aspect-[16/9] w-full object-cover object-[center_35%]" />
                    )}
                    <p className="font-mono text-xs tracking-[.08em] text-[#75552D]">{award.awardingOrganization}</p>
                    <h3 className="mt-4 font-editorial text-[clamp(2.5rem,4.5vw,5.8rem)] leading-[1.04]">{award.awardName}</h3>
                    {award.category && <p className="mt-4 text-sm font-semibold text-[#59412B]">{award.category}</p>}
                    <p className="mt-5 max-w-[680px] text-base leading-[1.8] text-[#655446]">{award.description}</p>
                  </div>
                  <a href={award.evidenceUrl} target="_blank" rel="noopener noreferrer"
                    aria-label={award.awardName + ' ödül doğrulama kaynağını aç'}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8D6C3D]/50 text-[#553818] hover:bg-[#DCC8AA] lg:col-span-2 lg:justify-self-end">
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </article>
              ))}
            </div>
          )}

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-xl text-sm leading-[1.8] text-[#756453]">
              Tüm kayıtlar kamuya açık kaynak veya kurumun onaylı belgesiyle ilişkilendirilir.
            </p>
            <Link to="/basinda-biz" className="inline-flex items-center gap-3 text-sm font-semibold text-[#51351C]">
              Basında Biz <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
