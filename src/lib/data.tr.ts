/*
 * Turkish site copy (/tr pages). Same shape as data.ts: change texts here,
 * keep keys, links and image paths in step with data.ts.
 *
 * Pictures and videos live in /public/images/... and are referenced as
 * "/images/...". Optional fields: if a text is "" or a list is empty, that
 * part of the page is hidden.
 */

export type Tone = "coral" | "navy" | "paper" | "sand";

export type Media = { src: string; alt: string };

export type Video = {
  src: string;
  poster: string;
  label: string;
};

export type Slide = { src: string; alt: string };

/* Instagram accounts shown on the reel screens. */
const IG_HALE = { account: "itshalegurel", avatar: "/images/ig/hale.png", verified: true, follow: false };
const IG_EVA = { account: "eva_commerce", avatar: "/images/ig/eva.png", verified: false, follow: true };
const IG_SUN = { account: "sunexpress", avatar: "/images/ig/sunexpress.png", verified: true, follow: true };

export const site = {
  name: "Halenur Gurel",
  shortName: "HALENUR GUREL",
  location: "İzmir",
  // Put your CV in /public (e.g. /public/halenur-gurel-cv.pdf) and set the path here.
  // While this is empty, every "CV'yi indir" button stays hidden.
  cvUrl: "/Halenur-Gurel-CV.pdf",
};

export const contact = {
  email: "halenur.gurel@hotmail.com",
  linkedin: "https://www.linkedin.com/in/halenurgurel/",
  instagram: "https://instagram.com/itshalegurel",
  tiktok: "https://tiktok.com/@itshalegurel",
  youtube: "https://youtube.com/@itshalegurel",
  creatorSite: "https://itshalegurel.vercel.app",
  github: "https://github.com/halenurgurel",
};

export const nav = [
  { label: "Hikâyem", href: "/tr/journey" },
  { label: "Çalışmalarım", href: "/tr/work" },
  { label: "Yetkinlikler", href: "/tr/skills" },
  { label: "Deneyim", href: "/tr/experience" },
  { label: "İletişim", href: "#contact" },
];

export const footer = {
  title: "Sosyal medyanızı emanet edebileceğiniz birini mi arıyorsunuz?",
};

/* Small interface texts: buttons, labels, page titles in the browser tab. */
export const ui = {
  social: {
    email: "E-posta gönder",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    tiktok: "TikTok",
    youtube: "YouTube",
    github: "GitHub",
  },
  langSwitch: { label: "EN", title: "English" },
  meta: {
    siteTitle: "Halenur Gurel · Sosyal medya ve içerik uzmanı",
    description:
      "Sosyal medya ve içerik uzmanı: müşteri ilişkileri, marka içerikleri, veri ve kendi içerik üretici kanallarım.",
    locale: "tr_TR",
    journey: "Hikâyem",
    work: "Çalışmalarım",
    myChannels: "İçerik üreticisi",
    brandContent: "Eva Commerce marka içerikleri",
    customerRelations: "SunExpress müşteri ilişkileri",
    skills: "Yetkinlikler",
    experience: "Deneyim",
    dev: "Yazılım projeleri",
  },
  home: {
    seeMyWork: "Çalışmalarımı gör ↗",
    downloadCv: "CV'yi indir",
    readJourney: "Hikâyenin tamamı →",
    allWork: "Tüm çalışmalar →",
    learningTitle: "Öğrenmeye devam",
    learningNote: "kurslar, bootcamp'ler, sertifikalar",
  },
  journey: {
    chapter: "{n}. dönem",
    gave: "Kazandırdığı: ",
    nextLabel: "Sıradaki",
    nextTitle: "Çalışmalarım",
  },
  next: "Sıradaki",
  backTo: "Geri dön",
  allWork: "Tüm çalışmalar",
  madeFor: "Hedef kitle",
  theHook: "Hook",
  whyItWorked: "Neden işe yaradı?",
  swipe: "{n} görsel için kaydır →",
  seeInPractice: "Örneklerini incele →",
  downloadCv: "CV'yi indir",
  roles: "Pozisyonlar",
  certificates: "Sertifikalar",
  languages: "Diller",
  education: "Eğitim",
  live: "Canlı site ↗",
  github: "GitHub ↗",
  screenshot: "ekran görüntüsü",
  carousel: {
    previous: "Önceki görsel",
    next: "Sonraki görsel",
    of: "/",
    goTo: "Görsele git",
  },
  reel: {
    follow: "Takip et",
    addComment: "Yorum ekle…",
    play: "Oynat",
    pause: "Durdur",
    soundOn: "Sesi aç",
    soundOff: "Sesi kapat",
  },
};

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const home = {
  hello: "Merhaba, ben Hale.",
  title: "Sosyal medya, yorumlardan içerik planlamasına.",
  intro:
    "Sosyal medya ve içerik uzmanı olarak bir havayolu şirketinin DM kutusundan, B2B markanın tüm kanallarına, oradan kendi içerik üretici hesaplarıma; insanların kaydettiği ve paylaştığı içerikler üretiyorum.",
  sayHi: "ya da bana bi' merhaba de:",
  photo: { src: "/halenur-gurel.jpg", alt: "Portrait of Halenur Gurel" },
  pillarsTitle: "Sosyal medya ekibinize neler katabilirim?",
  pillarsNote: "bir işin altı yönü →",
  stats: [
    { value: "5 yıl", label: "2021'den beri sosyal medyada" },
    {
      value: "7",
      label:
        "platform: Instagram, TikTok, YouTube, LinkedIn, Spotify, X, Facebook",
    },
    { value: "4", label: "marka: SunExpress, Eva Commerce, Ravlexo, Vueria" },
    { value: "12+", label: "aydır kendi kanallarımda içerik üretiyorum" },
  ],
  /* Short cards on Home. The Skills page uses the longer `pillars` list below. */
  pillars: [
    {
      title: "İçerik stratejisi ve yönetimi",
      text: "Takvim planlama, senaryo yazma ve markanın sosyal medya platformlarını fikirden yayın aşamasına kadar yönetme.",
      href: "/tr/skills",
    },
    {
      title: "Marka itibarı ve müşteri ilişkileri",
      text: "SunExpress Havayolları'nın Instagram, X ve Facebook'taki itibarını 3 yılı aşkın süre yöneten bir ekip ile herkesin gözü önünde müşteri memnuniyetini yüksek tutmak.",
      href: "/tr/work/customer-relations",
    },
    {
      title: "Video ve podcast prodüksiyonu",
      text: "CapCut ile kısa ve uzun video kurgusu, baştan sona hazırladığım bir podcast serisi.",
      href: "/tr/skills",
    },
    {
      title: "Veri ve analiz",
      text: "KPI ve aylık raporlar, Google Analytics ve API ile beslenen YouTube raporları.",
      href: "/tr/skills",
    },
    {
      title: "Algoritmalar ve trendler",
      text: "Hangi formatların organik olarak büyüdüğünü ve her kategorideki içerik üreticilerinin neler yaptığını takip ediyorum. Sosyal medya bir psikoloji oyunu: ilk 3 saniyeyi kazanan kazanır.",
      href: "/tr/skills",
    },
    {
      title: "Instagram, TikTok ve YouTube'da içerik üreticiliği",
      text: "Kendi kanallarımda, kendi kategorimde yeni formatları, hook'ları ve kurguları test ediyorum.",
      href: "/tr/work/my-channels",
    },
  ],
  journeyTitle: "Hikâyem",
  journeyIntro:
    "Sosyoloji bana insanların nasıl davrandığını öğretti. Müşteri ilişkileri, markalarla nasıl konuştuklarını gösterdi. İçerik üretmek onlara nasıl ulaşacağımı, kod yazmak ise ürünlerin nasıl ortaya çıktığını öğretti.",
  workTitle: "Öne çıkan çalışmalar",
};

