import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { COMPANY_CONFIG } from '../data/companyConfig';

type PolicyKey = 'kvkk' | 'gizlilik' | 'cerez' | 'basvuru' | 'on-rezervasyon-kosullari';
const details:Record<PolicyKey,{kicker:string,title:string,intro:string,sections:{heading:string,text:string[]}[]}>={
  kvkk:{
    kicker:'6698 SAYILI KANUN / AYDINLATMA',
    title:'Kişisel Verilerin Korunması ve Aydınlatma Metni',
    intro:'İletişim ve ön rezervasyon talepleriniz sırasında işlenen veriler hakkında bilgilendirme. Bu metin açık rıza talebi değildir.',
    sections:[
      {heading:'1. Veri sorumlusu',text:['İnternet sitesi Lebbeyk Turizm markası altında işletilmektedir. Veri sorumlusunun tam ticaret unvanı, kayıtlı adresi ve resmî başvuru e-posta adresi yayına alınmadan önce kurumsal kayıtlardan tamamlanmalıdır. Bu bilgiler doğrulanmadan eksiksiz bir aydınlatma yapıldığı varsayılamaz.','TÜRSAB belge numarası: '+(COMPANY_CONFIG.tursabBelgeNo||'Teyit bekliyor')+'. Bu numara veri sorumlusunun tam ticaret unvanı yerine geçmez.']},
      {heading:'2. İşlenebilen veriler ve amaçları',text:['İletişim formunda ad-soyad, e-posta adresi, telefon, konu ve mesaj; ön rezervasyon formunda bunlara ek olarak seçilen uçuş/dönem, yolcu sayısı, oda tercihi, hareket şehri ve özel notlar işlenebilir.','Bilgiler, soruları yanıtlamak, seyahat teklifini hazırlamak, talebin kaydını tutmak, müşteri iletişimini yürütmek ve hukuki yükümlülükleri yerine getirmek için kullanılır. Bu formlar henüz ödeme veya kesin rezervasyon işlemi değildir.']},
      {heading:'3. Hukuki sebepler',text:['Talebin niteliğine göre KVKK madde 5/2 kapsamında sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, veri sorumlusunun hukuki yükümlülüğü ya da temel haklara zarar vermemek şartıyla meşru menfaat değerlendirilir. Her amaç için uygulanacak somut hukuki sebep, veri işleme envanteriyle kesinleştirilmelidir.','Pazarlama ileti onayı, gerektirdiği ölçüde ayrıca ve isteğe bağlı alınır. Aydınlatma metninin okunması pazarlama izni veya genel açık rıza sayılmaz.']},
      {heading:'4. Toplama yöntemi ve aktarım',text:['Veriler kullanıcı tarafından web formlarına girilerek elektronik ortamda elde edilir. Başvurular mevcut sunucu altyapısında saklanır; hizmet sağlayıcılar, yetkili iş ortakları ve kanunen yetkili kurumlarla olası paylaşımlar gerçek iş süreçlerine göre envanterleştirilecektir.','Yurt dışına veri aktarımı ve seyahat hizmeti için havayolu/otel/vize kurumlarına olası bilgi iletimleri, işlem başlamadan önce ilgili hukuki gerekçeye ve uygulanabilir güvenceye göre ayrıca değerlendirilmelidir.']},
      {heading:'5. Saklama ve haklarınız',text:['Veriler amacı gerekli kıldığı müddetçe ve uygulanabilir yasal yükümlülükler çerçevesinde saklanmalıdır. Kesin süreler henüz onaylı saklama ve imha envanterinde tanımlanmadığı için burada uydurma süre verilmez.','KVKK 11. madde kapsamındaki taleplerinizin başvuru usulü için Veri Sahibi Başvurusu sayfamızı inceleyebilirsiniz.']}
    ]
  },
  gizlilik:{
    kicker:'GİZLİLİK / VERİ GÜVENLİĞİ',
    title:'Gizlilik Politikası',
    intro:'Lebbeyk dijital yolculuk deneyiminde hangi veri akışlarının bulunduğuna ilişkin açık bilgilendirme.',
    sections:[
      {heading:'Ziyaret ve formlar',text:['Web sitemizde iletişim ve ön rezervasyon formları bulunmaktadır. Ad, telefon, e-posta, seyahat tercihi ve gönderdiğiniz mesaj yalnızca talebinizi işlemek için alınır.','Ön rezervasyon başvurusu otomatik satın alma, biletleme, ödeme veya kesin kontenjan oluşturmaz.']},
      {heading:'Teknik altyapı ve kayıtlar',text:['Mevcut uygulama Express sunucusuna iletilen başvuruları sunucudaki veri dosyasında saklayabilir. Üretim dağıtımı öncesinde erişim yetkileri, kayıtların kalıcılığı, yedekleme, saklama ve silme planı doğrulanmalıdır.','Sunucu ve barındırma hizmetinin ağ günlükleri veya zorunlu oturum/koruma verileri kendi işleyişleri kapsamında oluşabilir; üretim servis sağlayıcılarının tamamı ayrıca doğrulanmalıdır.']},
      {heading:'Yolculuk Merkezi kişisel tercihleri',text:['Hazırlık kontrol listeleri, seçtiğiniz uçuş ve Ravza notları cihazınızdaki tarayıcı depolamasına kaydedilebilir. Bunların aynı tarayıcıyı kullanan kişiler tarafından görülebileceğini unutmayın.','Hassas sağlık bilgilerinizi veya kimlik/pasaport bilgilerinizi serbest metin alanlarına yazmayın.']},
      {heading:'Üçüncü taraf bağlantıları ve içerikler',text:['Instagram, Facebook, YouTube, WhatsApp ve diğer dış bağlantılara geçiş yaptığınızda ilgili hizmetin kendi gizlilik koşulları geçerlidir. Google yorumları ve gömülü harici medya gibi hizmetler devreye alındığında veri akışları ayrıca açıklanmalıdır.']},
      {heading:'Veri güvenliği ve başvurular',text:['Veriye yalnızca görevli kişilerce erişilmesi, gereken teknik ve idari önlemlerin uygulanması, gereksiz verilerin silinmesi esastır. Veri sorumlusu ve başvuru kanalı teyidi için Veri Sahibi Başvurusu sayfasına bakınız.']}
    ]
  },
  cerez:{
    kicker:'TARAYICI / DEPOLAMA ŞEFFAFLIĞI',
    title:'Çerez ve Benzeri Teknolojiler Politikası',
    intro:'Çerezler, tarayıcı depolaması ve isteğe bağlı ölçüm teknolojileriyle ilgili bilgiler.',
    sections:[
      {heading:'Şu anki uygulama',text:['İncelenen proje kodunda Google Analytics veya Meta Pixel gibi reklam ve ziyaret ölçüm etiketleri tespit edilmemiştir. Canlı yayındaki üçüncü taraf, barındırma ve uygulama bileşenleri ayrıca denetlenmelidir.','Yolculuk Merkezi, kullanıcı seçimlerini tarayıcının localStorage alanında tutabilir. Bu teknik bir çerez olmayabilir; ancak cihazda bilgi sakladığı için şeffaflık kapsamındadır.']},
      {heading:'Zorunlu ve isteğe bağlı teknolojiler',text:['Temel site işleyişini ve güvenliğini sağlayan teknolojiler ile tercihe bağlı analiz/pazarlama teknolojileri birbirinden ayrılmalıdır. İsteğe bağlı teknolojiler devreye alınırsa gerektirdiği hâllerde önceden açık rıza alınmadan başlatılmamalıdır.','Mevcut kodda tanımlanmamış analiz veya reklam servislerini çalışıyormuş gibi listelemiyoruz. Yeni bir servis eklenmeden önce amaç, sağlayıcı, süre ve aktarım bilgileri envantere eklenecektir.']},
      {heading:'Tercihlerinizi nasıl yönetirsiniz?',text:['Sitenin alt bölümündeki “Gizlilik Tercihleri” bağlantısı üzerinden yerel planlama verilerinin cihazda saklanmasını yönetebilir ve kaydedilen veriyi silebilirsiniz.','Tarayıcınızdan site verilerini temizlemeniz de cihazda tutulan tercihlerin kaldırılmasını sağlar.']},
      {heading:'Güncelleme',text:['Bu sayfa teknik envanter değiştikçe gözden geçirilir. Üçüncü taraf analiz/pazarlama araçları etkinleştirilirse açık rıza yönetimi ve çerez listesi yayına alınmadan önce güncellenmelidir.']}
    ]
  },
  basvuru:{
    kicker:'KVKK 11 VE 13. MADDE',
    title:'Veri Sahibi Başvurusu',
    intro:'Kişisel verileriniz hakkında bilgi edinme, düzeltme veya silme gibi taleplerinizi iletme usulü.',
    sections:[
      {heading:'Başvuru kapsamı',text:['İlgili kişi olarak verinizin işlenip işlenmediğini öğrenme, işleme amacını ve aktarım alıcılarını öğrenme, yanlış verinin düzeltilmesini, kanuni şartlar oluştuğunda silme veya yok edilmesini isteme ve diğer KVKK 11. madde haklarını kullanabilirsiniz.']},
      {heading:'Başvuru için gerekli bilgiler',text:['Ad-soyad, ilgili kişi olduğunuzu değerlendirmeye yarayan asgari bilgiler, talebinizin açık konusu ve yanıt tercihiniz belirtilmelidir. Kimlik belgenizi veya hassas bilgilerinizi genel iletişim formu serbest metin alanına göndermeyin.','Veri sorumlusunun doğrulanmış posta adresi ve kanuna uygun elektronik başvuru kanalı yayına alınmadan önce ilan edilmelidir.']},
      {heading:'Başvurunun iletilmesi ve yanıt',text:['Başvuru, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’deki yöntemlerden biriyle veri sorumlusuna iletilir. Talepler mümkün olan en kısa sürede ve en geç 30 gün içinde sonuçlandırılır.','Bu sayfa bilgilendirme içindir; altındaki bağlantı genel iletişim formuna açılır. Genel iletişim formu tek başına mevzuattaki bütün resmî başvuru kanallarının yerini almaz.']}
    ]
  },
  'on-rezervasyon-kosullari':{
    kicker:'TUR DANIŞMANLIĞI / ÖN TALEP',
    title:'Ön Rezervasyon Bilgilendirmesi',
    intro:'Sitede gönderilen ön başvurunun niteliği ve seyahat koşullarının doğrulanması.',
    sections:[
      {heading:'Ön talep, kesin rezervasyon değildir',text:['Ön rezervasyon formu, seçtiğiniz tarih, tur, oda ve yolcu sayısı hakkında Lebbeyk ile danışmanlık görüşmesi başlatır. Başvurunun gönderilmesi tek başına satın alma, ödeme veya kontenjan garantisi oluşturmaz.']},
      {heading:'Fiyat ve konaklama teyidi',text:['Tur sayfalarındaki dönemsel fiyatlar, doğrulama durumu belirtilen kaynak referanslarıdır. Kişi sayısına göre hesaplanan tutara tek kullanım, oda paylaşımı, çocuk yaş grubu, uçuş farkı veya başka ek bedeller dâhil olmayabilir.','Seçilen uçuş, otel, hizmet kapsamı, geçerli ücret, iptal ve iade koşulları ancak ilgili programın yazılı teklifi ve hukuki sözleşme belgeleri üzerinden kesinleştirilir.']},
      {heading:'Seyahat belgeleri ve hizmet sözleşmesi',text:['Pasaport, vize, sigorta, çocuk yolcu, aktarma, sağlık ve ülkeye giriş gereklilikleri ilgili tarihte geçerli kurallara göre ayrıca doğrulanmalıdır.','Ödeme ve kesin paket tur satışı başlatılacaksa mevzuata uygun sözleşme, ön bilgilendirme, iptal/iade ve diğer ticari koşullar ayrı süreçte sunulmalıdır.']},
      {heading:'Kişisel veri işlemleri',text:['Başvuru sırasında alınan iletişim ve seyahat tercihi bilgileri için KVKK Aydınlatma Metni’ni okuyunuz. Kampanya ileti onayı, ön talebin zorunlu parçası değildir.']}
    ]
  }
};

