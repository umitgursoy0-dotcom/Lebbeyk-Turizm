import { PageMeta } from '../components/PageMeta';
import { TourAtlas } from '../components/tours/TourAtlas';

export function ProgramsPage() {
  return (
    <>
      <PageMeta
        title="Umre Turları & Uçuş Takvimi — Lebbeyk Turizm"
        description="Lebbeyk 2026–2027 umre uçuş planlarını gidiş tarihi, süre, havayolu ve kalkış noktasına göre filtreleyin. Her programın hizmet, ziyaret ve uçuş içeriğini keşfedin."
      />
      <TourAtlas />
    </>
  );
}