/* The six skill pillars on the Skills page. */
export const pillars = [
  {
    title: "İçerik stratejisi ve yönetimi",
    long: "İçerik başlıklarından ekibin gerçekten uygulayabileceği bir yayın takvimine.",
    tags: [
      "İçerik stratejisi ve planlama",
      "Marka konumlandırma",
      "Senaryo ve metin yazarlığı",
      "LinkedIn bülteni",
      "Notion ile iş akışı",
    ],
    href: "/tr/work/brand-content",
  },
  {
    title: "Marka itibarı ve müşteri ilişkileri",
    long: "SunExpress Havayolları'nın Instagram, X ve Facebook'taki itibarını 3 yılı aşkın süre yöneten bir ekip ile timeline'da müşteri memnuniyetini yüksek tutmak.",
    tags: [
      "Mesaj ve yorum yönetimi",
      "Kriz anlarında doğru iletişim",
      "Duygu analizi takibi",
      "CRM ve satış personaları",
    ],
    href: "/tr/work/customer-relations",
  },
  {
    title: "Video ve podcast prodüksiyonu",
    long: "Çekim, kurgu ve tek bir kayıttan birçok içerik çıkarmak.",
    tags: [
      "Kısa ve uzun video kurgusu",
      "CapCut",
      "Uçtan uca podcast prodüksiyonu",
      "Canva ile carousel ve görsel tasarımı",
      "Yapay zekâ ile video ve görsel üretimi (Higgsfield, Sora, Veo3)",
    ],
    href: "/tr/work/brand-content",
  },
  {
    title: "Veri ve analiz",
    long: "Sadece grafikle değil, net bir kararla biten raporlar.",
    tags: [
      "Aylık ve haftalık KPI raporları",
      "Google Analytics ve SEO",
      "Meta Business",
      "API ile YouTube raporlaması",
    ],
    href: "/tr/work/brand-content",
  },
  {
    title: "Algoritmalar ve trendler",
    long: "Hangi formatların organik olarak büyüdüğünü ve her kategorideki içerik üreticilerinin neler yaptığını takip ediyorum. Sosyal medya bir psikoloji oyunu: ilk 3 saniyeyi kazanan oyunu da kazanır.",
    tags: [
      "Trend ve rakip takibi",
      "Organik büyüyen formatları araştırma",
      "Instagram ve TikTok analizleri",
      "Kitle psikolojisi",
    ],
    href: "/tr/work/my-channels",
  },
  {
    title: "Instagram, TikTok ve YouTube'da içerik üreticiliği",
    long: "Kendi kanallarımda, kendi kategorimde yeni formatları, hook'ları ve kurguları test ediyorum.",
    tags: [
      "Hook ve format denemeleri",
      "Çekim ve kurgu",
      "Instagram, TikTok, YouTube",
      "Claude ve GPT Image",
    ],
    href: "/tr/work/my-channels",
  },
];

export const learning = [
  "Dijital Pazarlama Bootcamp · Digital Hub",
  "Full-Stack Web Geliştirme · GoIT",
  "Meta Business 101",
  "Power of Storytelling · Neoskola",
  "McKinsey Forward Program",
  "Understanding JIRA · Udemy",
];

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export const journeyPage = {
  kicker: "hikâyem",
  title: "Sosyolojiden sosyal medyaya.",
  intro:
    "Kâğıt üzerinde birbirinden farklı görünen yedi dönem. Bugün nasıl çalıştığımı her biri ayrı ayrı şekillendirdi.",
};

export const journey = [
  {
    period: "2014 – 2019",
    short: "2014–19",
    title: "İnsanı anlamak",
    where: "Sosyoloji (İngilizce), İzmir Ekonomi Üniversitesi",
    summary: "İzmir Ekonomi Üniversitesi, Sosyoloji. Tam burslu.",
    text: "Tam başarı bursuyla okudum. Sosyal araştırma yöntemleri, tüketici davranışı ve grupların nasıl karar aldığı üzerine çalıştım.",
    gave: "insanların davranışlarının ardındaki nedenleri görmek",
    image: {
      src: "/images/journey/campus.jpg",
      alt: "Graduation day",
      position: "center 30%",
      wide: false,
    },
  },
  {
    period: "2021 – 2025",
    short: "2021–25",
    title: "Her şeyin başladığı yer",
    where:
      "Sosyal Medya Müşteri İlişkileri, Turkcell Global Bilgi (SunExpress Havayolları)",
    summary: "SunExpress Havayolları'nın sosyal medya müşteri ilişkileri.",
    text: "Bir havayolu şirketinin Instagram, X ve Facebook mesajlarında geçen üç buçuk yıl: sorunları herkesin gözü önünde çözdük, içerikleri güncel tuttuk, rakipleri takip ettik ve her hafta KPI raporladık.",
    gave: "insanların markalarla nasıl konuştuğunu anlamak",
    image: {
      src: "/images/journey/work.jpg",
      alt: "At work for SunExpress",
      position: "center 30%",
      wide: false,
    },
  },
  {
    period: "2024",
    short: "2024",
    title: "İşin temellerini öğrenmek",
    where: "Dijital Pazarlama Bootcamp, Digital Hub",
    summary:
      "Dijital Pazarlama Bootcamp: SEO, Meta Business, sosyal medya ve influencer pazarlaması.",
    text: "Neler Öğrendim?\nMeta'da performans pazarlaması, Semrush ve Google Analytics ile SEO, sosyal medya pazarlaması, influencer pazarlaması ve viral içerik stratejisi.",
    gave: "pazarlamanın temel araçları",
    image: {
      src: "/images/journey/bootcamp.jpg",
      alt: "Digital Marketing Bootcamp certificate",
      position: "center",
      wide: true,
    },
  },
  {
    period: "2025 – 2026",
    short: "2025–26",
    title: "Kod yazmayı öğrenmek",
    where: "Full-Stack Web Developer Bootcamp, GoIT",
    summary: "GoIT Full-Stack Bootcamp: React, TypeScript, Next.js ve Node.js.",
    text: "React, TypeScript, Next.js ve Node.js. Ekip projelerini Agile sprintlerle yürüttük: günlük toplantılar, kod incelemeleri ve ortak teslim tarihleri.",
    gave: "sistem odaklı düşünmek",
    image: {
      src: "/images/journey/coding.jpg",
      alt: "My coding setup",
      position: "center 55%",
      wide: false,
    },
  },
  {
    period: "Oca – Tem 2026",
    short: "Oca–Tem 26",
    title: "Ürün geliştirmek",
    where: "Front-End Developer, JuniusTech ve Invora",
    summary:
      "JuniusTech ve Invora'da front-end geliştirici. Bir ürünün nasıl geliştirildiğini içeriden gördüm.",
    text: "Önce JuniusTech'te bir online terapi platformunun arayüzlerini, ardından Invora'da kurumsal bir SaaS ürününü geliştirdim. React, Next.js ve TypeScript ile çalıştım, UX ve UI kararlarında yer aldım, backend ekipleriyle yakın çalıştım.",
    gave: "bir ürünün nasıl geliştirilip yayına alındığını görmek",
    image: {
      src: "/images/journey/frontend.jpg",
      alt: "At my desk as a front-end developer",
      position: "center",
      wide: false,
    },
  },
  {
    period: "2026",
    short: "2026",
    title: "Marka kanallarını yönetmek",
    where: "Pazarlama Uzmanı, Eva Commerce",
    summary:
      "Pazarlama Uzmanı: bir e-ticaret grubunun podcast, video ve sosyal medya çalışmaları.",
    text: "Sıfırdan kurulan bir podcast, Reels, LinkedIn ve YouTube içerikleri, iki alt marka ve veriye dayalı aylık raporlar.",
    gave: "öğrendiklerimin hepsini bir arada kullanmak",
    image: {
      src: "/images/journey/filming.jpg",
      alt: "Selfie while filming",
      position: "center 30%",
      wide: false,
    },
  },
  {
    period: "Ara 2025 – günümüz",
    short: "Ara 25 – günümüz",
    title: "Kendi içeriğimi üretmek",
    where: "itshalegurel: Instagram, TikTok ve YouTube",
    summary: "Instagram, TikTok ve YouTube'da içerik üreticisi.",
    text: "Aralık 2025'ten beri Instagram, TikTok ve YouTube için içerik üretiyorum. Kendi kategorimde format, hook ve kurgu denemeleri yapıyor, izleyiciyi neyin ekranda tuttuğunu öğreniyorum.",
    gave: "neyin işe yaradığını bizzat deneyimlemek",
    image: {
      src: "/images/journey/creator.jpg",
      alt: "Shooting creator content",
      position: "center 35%",
      wide: false,
    },
  },
];

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export const workPage = {
  kicker: "öne çıkan çalışmalar",
  title: "Kendi kanallarımdan bir markanın tüm iletişimine.",
};

