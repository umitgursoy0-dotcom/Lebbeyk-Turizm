import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { ComparisonProvider } from './context/ComparisonContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { FlightJourneyDetailPage } from './pages/FlightJourneyDetailPage';
import { CalendarPage } from './pages/CalendarPage';
import { MakkahMadinahPage } from './pages/MakkahMadinahPage';
import { SacredPlacesPage } from './pages/SacredPlacesPage';
import { SacredPlaceDetailPage } from './pages/SacredPlaceDetailPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { HotelPropertyDetailPage } from './pages/HotelPropertyDetailPage';
import { PressPage } from './pages/PressPage';
import { AwardsPage } from './pages/AwardsPage';
import { ServicesPage } from './pages/ServicesPage';
import { GuideHubPage } from './pages/GuideHubPage';
import { GuideArticlePage } from './pages/GuideArticlePage';
import { GuidesTeamPage } from './pages/GuidesTeamPage';
import { GuestStoriesPage } from './pages/GuestStoriesPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { CorporateDocumentsPage } from './pages/CorporateDocumentsPage';
import { CompareProgramsPage } from './pages/CompareProgramsPage';
import { PreReservationPage } from './pages/PreReservationPage';
import { JourneyCompanionPage } from './pages/JourneyCompanionPage';
import { JourneyGalleryPage } from './pages/JourneyGalleryPage';
import { LegalPage } from './pages/LegalPage';

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[900px] px-6 py-28 text-center">
      <p className="text-xs tracking-[0.2em] text-[#B8975A]">404 · SAYFA BULUNAMADI</p>
      <h1 className="mt-4 font-editorial text-4xl text-[#F3ECE0] sm:text-5xl">
        Aradığınız Sayfa Bulunamadı.
      </h1>
      <p className="mt-4 text-sm text-[#D7C5A5]/80">
        Lebbeyk Turizm ana sayfasına veya umre programlarına dönerek keşfe devam edebilirsiniz.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          to="/"
          className="bg-[#B8975A] px-6 py-3 text-xs font-semibold text-[#0B0A09]"
        >
          Ana Sayfaya Dön
        </Link>
        <Link
          to="/umre-programlari"
          className="border border-[#D7C5A5]/30 px-6 py-3 text-xs text-[#F3ECE0]"
        >
          Umre Programları
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ComparisonProvider>
        <Layout>
          <Routes>
            {/* 01 Homepage */}
            <Route path="/" element={<HomePage />} />
            {/* 02 Umre Programları */}
            <Route path="/umre-programlari" element={<ProgramsPage />} />
            {/* 03 Program Detayı */}
            {/* Legacy prototype URLs now consolidate into the current source-flight tour atlas. */}
          <Route path="/umre-programlari/:slug" element={<Navigate to="/umre-programlari" replace />} />
            <Route path="/ucus-programlari/:id" element={<FlightJourneyDetailPage />} />
            {/* 04 Umre Takvimi */}
            <Route path="/umre-takvimi" element={<CalendarPage />} />
            {/* 05 Mekke & Medine */}
            <Route path="/mekke-medine" element={<MakkahMadinahPage />} />
            {/* 06 Ziyaret Noktaları */}
            <Route path="/ziyaret-noktalari" element={<SacredPlacesPage />} />
            {/* 18 Ziyaret Noktası Detayı */}
            <Route path="/ziyaret-noktalari/:slug" element={<SacredPlaceDetailPage />} />
            {/* 07 Konaklama */}
            <Route path="/konaklama" element={<Navigate to="/otellerimiz" replace />} />
            {/* 19 Otel Detayı */}
            <Route path="/konaklama/:slug" element={<Navigate to="/otellerimiz#konaklama-standartlari" replace />} />
            {/* Named and source-verified hotel inventory — separate from planning standards */}
            <Route path="/otellerimiz" element={<AccommodationPage />} />
            <Route path="/otellerimiz/:slug" element={<HotelPropertyDetailPage />} />
            {/* Institutionally verified public recognition */}
            <Route path="/basinda-biz" element={<PressPage />} />
            <Route path="/odullerimiz" element={<AwardsPage />} />
            {/* 08 Hizmetlerimiz */}
            <Route path="/hizmetler" element={<ServicesPage />} />
            <Route path="/yolculuk-merkezi" element={<JourneyCompanionPage />} />
            <Route path="/yolculuk-galerisi" element={<JourneyGalleryPage />} />
            {/* 09 Umre Rehberi */}
            <Route path="/umre-rehberi" element={<GuideHubPage />} />
            {/* 20 Rehber İçerik Detayı */}
            <Route path="/umre-rehberi/:slug" element={<GuideArticlePage />} />
            {/* 10 Rehberlerimiz */}
            <Route path="/rehberlerimiz" element={<GuidesTeamPage />} />
            {/* 11 Misafir Deneyimleri */}
            <Route path="/misafir-deneyimleri" element={<GuestStoriesPage />} />
            {/* 12 Hakkımızda */}
            <Route path="/hakkimizda" element={<AboutPage />} />
            {/* 13 Sıkça Sorulan Sorular */}
            <Route path="/sss" element={<FaqPage />} />
            {/* 14 İletişim */}
            <Route path="/iletisim" element={<ContactPage />} />
            {/* 15 Kurumsal Belgeler */}
            <Route path="/kurumsal-belgeler" element={<CorporateDocumentsPage />} />
            <Route path="/kvkk-aydinlatma" element={<LegalPage kind="kvkk" />} />
            <Route path="/gizlilik-politikasi" element={<LegalPage kind="gizlilik" />} />
            <Route path="/cerez-politikasi" element={<LegalPage kind="cerez" />} />
            <Route path="/veri-sahibi-basvurusu" element={<LegalPage kind="basvuru" />} />
            <Route path="/on-rezervasyon-kosullari" element={<LegalPage kind="on-rezervasyon-kosullari" />} />
            {/* 16 Program Karşılaştırma */}
            <Route path="/program-karsilastir" element={<CompareProgramsPage />} />
            {/* 17 Ön Rezervasyon */}
            <Route path="/on-rezervasyon" element={<PreReservationPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </ComparisonProvider>
    </BrowserRouter>
  );
}
