import { PortfolioItem, RamsPrinciple } from "./types";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "karakoy-coffee",
    name: "Karaköy Coffee Co.",
    slogan: "Sadece kahve. Sadece Karaköy.",
    industry: "Kahve Kavurma & Bar",
    neighborhood: "Karaköy",
    aboutText: "Gereksiz her şeyden arınmış, çekirdeğin saf aromasına odaklanan demlenme süreçleri. İki masa, bir tezgah ve taze kahve kokusu.",
    details: [
      "Her gün 08:00 - 19:00",
      "Kemankes Karamustafa Pasa Mah. No: 12",
      "hello@karakoycoffee.co"
    ],
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "pera-books",
    name: "Pera Sahaf",
    slogan: "Tarihin tozlu sayfalarda vuku bulan dinginliği.",
    industry: "Bağımsız Kitapçı",
    neighborhood: "Beyoğlu",
    aboutText: "1940'lardan bugüne uzanan nadide baskılar, eski İstanbul haritaları ve sessizlik. Sayfalara dokunmanın ve zamanı yavaşlatmanın yeri.",
    details: [
      "Pazartesi hariç 11:00 - 18:00",
      "Asmalımescit Sokak No: 7/A Beyoğlu",
      "pera.books@gmail.com"
    ],
    imageUrl: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "moda-clay",
    name: "Atölye Moda",
    slogan: "Sadece toprak ve parmak uçları.",
    industry: "Seramik Atölyesi",
    neighborhood: "Kadıköy",
    aboutText: "Çamurun el yapımı seramik eserlere dönüştüğü duru bir alan. Renk karmaşasından uzak, formun ve dokunun öne çıktığı işler.",
    details: [
      "Çarşamba - Pazar 10:00 - 17:30",
      "Caferağa Mah. Şair Nefi Sokak No: 18",
      "hello@atolyemoda.co"
    ],
    imageUrl: "https://images.unsplash.com/photo-1565192647048-f997ded87970?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "zanaat-tailor",
    name: "Zanaat Galata",
    slogan: "Kalıpların ötesinde, zamansız kesimler.",
    industry: "Butik Terzi & Atölye",
    neighborhood: "Galata",
    aboutText: "Doğal keten, yün ve pamuk kumaşların usta ellerde hayat bulmuş dikişsiz asilliği. Modadan bağımsız, kişiye özel bir deneyim.",
    details: [
      "Randevu ile 10:00 - 19:00",
      "Serdar-ı Ekrem Sokak No: 22 Galata",
      "atelier@zanaatgalata.co"
    ],
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "bebek-teagarden",
    name: "Bebek Çınarı",
    slogan: "Asırlık bir gölgenin altındaki taze demlik.",
    industry: "Geleneksel Çay Bahçesi",
    neighborhood: "Beşiktaş",
    aboutText: "Devasa çınar ağacının altında, Boğaz dalgalarının sesine eşlik eden ince belli bardaklar. İstanbul'un en yalın dinlenme durağı.",
    details: [
      "Hergün 07:00 - 00:00",
      "Bebek Parkı Yanı, Beşiktaş",
      "info@bebekcinari.com"
    ],
    imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop"
  }
];