/* Work cards, newest first. Used on Home (short) and the Work page (long). */
export const workCards = [
  {
    href: "/tr/work/my-channels",
    tone: "coral" as Tone,
    label: "İçerik Üreticisi",
    longLabel: "İçerik Üreticisi · Ara 2025 – günümüz",
    title: "Merak uyandıran içerik paylaşılır",
    teaser:
      "2026'da Instagram'da 17,6 milyon izlenmeye ulaşan bir güzellik kanalı.",
    description:
      "Manikür, makyaj ve cilt bakımı üzerine bir güzellik kanalı. 2026'da Instagram'da 17,6 milyon izlenme. Üç paylaşımın detaylı analizi ve bir içeriği daha fazla kişiye ulaştırmak için öğrendiklerim.",
    cta: "İncele →",
    visual: {
      kind: "phone" as const,
      background: "#8F3322",
      images: [
        {
          src: "/images/work/instagram-profile.jpg",
          alt: "itshalegurel Instagram profile",
        },
      ],
    },
  },
  {
    href: "/tr/work/brand-content",
    tone: "paper" as Tone,
    label: "Pazarlama · Eva Commerce",
    longLabel: "Pazarlama · Eva Commerce · 2026",
    title: "Bir B2B markasının sesini her kanalda duyurmak",
    teaser: "Her formatı neden hazırladığımız, nasıl çekip kurguladığım.",
    description:
      "Her formatı neden hazırladığımız, nasıl çekip kurguladığım ve ortaya çıkan sonuçlar.",
    cta: "İncele →",
    visual: {
      kind: "contain" as const,
      background: "#FFFFFF",
      images: [
        {
          src: "/images/work/eva-accelerate.jpg",
          alt: "Eva Commerce at Amazon Accelerate 2026 post",
        },
      ],
    },
  },
  {
    href: "/tr/dev",
    tone: "sand" as Tone,
    label: "Front-end geliştirici",
    longLabel: "Front-end geliştirici · JuniusTech ve Invora · Oca – Tem 2026",
    title: "React ve Next.js ile ürün geliştirmek",
    teaser:
      "JuniusTech ve Invora'da geçen altı ay ve bu sürede geliştirdiğim projeler.",
    description:
      "JuniusTech ve Invora'da geçen altı ay ve bu sürede geliştirdiğim altı proje: kalori takip uygulamasından terapist randevu uygulamasına.",
    cta: "Projeleri incele →",
    visual: {
      kind: "screens" as const,
      background: "#D6CCB9",
      images: [
        { src: "/screenshots/slim-mom1.png", alt: "Slim Mom project" },
        { src: "/screenshots/money-guard1.png", alt: "Money Guard project" },
      ],
    },
  },
  {
    href: "/tr/work/customer-relations",
    tone: "navy" as Tone,
    label: "Müşteri ilişkileri · SunExpress",
    longLabel: "Müşteri ilişkileri · SunExpress Havayolları · 2021 – 2025",
    title: "Bir havayolu şirketinin sosyal medyadaki itibarını yönetmek",
    teaser:
      "Her şeyin başladığı yer: SunExpress için sosyal medyada müşteri hizmetleri, akışa trend fikirleri ve 2023 depreminde yaptıklarımız.",
    description:
      "Her şeyin başladığı yer. Ekibimle birlikte üç buçuk yıl boyunca SunExpress Havayolları'nın sosyal medyadaki itibarını yönettik. Gurur duyduğumuz iki çalışma da burada: pazarlama ekibi için trend araştırmaları ve 2023 depreminde yaptıklarımız.",
    cta: "İncele →",
    visual: {
      kind: "photo" as const,
      background: "#2C3A5C",
      images: [
        {
          src: "/images/work/sunexpress-flag.jpg",
          alt: "SunExpress flag on the customer relations desk",
        },
      ],
    },
  },
];

/* ---------- Case study: my own channels ---------- */

