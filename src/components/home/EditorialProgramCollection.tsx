import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SOURCE_FLIGHTS, localTodayIso } from '../../data/lebbeykTourInventory';
import { TourCoverCard } from '../tours/TourCoverCard';

/**
 * Homepage preview uses the same verified source-transcribed flight inventory
 * and uncut artwork as the complete tour listing. Four upcoming cards only.
 */
export function EditorialProgramCollection() {
  const today = localTodayIso();
  const upcoming = SOURCE_FLIGHTS
    .filter((flight) => flight.departureDate >= today)
    .slice(0, 4);

  return (
    <section id="bolum-yolculuk" className="lbk-sand-field relative bg-[#F6F0E5] py-20 text-[#342719] lg:py-32">
      <div className="lbk-container">
        <div className="mb-10 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end">
          <div>
            <p className="micro-kicker text-[#875E31]">LEBBEYK / UMRE YOLCULUKLARI</p>
            <h2 className="mt-4 max-w-[850px] display-chapter">
              Yolculuğunuz <span className="italic text-[#92673B]">bir niyetle başlar.</span>
            </h2>
            <p className="mt-5 max-w-[700px] text-sm leading-[1.9] text-[#65513E] sm:text-base">
              Yaklaşan umre turlarımızı keşfedin. Her yolculuğun tarihini, süresini ve
              uçuş planını inceleyin.
            </p>
          </div>
          <Link to="/umre-programlari" className="lbk-action shrink-0 self-start lg:self-auto">
            Tüm Turları Gör <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        {upcoming.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {upcoming.map((item, index) => (
              <TourCoverCard key={item.id} item={item} index={index} today={today} />
            ))}
          </div>
        ) : (
          <div className="lbk-panel lbk-light-panel p-8 sm:p-12">
            <h3 className="font-editorial text-3xl">Yeni sezon planları hazırlanıyor.</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#65513E]">
              Yayınlanmış ileri tarihli uçuş planı bulunmuyor. Güncel tarihler ve seçenekler için bize ulaşabilirsiniz.
            </p>
            <Link to="/on-rezervasyon" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#765127]">
              Ön talep bırak <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
        <p className="mt-6 text-xs leading-relaxed text-[#806A54]">
          Gösterilen tarihler ön uçuş planlarından aktarılmıştır. Kesin uçuş, otel, fiyat
          ve kontenjan bilgileri rezervasyon öncesinde teyit edilir.
        </p>
      </div>
    </section>
  );
}