export const RAMS_PRINCIPLES: RamsPrinciple[] = [
  {
    number: "01",
    title: "İyi tasarım yenilikçidir.",
    shortTitle: "Yenilikçilik",
    description: "Yenilik olanakları hiçbir şekilde tükenmiş değildir. Teknolojik gelişme her zaman yeni tasarımlar için yeni fırsatlar sunar. Ancak yenilikçi tasarım her zaman yenilikçi teknoloji ile birlikte gelişir ve asla kendi başına bir amaç olamaz.",
    webApplication: "Modern teknolojiyi (örneğin yapay zekayı) gözü yormayan, insan dostu bir formda sunuyoruz. Karmaşık arayüzler yerine yalın etkileşimler tasarlıyoruz."
  },
  {
    number: "02",
    title: "İyi tasarım bir ürünü kullanışlı kılar.",
    shortTitle: "Kullanışlılık",
    description: "Bir ürün kullanılmak üzere satın alınır. Sadece işlevsel olmakla kalmayıp psikolojik ve estetik açıdan da belirli kriterleri yerine getirmelidir. İyi tasarım, ürünü kullanışlı hale getirirken, işlevini engelleyebilecek her şeyi göz ardı eder.",
    webApplication: "Dikkati dağıtan süslemeleri, gereksiz animasyonları ve kullanıcıyı yoran 'pop-up'ları kaldırarak sadece asıl göreve odaklanıyoruz."
  },
  {
    number: "03",
    title: "İyi tasarım estetiktir.",
    shortTitle: "Estetik",
    description: "Bir ürünün estetik kalitesi, onun kullanışlılığı ile bütünleşiktir; çünkü her gün kullandığımız ürünler kişisel refahımızı ve çevremizi derinden etkiler. Ancak sadece düzgün üretilmiş objeler güzel olabilir.",
    webApplication: "Negatif boşlukları, titizlikle seçilmiş yazı boyutlarını ve gözü yormayan renk kombinasyonlarını bir sanat galerisi hassasiyetiyle buluşturuyoruz."
  },
  {
    number: "04",
    title: "İyi tasarım ürünü anlaşılır kılar.",
    shortTitle: "Anlaşılırlık",
    description: "Ürünün yapısını netleştirir. Ürünün kendi sesini duyurmasını sağlar. En iyi durumda ise ürün kendi kendini açıklar.",
    webApplication: "Kullanıcı kılavuzuna ihtiyaç duymayan, sezgisel ve temiz gezinme hiyerarşileri kuruyoruz."
  },
  {
    number: "05",
    title: "İyi tasarım dürüsttür.",
    shortTitle: "Dürüstlük",
    description: "Bir ürünü gerçekte olduğundan daha yenilikçi, güçlü veya değerli göstermeye çalışmaz. Kullanıcıya tutamayacağı sözler vermez.",
    webApplication: "Yanıltıcı pazarlama hilelerinden (dark patterns) tamamen kaçınıyor, tüm içerikleri olduğu gibi, dürüst ve berrak sergiliyoruz."
  },
  {
    number: "06",
    title: "İyi tasarım mütevazıdır.",
    shortTitle: "Mütevazılık",
    description: "Amaca hizmet eden ürünler alet gibidirler. Ne dekoratif nesnelerdir ne de sanat eserleri. Bu nedenle tasarımları hem tarafsız hem de ölçülü olmalı, kullanıcının kendini ifade etmesine alan bırakmalıdır.",
    webApplication: "Sitemiz ve yaptığımız tasarımlar kendilerini dayatmaz. Onlar sanatı sergileyen minimalist galeriler gibi tarafsız birer kapsayıcıdır."
  },
  {
    number: "07",
    title: "İyi tasarım uzun ömürlüdür.",
    shortTitle: "Uzun Ömürlülük",
    description: "Moda olmaktan kaçınır ve bu nedenle asla eskimiyor gibi görünür. Bugünün geçici trendlerine boyun eğmeyen tasarımlar, günümüz tüketim toplumunda bile uzun yıllar değerini korur.",
    webApplication: "Her sene değişen görsel trendlerin yerine, 10 yıl sonra dahi taze ve asil duracak tipografik ve yapısal temellere güveniyoruz."
  },
  {
    number: "08",
    title: "İyi tasarım en ince ayrıntısına kadar tutarlıdır.",
    shortTitle: "Tutarlılık",
    description: "Hiçbir şey şansa veya keyfe bırakılmamalıdır. Tasarım sürecindeki doğruluk ve özen, kullanıcıya duyulan saygının bir ifadesidir.",
    webApplication: "0 piksel keskinliğinde köşeler, mükemmel dikey hizalamalar ve piksel hassasiyetinde tutarlı boşluk hiyerarşileri uyguluyoruz."
  },
  {
    number: "09",
    title: "İyi tasarım çevre dostudur.",
    shortTitle: "Çevre Dostu",
    description: "Tasarım, çevrenin korunmasına önemli bir katkıda bulunur. Kaynakları korur ve ürünün ömrü boyunca fiziksel ve görsel kirliliği en aza indirir.",
    webApplication: "Hafif kod yapıları, asgari görsel boyutu ve temiz tasarımıyla sunucu enerji tüketimini ve internet bant genişliğini en aza indirgiyoruz."
  },
  {
    number: "10",
    title: "İyi tasarım olabildiğince az tasarımdır.",
    shortTitle: "En Az Tasarım",
    description: "Daha az, ama daha iyi. Saflığa dönmek, sadeliğe dönmek. Tasarım, temel unsurlara odaklanmalı ve gereksiz yüklerden arındırılmalıdır.",
    webApplication: "Dieter Rams'in meşhur 'Less, but better' düsturu. Sadece gerekli olanı tutuyor, geri kalan her şeyi siliyoruz."
  }
];