export const myChannels = {
  kicker: "içerik üreticisi · itshalegurel",
  title: "Merak uyandıran içerik paylaşılır.",
  intro:
    "Bir yılı aşkın süredir itshalegurel hesabını Instagram, TikTok ve YouTube'da büyütüyorum. Neler paylaştığım, kimin için ürettiğim ve rakamların bana öğrettikleri.",
  stats: [
    { value: "6,5B", label: "Instagram takipçisi" },
    { value: "17,6M", label: "2026'da Instagram izlenmesi" },
    { value: "3M", label: "YouTube izlenmesi" },
    { value: "102B", label: "TikTok beğenisi" },
    { value: "12+", label: "aydır içerik üretiyorum" },
  ],
  profileTitle: "Bugün itshalegurel Profilim",
  profileText:
    "Manikür, makyaj ve cilt bakımı üzerine kurulu bir güzellik kanalı. Her paylaşım küçük bir deney haline getiriyorum. Bir kanca, bir format ve izleyicinin kaydırmayı bırakması için bir sebep olacak içerikler üretiyorum.",
  creatorPortfolio: {
    note: "içerik üretici portfolyom",
    title: "İçerik üretici portfolyoma göz at",
    button: "Siteye git ↗",
  },
  profileImage: {
    src: "/images/work/instagram-profile.jpg",
    alt: "itshalegurel Instagram profile",
  },
  audiencesTitle: "Kimler için içerik üretiyorum?",
  audiencesIntro:
    "Her içeriğimi hedef kitlemin duygularına, yaşadıklarına ve sorunlarına hitap edecek şekilde kurguluyorum. İlk anda merak uyandırmak çok önemli: izleyiciyi videoda tutan, sonra kaydetmesini ya da paylaşmasını sağlayan şey de aslında bu merak.",
  audiences: [
    {
      title: "Manikür ve tırnak bakımı",
      text: "Yeni renkler denemek ve tırnaklarını sağlıklı tutmak isteyenler için.",
      points: [
        "Dikkat çekici ve yeni çıkan ojeleri deniyorum",
        "Kırmızıdan maviye aynı rengin farklı tonlarını karşılaştırıyorum, böylece izleyici kendine en çok yakışan tonu görebiliyor",
        "Her tırnak sorununa bir çözüm öneriyorum: pürüzsüz tırnaklar için 4 aşamalı törpü, kırılan tırnaklar için kütikül yağı, ince tırnaklar için güçlendirici",
        "Ojenin uzun süre kalması için ipuçları veriyorum: ojeyi ince katmanlarla sürme, ojeyi mühürleme ya da dayanıklı bir top coat önerisi",
      ],
    },
    {
      title: "Makyaj",
      text: "Bir ürünü almadan önce gerçekten işe yarayıp yaramadığını bilmek isteyenler için.",
      points: [
        "Viral ürünleri deneyip izleyicilere satın almadan önce dürüst bir yorum sunuyorum",
        "Kalıcı dudak kombinlerinden renkli makyajlara kadar pratik makyaj ipuçları paylaşıyorum",
        "Benzer ürünleri yan yana karşılaştırıyorum",
      ],
    },
    {
      title: "Cilt bakımı",
      text: "Makyajlı ya da makyajsız, cildinin iyi görünmesini isteyenler için.",
      points: [
        "Makyajın daha iyi oturması için cilt bakımı ipuçları",
        "Akneye yatkın cildimi pürüzsüz hale getirmek için neler yaptım",
        "Cilt bakım rutinlerim",
      ],
    },
  ],
  postsTitle: "İçerik analizleri",
  postsNote: "kimin içindi, neden tuttu",
  posts: [
    {
      title: "5 yaz ojesi",
      video: {
        src: "/images/work/creator/reel01.mp4",
        poster: "/images/work/creator/reel01.jpg",
        label: "5 summer nail polishes Reel",
        ig: { ...IG_HALE, caption: "5 tane olayyy niteliğinde Pastel marka yaz ...", music: "manifest, Ajda Pekkan", counts: ["15,4B", "187", "648", "27B", "29,8B"] },
      },
      madeFor: "Bu yaz için yeni oje rengi arayanlar",
      hook: "Yazı: “5 yaz ojesi” ve\nGörsel: İlk saniyeden ekranda tüm ojelerin renklerini gösterme",
      whyItWorked:
        "Beş ojeyi de en başta hem tırnağımda hem fırçada gösterdim. İzleyiciler renklerin numaralarını öğrenmek için videoyu sonuna kadar izledi.",
      results: [
        { value: "1,7M", label: "İzlenme" },
        { value: "15,4B", label: "Beğeni" },
        { value: "29,9B", label: "Kaydetme" },
        { value: "27B", label: "Paylaşım" },
      ],
      links: [
        {
          label: "Instagram'da incele ↗",
          href: "https://www.instagram.com/p/DYhlcI2sEWv/",
        },
      ],
    },
    {
      title: "Okula dönüş için açık renk ojeler",
      video: {
        src: "/images/work/creator/reel02.mp4",
        poster: "/images/work/creator/reel02.jpg",
        label: "Light polish picks Reel",
        ig: { ...IG_HALE, caption: "Abla okulda sürebileceğim açık renkli oje ...", music: "", counts: ["17,4B", "96", "580", "18,4B", "40,6B"] },
      },
      madeFor: "Okula ya da işe dönerken sade ve açık renk bir oje arayanlar",
      hook: "Yazı: “Okulda sürebileceğin 5 açık renkli oje”. Görsel: Kameraya doğru tutulan oje şişeleri",
      whyItWorked:
        "Temiz ve doğal görünen tırnaklar isteyenler için açık tonları yan yana gösterdim. Video tam olarak bu ihtiyaca cevap verdi ve 40 binden fazla kişi kaydetti.",
      results: [
        { value: "1,2M", label: "İzlenme" },
        { value: "17,4B", label: "Beğeni" },
        { value: "40,6B", label: "Kaydetme" },
        { value: "18,3B", label: "Paylaşım" },
      ],
      links: [
        {
          label: "Instagram'da incele ↗",
          href: "https://www.instagram.com/p/DdMlopssOEx/",
        },
      ],
    },
    {
      title: "LYKD'nin viral aydınlatıcısı",
      video: {
        src: "/images/work/creator/reel03.mp4",
        poster: "/images/work/creator/reel03.jpg",
        label: "LYKD highlighter review Reel",
        ig: { ...IG_HALE, caption: "Lykd’ın cam gibi aydınlatan viral highlighter’ı ...", music: "", counts: ["1.806", "26", "23", "1.828", "3.155"] },
      },
      madeFor: "Viral bir ürünü almadan önce denenmiş halini görmek isteyenler",
      hook: "Yazı: “Lykd'ın viral aydınlatıcısı”\nGörsel: İlk saniyeden ürünü gösterme",
      whyItWorked:
        "Ürün zaten viral olduğu için merak edenler birinin denediğini görmek istiyordu. Basit bir inceleme videosu 100 bin izlenmeyi geçti ve ürünü satan mağaza Instagram hesabı üzerinden benimle iletişime geçti. Videoyu kendi TikTok hesabında paylaşmak için izin istedi.",
      results: [
        { value: "157B", label: "İzlenme" },
        { value: "1,8B", label: "Beğeni" },
        { value: "3,1B", label: "Kaydetme" },
        { value: "1,8B", label: "Paylaşım" },
      ],
      links: [
        {
          label: "Instagram'da incele ↗",
          href: "https://www.instagram.com/p/DfnBQftsr23/",
        },
        {
          label: "Mağazanın TikTok paylaşımını incele ↗",
          href: "https://www.tiktok.com/@gratistr/video/7713920853964115221",
        },
      ],
    },
  ],
  algorithmsTitle: "Sosyal medya algoritmalarından öğrendiklerim",
  algorithmsIntro:
    "Bu kurallar Instagram, TikTok ve YouTube Shorts için aynı şekilde geçerli. Detaylar sık değiştiği için güncel gelişmeleri sürekli takip ediyorum.",
  lessons: [
    {
      title: "İzleyicinin psikolojisini anla",
      text: "Takipçilerimin neyi dert ettiğini ve ne istediğini bilmek her senaryomu şekillendiriyor. Her bir içerik bir sorun ve onun çözümü üzerine kurulmalı.",
    },
    {
      title: "İlk 3 saniyeyi kazan",
      text: "İzleyici, videodan ne kazanacağını ilk 3 saniyede ve en dikkat çekici şekilde görmeli.",
    },
    {
      title: "Yazıyla, sesle ya da görselle yakala",
      text: "İzleyicinin kaydırmayı bırakıp videoda kalmasını yazılı, sözlü ya da görsel bir kanca sağlar.",
    },
    {
      title: "Vaadini yerine getir, kaydedilmeyi hak et",
      text: "Kancadan sonra video vaat ettiği cevabı vermeli. İzleyici içeriği kaydedecek ya da bir arkadaşına gönderecek kadar değerli bulursa algoritma onu daha çok kişiye gösterir.",
    },
  ],
  hooksTitle: "İzleyiciyi videoda tutan hook'lar",
  hooks: [
    '"Eğer ... yapmak istiyorsan .... yapmalısın/yapmamalısın"',
    '"... yapmana rağmen sonuç alamıyorsun, çünkü..."',
    '"... yapmadan önce bu 3/5 şeyi kontrol et"',
    "“…'nın 5 yolu”",
    '"... yapmak için 5 yöntem", "herkes ... diyor ama, aslında tam tersi"',
    "“Benim yerimde olsan bunu yapar mıydın?”",
    '"Ben mi yanlış düşünüyorum?"',
  ],
  reach: {
    title: "Bir içeriği nasıl daha fazla kişiye ulaştırıyorum?",
    intro:
      "Algoritma, izleyicinin değerli bulduğu içeriği daha fazla kişiye gösterir. Her videomu bu maddeleri karşılayacak şekilde hazırlıyorum:",
    checks: [
      "İlk 3 saniyede izleyiciyi yakalıyorum.",
      "Kanca'dan sonra izleyici videoyu izlemeye devam ediyor.",
      "Tek bir soruna odaklanıp onu çözüme kavuşturuyorum.",
      "Videonun yarısında izleyicilerin en az yarısı hâlâ izliyor.",
      "Gönderilerimi kaydedilecek ya da birine gönderilecek kadar değerli hale getiriyorum.",
    ],
    outro:
      "Beğeniler artık eskisi kadar önemli değil. Bunların hepsini karşılayan bir içerik çok daha geniş bir kitleye ulaşıyor. Bunu Instagram'ın CEO'su Adam Mosseri söylüyor.",
    stats: [
      { value: "326B", label: "Kaydetme", highlight: true },
      { value: "173B", label: "Paylaşım", highlight: true },
      { value: "169B", label: "Beğeni", highlight: false },
    ],
    note: "2026'da Instagram hesabımdaki içerikler beğenilmekten çok kaydedildi ve paylaşıldı.",
  },
  upToDate: {
    label: "Instagram · güncel kalmak",
    text: "Instagram'ın başındaki isim Adam Mosseri'yi takip ediyorum. Algoritma değişiklikleri ve ipuçları ilk olarak onun cuma günleri hikâyelerde yaptığı soru-cevaplarda ve Voice Notes kanalında paylaşılıyor.",
    link: {
      label: "Instagram'da @mosseri ↗",
      href: "https://www.instagram.com/mosseri/",
    },
  },
};