export const policyNavigation:{key:PolicyKey,path:string,label:string}[]=[
  {key:'kvkk',path:'/kvkk-aydinlatma',label:'KVKK Aydınlatma'},
  {key:'gizlilik',path:'/gizlilik-politikasi',label:'Gizlilik Politikası'},
  {key:'cerez',path:'/cerez-politikasi',label:'Çerez Politikası'},
  {key:'basvuru',path:'/veri-sahibi-basvurusu',label:'Veri Sahibi Başvurusu'},
  {key:'on-rezervasyon-kosullari',path:'/on-rezervasyon-kosullari',label:'Ön Rezervasyon Koşulları'},
];
export function LegalPage({kind}:{kind:PolicyKey}){
  const policy=details[kind];
  return <>
    <PageMeta title={policy.title} description={policy.intro}/>
    <section className="lbk-sand-field min-h-screen bg-[#F3ECE0] pb-24 pt-36 text-[#2D2016] lg:pt-44">
      <div className="lbk-container">
        <Link to="/kurumsal-belgeler" className="inline-flex items-center gap-2 text-xs font-semibold text-[#7D5834]"><ArrowLeft className="h-4 w-4"/> Kurumsal Bilgiler</Link>
        <div className="mt-8 grid gap-9 border-b border-[#A78B66]/35 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="font-mono text-[11px] tracking-[.15em] text-[#8D673E]">LEBBEYK TURİZM / {policy.kicker}</p><h1 className="mt-6 max-w-5xl font-editorial text-[clamp(3.5rem,6.4vw,7.3rem)] leading-[1.02]">{policy.title}</h1></div>
          <p className="text-sm leading-[1.95] text-[#705944] lg:col-span-4">{policy.intro}</p>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)]">
          <nav aria-label="Hukuki bilgilendirmeler" className="lg:sticky lg:top-32 lg:self-start"><p className="mb-4 font-mono text-[10px] tracking-[.14em] text-[#987247]">BİLGİLENDİRME MERKEZİ</p><div className="flex flex-col gap-1">{policyNavigation.map(p=><Link key={p.key} to={p.path} aria-current={p.key===kind?'page':undefined} className={'rounded-xl px-4 py-3 text-xs font-semibold transition-colors '+(p.key===kind?'bg-[#DFD0B9] text-[#4B321C]':'text-[#796149] hover:bg-white/70')}>{p.label}</Link>)}</div></nav>
          <div className="min-w-0 space-y-6">
            <div className="flex gap-3 rounded-2xl border border-[#BDA27D]/55 bg-[#E9DCC8] p-5 text-xs leading-[1.8] text-[#715237]"><ShieldCheck className="mt-1 h-5 w-5 shrink-0"/><p><strong>Yayın hazırlığı notu:</strong> Şirketin veri sorumlusu tam ticaret unvanı, kayıtlı adresi, resmî başvuru kanalları, saklama süreleri ve hizmet sağlayıcı envanteri yetkili belgelerle doğrulanmalıdır. Bu taslak metinler bu bilgiler tamamlanmadan nihai hukuki uyum belgesi sayılmaz.</p></div>
            {policy.sections.map((section,i)=><article key={section.heading} className="rounded-[22px] border border-[#BDA27D]/35 bg-[#FFFBF5] p-6 shadow-[0_14px_40px_rgba(55,34,15,.05)] sm:p-10"><span className="font-mono text-[10px] text-[#956D43]">{String(i+1).padStart(2,'0')}</span><h2 className="mt-3 font-editorial text-[clamp(2rem,3.2vw,3.5rem)]">{section.heading}</h2><div className="mt-6 space-y-4">{section.text.map(t=><p key={t} className="text-sm leading-[2] text-[#5F4B38]">{t}</p>)}</div></article>)}
            <div className="flex flex-wrap items-center gap-5 border-t border-[#BDA27D]/30 pt-8 text-xs"><Link to="/iletisim" className="inline-flex items-center gap-2 text-[#77502B]">İletişim <ArrowUpRight className="h-4 w-4"/></Link><a href="https://www.kvkk.gov.tr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#77502B]">KVKK Resmî Kaynakları <ArrowUpRight className="h-4 w-4"/></a></div>
          </div>
        </div>
      </div>
    </section>
  </>;
}
