import { Link } from 'react-router-dom';

type Store = 'apple' | 'google' | 'huawei';

const STORE_LABELS: Record<Store, string> = {
  apple: 'App Store',
  google: 'Google Play',
  huawei: 'AppGallery',
};

function AppleMark() {
  return (
    <svg width="28" height="34" viewBox="0 0 28 34" fill="white" aria-hidden="true">
      <path d="M23.5 17.7c.1 4.5 4 6 4 6.1-.1.2-.6 2.2-2 4.3-1.2 1.8-2.5 3.6-4.6 3.6-2 0-2.5-1.2-4.8-1.2-2.2 0-2.8 1.2-4.8 1.2-2.1.1-3.5-2-4.8-3.8-2.6-3.8-4.6-10.7-1.9-15.4 1.4-2.3 3.8-3.8 6.4-3.8 2 0 3.8 1.3 5 1.3 1.1 0 3.1-1.6 5.7-1.4 1.1 0 4 .5 5.9 3.1-.2.1-3.5 2.1-3.4 5.9ZM19.1 7.1c1-1.3 1.7-3 1.5-4.7-1.5.1-3.3 1-4.4 2.3-1 1.2-1.9 3-1.6 4.6 1.7.2 3.4-.8 4.5-2.2Z"/>
    </svg>
  );
}
function PlayMark() {
  return (
    <svg width="29" height="32" viewBox="0 0 32 35" aria-hidden="true">
      <path d="M2 2 18 17.5 2 33Z" fill="#22C5F2"/>
      <path d="M2 2 23 13 18 17.5Z" fill="#36C76B"/>
      <path d="m18 17.5 5-4.5 7 4c1.3.8 1.3 1.8 0 2.5l-7 4.3Z" fill="#FFCA3B"/>
      <path d="M2 33 18 17.5l5 6.3Z" fill="#ED4B6A"/>
    </svg>
  );
}
function GalleryMark() {
  return (
    <svg width="32" height="33" viewBox="0 0 34 36" aria-hidden="true">
      <rect x="1" y="1" width="32" height="34" rx="7" fill="#F23E60"/>
      <path d="M8 11c4-5 14-5 18 0" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      <text x="17" y="25" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10" textAnchor="middle" fill="white">HUAWEI</text>
    </svg>
  );
}

export function AppStoreBadges({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const stores: Store[] = ['apple', 'google', 'huawei'];
  return (
    <div className={['flex flex-wrap items-center', compact ? 'gap-2' : 'gap-3', className].join(' ')} aria-label="Lebbeyk uygulaması yakında yayınlanacak">
      {stores.map((store) => (
        <Link
          key={store}
          to={'/iletisim?konu=uygulama&magaza=' + store}
          title={STORE_LABELS[store] + ' yayını hakkında bilgi al'}
          aria-label={STORE_LABELS[store] + ' için uygulama yayınlandığında bilgi almak üzere iletişim sayfasına git'}
          className={[
            'group relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden rounded-xl border border-white/35 bg-[#080808] text-white shadow-[0_10px_25px_rgba(0,0,0,.18)] outline-offset-4 transition-transform duration-300 hover:-translate-y-1 hover:border-[#CDA66B] hover:shadow-[0_16px_36px_rgba(0,0,0,.30)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DDBB81]',
            compact ? 'min-h-[51px] min-w-[145px] px-3.5 py-2' : 'min-h-[66px] min-w-[190px] px-5 py-2.5',
          ].join(' ')}
        >
          {store === 'apple' ? <AppleMark /> : store === 'google' ? <PlayMark /> : <GalleryMark />}
          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className={compact ? 'text-[8px] tracking-[.08em] text-white/75' : 'text-[9px] tracking-[.08em] text-white/75'}>YAKINDA · BİLGİ AL</span>
            <span className={compact ? 'mt-1 text-[15px] font-semibold tracking-[-.04em]' : 'mt-1 text-[20px] font-semibold tracking-[-.04em]'}>{STORE_LABELS[store]}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