/* ---------- Case study: brand content (Eva Commerce) ---------- */

export const brandContent = {
  kicker: "pazarlama · Eva Commerce",
  title: "Bir B2B markasının sesini her kanalda duyurmak.",
  intro:
    "E-ticaret hizmetleri veren Eva Commerce için ürettiklerim: her formatı neden hazırladığımız ve nasıl hayata geçirdiğim.",
  facts: [
    { label: "Pozisyon", value: "Pazarlama Uzmanı" },
    { label: "Şirket", value: "Eva Commerce" },
    { label: "Tarih", value: "Tem 2026 – Kas 2026" },
    {
      label: "Araçlar",
      value: "CapCut · Canva · Notion · Yapay zekâ araçları",
    },
  ],
  podcast: {
    kicker: "01 · Podcast · YouTube, Instagram ve Spotify",
    title: "Sıfırdan bir podcast: Connected Commerce",
    columns: [
      {
        label: "Neden hazırladık?",
        text: "Tek bir pazaryerinde satış yapmak artık yetmiyor. Program, aynı anda tüm platformlarda var olmayı konu alıyor. Konuklar e-ticaretin farklı alanlarından: satıcılar, platform CEO'ları ve marka yöneticilerinden oluşuyor.",
      },
      {
        label: "Nasıl hazırladım?",
        text: "Ağustos'tan Ekim'e kadar tüm içerikleri kurgulayıp yayınladım. Her Reel için bölümden bir sorun-çözüm anı seçtim ve boşlukları atarak 40–50 saniyelik videolara dönüştürdüm.",
      },
      {
        label: "Sonuç",
        text: "13 bölüm, 13 konuk. Her konuğa kendi hesaplarından paylaşabilmesi için linkler, video, kapak görseli ve collab bağlantısından oluşan bir içerik paketi hazırladık.",
      },
    ],
    cover: {
      src: "/images/work/eva/podcast/cover.jpg",
      alt: "Connected Commerce episode cover",
      caption: "Bölüm kapağı",
    },
    reel: {
      src: "/images/work/eva/podcast/reel.mp4",
      poster: "/images/work/eva/podcast/reel-poster.jpg",
      label: "Connected Commerce Reel",
      ig: { ...IG_EVA, account: "eva_commerce ve arshenyuk.growth", caption: "Your Amazon listing has two audiences now ...", music: "", counts: ["55", "91", "7", "153", "4"] },
      caption: "Reel",
    },
    highlight: {
      note: "B2B'de bile çok izlenen bir Reel",
      quote:
        "“Amazon ürün sayfanızın artık iki okuru var: insanlar ve yapay zekâ.”",
      text: "Eva'nın CEO'su ve White Label Agency'den Yuliia Arsheniuk, hem alıcıların hem de yapay zekânın anlayacağı Amazon ürün sayfalarının nasıl yazılacağını konuşuyor. Konukla ortak paylaşım (collab) olarak yayınlandı.",
      stats: [
        { value: "17,1B", label: "İzlenme", highlight: true },
        { value: "91", label: "Yorum", highlight: true },
        { value: "54", label: "Beğeni", highlight: false },
      ],
      links: [
        {
          label: "Bölümün tamamı YouTube'da ↗",
          href: "https://youtu.be/mNiDR6sa0-c",
        },
        {
          label: "Reel'i Instagram'da incele ↗",
          href: "https://www.instagram.com/reel/DecS3f2CPiw/",
        },
      ],
    },
  },
  marketplaceMonday: {
    kicker: "02 · Haftalık seri · YouTube, Reels ve carousel",
    title: "Marketplace Monday",
    columns: [
      {
        label: "Neden hazırladık?",
        text: "Her pazartesi, bir önceki hafta e-ticaret dünyasında olanların kısa bir özeti: Amazon, Shopify, TikTok Shop, Walmart, Google ve Meta.",
      },
      {
        label: "Nasıl hazırladım?",
        text: "Programın adını koydum, logosunu tasarladım, senaryosunu yazdım ve kamera karşısında sundum. Her bölümden 4–5 dakikalık bir YouTube videosu, her platformu tek cümleyle özetleyen bir Reel ve bir carousel çıkardım.",
      },
    ],
    youtube: {
      href: "https://youtu.be/McQJeF4S8Xs",
      image: {
        src: "/images/work/eva/marketplace-monday/youtube.jpg",
        alt: "Marketplace Monday YouTube episode thumbnail",
      },
      label: "Bölümü YouTube'da izle ↗",
    },
    reel: {
      src: "/images/work/eva/marketplace-monday/reel.mp4",
      poster: "",
      label: "Marketplace Monday Reel",
      ig: { ...IG_EVA, caption: "Six platforms. One big shift ...", music: "", counts: ["11", "", "", "", ""] },
      caption: "Reel: her platform için tek cümle",
    },
    carousel: {
      caption: "Carousel: 9 görselin tamamı için kaydır →",
      slides: Array.from({ length: 9 }, (_, i) => ({
        src: `/images/work/eva/marketplace-monday/slide-${i + 1}.jpg`,
        alt: `Marketplace Monday carousel slide ${i + 1}`,
      })),
    },
  },
  bigDealDays: {
    kicker: "03 · Kampanya · Carousel",
    title: "Prime Big Deal Days: öncesi ve sonrası",
    columns: [
      {
        label: "Neden hazırladık?",
        text: "Satıcıların Amazon'un ekim ayındaki indirim döneminden önce bir plana, sonrasında da bu planın işe yaradığını gösteren sonuçlara ihtiyacı vardı.",
      },
      {
        label: "Nasıl hazırladım?",
        text: "Dört carousel'in araştırmasını ve tasarımını kendim yaptım: indirim planı, iki günlük gerçek müşteri sonuçları ve sonrasında yapılması gerekenler.",
      },
    ],
    carousels: [
      {
        tag: "Öncesi",
        caption: "İndirim döneminden kârla çıkmak için 6 adımlık plan.",
        file: "c1",
        count: 8,
      },
      {
        tag: "1. gün",
        caption:
          "Üç müşteri mağazası: normal bir günün 3,3 katına varan satış.",
        file: "c2",
        count: 6,
      },
      {
        tag: "2. gün",
        caption: "İki gün: bir önceki haftanın 2 katına varan satış.",
        file: "c3",
        count: 6,
      },
      {
        tag: "Sonrası",
        caption: "Kampanya sonrası hafta için beş adım.",
        file: "c4",
        count: 7,
      },
    ].map((c) => ({
      tag: c.tag,
      caption: c.caption,
      slides: Array.from({ length: c.count }, (_, i) => ({
        src: `/images/work/eva/big-deal-days/${c.file}-${i + 1}.jpg`,
        alt: `Prime Big Deal Days ${c.tag.toLowerCase()} carousel slide ${i + 1}`,
      })),
    })),
  },
  accelerate: {
    kicker: "04 · Etkinlik · Reels ve post",
    title: "Amazon Accelerate, etkinlik alanından",
    columns: [
      {
        label: "Neden hazırladık?",
        text: "Eva, Amazon Accelerate 2026'da 112 numaralı standdaydı. İçeriklerin hem satıcıları standa çekmesi hem de etkinliğe gelemeyenlere orada olanları göstermesi gerekiyordu.",
      },
      {
        label: "Nasıl hazırladım?",
        text: "Etkinlikten önce bir tanıtım videosu, ardından son güne kadar her gün standdan bir post ya da Reel.",
      },
    ],
    items: [
      {
        tag: "Bilet çekilişi",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/giveaway.mp4",
        poster: "/images/work/eva/accelerate/giveaway.jpg",
        alt: "Amazon Accelerate ticket giveaway video",
        ig: { ...IG_EVA, caption: "We are heading to Amazon Accelerate 👀 ...", music: "", counts: ["10", "", "", "2", ""] },
        caption: "599$ değerindeki bilet çekilişi: bir takipçimizi Accelerate'e yanımızda götürdük. Fikir, çekim ve kurgu bana ait.",
      },
      {
        tag: "Öncesi",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/teaser.mp4",
        poster: "/images/work/eva/accelerate/teaser.jpg",
        alt: "Amazon Accelerate teaser Reel",
        ig: { ...IG_EVA, caption: "We’re heading to Amazon Accelerate, and ...", music: "", counts: ["4", "", "", "", ""] },
        caption: "Tanıtım videosu: standdaki bileklik atölyesi",
      },
      {
        tag: "1. gün",
        kind: "image" as const,
        src: "/images/work/eva/accelerate/day-1.jpg",
        poster: "",
        alt: "Amazon Accelerate Day 1 post: come visit Eva at Booth #112",
        caption: "1. gün postu: sizi 112 numaralı standa bekliyoruz",
      },
      {
        tag: "Standda",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/booth.mp4",
        poster: "/images/work/eva/accelerate/booth.jpg",
        alt: "Reel from Eva's booth at Amazon Accelerate",
        ig: { ...IG_EVA, caption: "Where are you ...", music: "", counts: ["12", "6", "", "", ""] },
        caption: "112 numaralı standda neler oluyor: herkes bileklik yapıyor",
      },
      {
        tag: "Son gün",
        kind: "video" as const,
        src: "/images/work/eva/accelerate/last-day.mp4",
        poster: "/images/work/eva/accelerate/last-day.jpg",
        alt: "Last day of Amazon Accelerate Reel",
        ig: { ...IG_EVA, caption: "Today is the last day of Amazon Accelerate ...", music: "", counts: ["11", "3", "", "", "1"] },
        caption: "Son gün, standdan bir teşekkür mesajı",
      },
    ],
  },
  fullService: {
    kicker: "05 · Hizmet tanıtımı · Carousel",
    title: "Amazon ve Shopify full service hizmetlerini anlatmak",
    columns: [
      {
        label: "Neden hazırladık?",
        text: "Uçtan uca bir hizmeti anlatmak zordur. Her carousel tek bir hizmeti, bir satıcının bir dakikada okuyabileceği birkaç görsele dönüştürüyor.",
      },
      {
        label: "Nasıl hazırladım?",
        text: "Her platform için bir carousel hazırladım: Amazon'u tek bir ekibin yönettiği bütünleşik bir sistem olarak, Shopify'ı ise SEO ve yapay zekâ aramaları için bir kontrol listesiyle anlattım.",
      },
    ],
    carousels: [
      {
        tag: "Amazon",
        caption:
          "Reklam, arama, kreatif, operasyon ve gelir geri kazanımı tek bir sistemde.",
        slides: Array.from({ length: 6 }, (_, i) => ({
          src: `/images/work/eva/full-service/amazon-${i + 1}.jpg`,
          alt: `Amazon full-service carousel slide ${i + 1}`,
        })),
      },
      {
        tag: "Shopify",
        caption:
          "Yapay zekâ aramalarına hazırlık, Shopify SEO temelleriyle başlar.",
        slides: Array.from({ length: 5 }, (_, i) => ({
          src: `/images/work/eva/full-service/shopify-${i + 1}.jpg`,
          alt: `Shopify SEO and AI search carousel slide ${i + 1}`,
        })),
      },
    ],
  },
};

