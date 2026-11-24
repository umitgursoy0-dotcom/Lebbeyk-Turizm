import { ShieldCheck } from 'lucide-react';
import { CORPORATE_DOCUMENTS } from '../data/editorialContent';
import { COMPANY_CONFIG } from '../data/companyConfig';
import { PageMeta } from '../components/PageMeta';

export function CorporateDocumentsPage() {
  return (
    <>
      <PageMeta
        title="Kurumsal Belgeler ve Şeffaflık"
        description="Lebbeyk Turizm resmi acenta belgeleri doğrulama durumu, KVKK gizlilik ilkeleri ve yönetici içerik güncelleme kılavuzu."
      />

      <section className="border-b border-[#D7C5A5]/15 bg-[#0E0B09] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <p className="text-xs tracking-[0.2em] text-[#B8975A]">
            KURUMSAL BELGELER · DOĞRULAMA VE ŞEFFAFLIK
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl text-[#F3ECE0] sm:text-5xl lg:text-6xl">
            Güven, Doğrulanabilir Kayıtlarla Kurulur.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D7C5A5]/82 sm:text-base">
            Resmî belge numaraları yalnızca yetkili kurumsal kayıtlardan doğrulandıktan sonra
            eklenir; temsili veya uydurma belge numarası hiçbir koşulda yayınlanmaz.
          </p>
        </div>
      </section>

      <section className="bg-[#0B0A09] py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] space-y-14 px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORPORATE_DOCUMENTS.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between border border-[#D7C5A5]/15 bg-[#120E0B] p-8 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-[#B8975A]">{doc.authority}</span>
                    <span
                      className={
                        doc.status === 'verified' ? 'text-[#F3ECE0]' : 'text-[#D7C5A5]/60'
                      }
                    >
                      {doc.status === 'verified' ? 'Yürürlükte' : 'Doğrulanmış Belge Bekleniyor'}
                    </span>
                  </div>
                  <h2 className="font-editorial text-3xl text-[#F3ECE0]">{doc.title}</h2>
                  <p className="text-sm leading-relaxed text-[#D7C5A5]/82">{doc.description}</p>
                </div>

                <div className="flex items-center gap-2 border-t border-[#D7C5A5]/12 pt-4 text-xs text-[#D7C5A5]/75">
                  <ShieldCheck className="h-4 w-4 text-[#B8975A] shrink-0" />
                  <span className="font-mono">
                    {doc.id === 'doc-tursab' && COMPANY_CONFIG.tursabBelgeNo
                      ? `TÜRSAB No: ${COMPANY_CONFIG.tursabBelgeNo}`
                      : doc.documentCodePlaceholder}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Administrator Content & Verification Management Guide (Section 08 Requirement) */}
          <div className="border border-[#D7C5A5]/18 bg-[#120E0B] p-8 lg:p-10 space-y-6">
            <p className="text-xs tracking-[0.18em] text-[#B8975A]">
              YÖNETİCİ KILAVUZU · İÇERİK VE DOĞRULAMA MİMARİSİ
            </p>
            <h2 className="font-editorial text-3xl text-[#F3ECE0]">
              Program, Tarih, Fiyat, Görsel ve 3D Model Güncelleme Süreci
            </h2>
            <div className="grid grid-cols-1 gap-6 text-sm leading-relaxed text-[#D7C5A5]/82 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#F3ECE0]">
                  1. Program, Takvim ve Konaklama Güncellemesi
                </h3>
                <p>
                  Doğrulanmış sezon tarihleri, kesin fiyatlar ve sözleşmeli otel kayıtları{' '}
                  <code className="font-mono text-xs text-[#B8975A]">src/data/programs.ts</code> ve{' '}
                  <code className="font-mono text-xs text-[#B8975A]">src/data/editorialContent.ts</code>{' '}
                  dosyalarında statüsü <code className="font-mono text-xs text-[#B8975A]">verified</code>{' '}
                  yapılarak yayınlanır veya Firebase Firestore bağlandığında koleksiyonlardan
                  beslenir.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#F3ECE0]">
                  2. Kurumsal Bilgiler, Fotoğraflar ve GLB 3D Modeller
                </h3>
                <p>
                  Telefon, adres ve TÜRSAB belge numarası{' '}
                  <code className="font-mono text-xs text-[#B8975A]">.env</code> üzerinden (
                  <code className="font-mono text-xs text-[#B8975A]">VITE_COMPANY_*</code>) tanımlanır.
                  Lisanslı Mekke/Medine GLB modelleri{' '}
                  <code className="font-mono text-xs text-[#B8975A]">src/data/scenes3d.ts</code>{' '}
                  içindeki <code className="font-mono text-xs text-[#B8975A]">glbAssetUrl</code>{' '}
                  alanına eklendiğinde doğrudan 3D sahneye yüklenir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