/* ---------- Case study: customer relations (SunExpress) ---------- */

export const customerRelations = {
  kicker: "Sosyal Medya Müşteri İlişkileri · SunExpress",
  title: "Bir havayolu şirketinin sosyal medyadaki itibarını yönetmek.",
  intro:
    "Her şeyin başladığı yer. Ekibimle birlikte üç buçuk yıl boyunca SunExpress Havayolları'nın Instagram, X ve Facebook'taki sosyal medya hesaplarını yönettik. Buradaki pozisyonum sayesinde sosyal medyaya ilgim arttı ve 2024 yazında bir dijital pazarlama bootcamp'ine katıldım.",
  photo: {
    src: "/images/work/sunexpress/hq.jpg",
    alt: "Hale at SunExpress headquarters",
    caption: "her şeyin başladığı yer",
  },
  facts: [
    { label: "Pozisyon", value: "Sosyal Medya Müşteri İlişkileri Uzmanı" },
    { label: "Şirket", value: "Turkcell Global Bilgi (SunExpress projesi)" },
    { label: "Tarih", value: "Eki 2021 – Şub 2025" },
    { label: "Kanallar", value: "Instagram · X · Facebook" },
  ],
  didTitle: "SunExpress için neler yaptık?",
  did: [
    "Instagram, X ve Facebook'tan gelen müşteri mesajlarını yanıtlayıp sorunları çözdük. Bu bazen DM üzerinden bazen de Timeline'da gerçekleşti",
    "Markanın sosyal medya içeriklerini güncel ve trendlere uygun tuttuk",
    "Marka ve rakipler hakkındaki içerikleri takip edip SunExpress için içgörüye dönüştürdük",
    "Etkileşim, kitle demografisi ve duygu analizini içeren haftalık KPI raporları hazırladık",
    "CRM çözümleri, satış personaları ve sosyal satış üzerine B2B toplantılarında yer aldık",
  ],
  proudTitle: "Gurur duyduğumuz iki çalışma",
  trends: {
    kicker: "01 · Trend araştırması · Instagram",
    title: "Pazarlama ekibine ilham veren trendler",
    columns: [
      {
        label: "Neden önemliydi?",
        text: "Bir seyahat markasının her sezon yeni fikirlere ihtiyacı var ve insanların neler istediğini ilk duyan müşteri ekibi oluyor.",
      },
      {
        label: "Ne yaptık?",
        text: "Seyahat içeriklerinde öne çıkan trendleri araştırıp SunExpress'in sosyal medya akışı için fikir olarak pazarlama ekibine sunduk.",
      },
    ],
    reel: {
      src: "/images/work/sunexpress/reel.mp4",
      poster: "/images/work/sunexpress/reel-poster.jpg",
      label: "SunExpress summer destinations Reel",
      ig: { ...IG_SUN, caption: "☀️🌊 Vacation Mode: ON! 🌴✨ ...", music: "", counts: ["86", "5", "", "", "1"] },
      caption: "Reel: Türkiye kıyılarında yaz rotaları",
    },
    posts: [
      {
        src: "/images/work/sunexpress/moodboard-izmir.jpg",
        alt: "SunExpress Instagram post: Moodboard Izmir",
        caption: "Moodboard: İzmir",
      },
      {
        src: "/images/work/sunexpress/top-5.jpg",
        alt: "SunExpress Instagram post: Top 5 bucket list destinations",
        caption: "Mutlaka görülmesi gereken 5 rota",
      },
      {
        src: "/images/work/sunexpress/romantic-escapes.jpg",
        alt: "SunExpress Instagram post: Moodboard Romantic Escapes",
        caption: "Moodboard: Romantik kaçamaklar",
      },
    ],
  },
  earthquake: {
    kicker: "02 · Kriz yönetimi · 6 Şubat 2023",
    title: "Depremde yardıma köprü olmak",
    columns: [
      {
        label: "Neden önemliydi?",
        text: "Kahramanmaraş depreminin ardından sosyal medyadan yoğun talep geldi: insanlar biletlerini değiştirmek istiyordu, birçoğu da ücretsiz tahliye uçuşu talep ediyordu.",
      },
      {
        label: "Ne yaptık?",
        text: "Uçuş taleplerini en kısa sürede kurumsal iletişim birimine ileterek aksiyon alınmasını sağladık. Yurt dışından yardım etmek isteyen kişileri ve gönüllüleri de doğru yerlere yönlendirdik.",
      },
    ],
    posts: [
      {
        src: "/images/work/sunexpress/quake-1.jpg",
        alt: "SunExpress post sending condolences after the earthquake",
        caption: "İlk gün: depremden etkilenen herkese başsağlığı mesajı",
      },
      {
        src: "/images/work/sunexpress/quake-2.jpg",
        alt: "SunExpress post announcing free flights to and from the earthquake region",
        caption:
          "Ardından: 13 Şubat'a kadar bölgedeki altı şehre ücretsiz uçuş",
      },
      {
        src: "/images/work/sunexpress/quake-3.jpg",
        alt: "Aid boxes being loaded onto a SunExpress plane",
        caption: "Yardımlar SunExpress uçuşlarıyla bölgeye ulaşıyor",
      },
    ],
  },
  results: [
    { value: "+100%", label: "Müşteri sadakatinde yıllık artış" },
    { value: "+75%", label: "Müşteri memnuniyeti artışı" },
    { value: "+80%", label: "Yenilenen içeriklerde etkileşim artışı" },
  ],
  resultsNote:
    "Aylık ve yıllık olarak yorum sayısı ve duygu analizi, beğeniler ve olumluya dönen DM'ler üzerinden ölçüldü.",
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillsPage = {
  kicker: "size neler katabilirim",
  title: "Bir işin altı yönü.",
  intro:
    "Sosyal medya; strateji, itibar yönetimi, prodüksiyon, veri, trend takibi ve içerik üretimi demek. Her birinde neler yapabildiğimi ve bunları hangi çalışmalarda görebileceğinizi burada bulabilirsiniz.",
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiencePage = {
  kicker: "deneyim",
  title: "Sosyal medyada beş yıl, arada kısa bir yazılım molası.",
  intro:
    "Tüm pozisyonlarım ayrıntılı olarak burada. Önce sosyal medya ve içerik deneyimlerim, ardından dijital ürünlerin nasıl geliştirildiğini öğrendiğim yazılım dönemim.",
};

export const experience = [
  {
    role: "Pazarlama Uzmanı",
    company: "Eva Commerce",
    period: "Tem 2026 – Kas 2026",
    location: "Uzaktan",
    tag: "Marka içeriği",
    bullets: [
      "Connected Commerce podcast'ini sıfırdan kurup yönettim: konuklarla iletişim kurdum; senaryo, kurgu ve YouTube, Shorts, Spotify, Instagram ve LinkedIn'de yayın, hepsi benim görev tanımımdı",
      "Instagram stratejisini Reels, günlük paylaşım düzeni ve markaya özel öne çıkan hikâyelerle yeniden kurguladım",
      "LinkedIn şirket sayfasını büyüttüm, şirket bültenini yazdım ve CEO'nun görünürlüğünü artıracak bir strateji oluşturdum",
      "YouTube kanalını yeniden aktif hale getirdim; Marketplace Monday video serisini çektim, CapCut'ta kurguladım ve yayına hazırladım",
      "Ravlexo'nun sosyal medyadaki marka konumlandırmasını oluşturdum, Vueria için çalışanların çekeceği video senaryolarını yazdım",
      "Müşteri başarı hikâyeleri ve referans içeriklerini yönettim, e-ticaret ajanslarıyla iş birliği görüşmeleri yürüttüm",
      "Google Analytics verilerine dayanarak SEO odaklı blog yazıları yazdım, yorumlara hızlı dönüş yaparak toplulukla etkileşimi canlı tuttum",
      "Canva'da carousel ve blog görselleri tasarladım, yapay zekâ araçlarıyla görsel ve video ürettim",
      "LinkedIn, Instagram ve YouTube performansını aylık raporlarla takip ettim, YouTube raporlamasını API'ye taşıdım",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Invora",
    period: "Nis 2026 – Tem 2026",
    location: "Uzaktan",
    tag: "Yazılım",
    bullets: [
      "React, Redux Toolkit, Next.js ve TypeScript ile kurumsal bir SaaS ürünü geliştirdim",
      "Ürünün UX ve UI tasarımını kullanıcı odaklı ve erişilebilir olacak şekilde yaptım",
      "API endpoint'lerini arayüz ihtiyaçlarına göre inceledim, eksikleri backend ekibiyle Notion üzerinden takip ettim",
      "Ön yüzü ürünün genel yapısıyla birleştiren full-stack geliştirmelere katkı sağladım",
    ],
  },
  {
    role: "Full-Stack Web Developer Stajyeri",
    company: "JuniusTech",
    period: "Oca 2026 – Mar 2026",
    location: "Uzaktan",
    tag: "Yazılım",
    bullets: [
      "Günlük toplantılar, sprint planlamaları ve kod incelemeleriyle çalışan bir Agile ekipte yer aldım",
      "Bir online terapi platformu için React, TypeScript ve Tailwind ile arayüzler, NestJS ve MongoDB ile API modülleri geliştirdim",
    ],
  },
  {
    role: "Sosyal Medya Müşteri İlişkileri Uzmanı",
    company: "Turkcell Global Bilgi · SunExpress Havayolları",
    period: "Eki 2021 – Şub 2025",
    location: "İzmir, Türkiye",
    tag: "Müşteri ilişkileri",
    bullets: [
      "Instagram, X ve Facebook'taki müşteri mesajlarını yönettim ve yanıtladım",
      "Herkese açık kanallarda müşteri sorunlarını net ve sakin bir iletişimle çözdüm",
      "SunExpress'in sosyal medya içeriklerini güncel ve trendlere uygun tuttum",
      "B2B müşterilere stratejik içgörü sunmak için marka ve rakip trendlerini takip ettim",
      "Etkileşim, kitle demografisi ve duygu analizini içeren haftalık KPI raporları hazırladık",
      "CRM çözümleri, satış personaları ve sosyal satış üzerine B2B toplantılarında yer aldım",
    ],
  },
];

export const education = [
  {
    period: "Eyl 2025 – Nis 2026",
    degree: "Full-Stack Web Developer Bootcamp",
    school: "GoIT Global",
  },
  {
    period: "Haz – Ağu 2024",
    degree: "Dijital Pazarlama Bootcamp",
    school: "Digital Hub",
  },
  {
    period: "2014 – 2019",
    degree: "Sosyoloji (İngilizce), Lisans",
    school: "İzmir Ekonomi Üniversitesi · Tam burslu",
  },
];

export const certificates = [
  "Power of Storytelling · Neoskola",
  "Meta Business 101 · Digital Hub",
  "Dijital Pazarlama · Digital Hub",
  "McKinsey Forward Program",
  "Understanding JIRA · Udemy",
];

export const languages = ["Türkçe · Ana dil", "İngilizce · İleri seviye"];

/* ------------------------------------------------------------------ */
/* Dev projects (linked from the "Front-end geliştirici" work card)      */
/* ------------------------------------------------------------------ */

export const devPage = {
  kicker: "yazılım tarafı",
  title: "Yazılımcı dilinden de anlıyorum.",
  intro:
    "React, TypeScript ve Next.js ile geçen bir yıl bana dijital ürünlerin nasıl geliştirildiğini öğretti. Bu deneyim, bir pazarlamacı olarak ürün ve yazılım ekipleriyle çok daha kolay çalışmamı sağlıyor.",
};

export const projects = [
  {
    title: "Psychologists Services",
    role: "Bireysel proje",
    period: "May 2026",
    summary: "Terapist bulma ve randevu · Next.js · Firebase · Zustand",
    github: "https://github.com/halenurgurel/psychologists-services",
    live: "https://hales-psychologist-services.vercel.app/",
    image: "/screenshots/psy1.png",
  },
  {
    title: "Travel Trucks",
    role: "Bireysel proje",
    period: "Nis 2026",
    summary: "Karavan kiralama · React · Redux Toolkit · React Router",
    github: "https://github.com/halenurgurel/travel-trucks",
    live: "https://halenur-gurel-travel-trucks.vercel.app/",
    image: "/screenshots/travel-trucks1.png",
  },
  {
    title: "CinePink",
    role: "Bireysel proje",
    period: "2026",
    summary: "Film keşfetme · React · Firebase · TMDB API",
    github: "https://github.com/halenurgurel/cinepink",
    live: "https://cinepink.vercel.app/",
    image: "/screenshots/cinepink1.png",
  },
  {
    title: "Slim Mom",
    role: "Ekip lideri",
    period: "2026",
    summary: "Kalori takibi · React · Node.js · MongoDB",
    github: "https://github.com/halenurgurel/slim-moms",
    live: "https://goit-slim-moms.vercel.app/",
    image: "/screenshots/slim-mom1.png",
  },
  {
    title: "Money Guard",
    role: "8 kişilik ekibin lideri",
    period: "2026",
    summary: "Kişisel bütçe takibi · React · Redux · Chart.js",
    github: "https://github.com/halenurgurel/money-guard",
    live: "https://goit-react-money-guard.vercel.app/",
    image: "/screenshots/money-guard1.png",
  },
  {
    title: "Cinemania",
    role: "Scrum master",
    period: "2026",
    summary: "Film arama · Vanilla JS · Vite",
    github: "https://github.com/halenurgurel/cinemania",
    live: "https://january-javascript-project.github.io/cinemania/",
    image: "/screenshots/cinemania1.png",
  },
];
