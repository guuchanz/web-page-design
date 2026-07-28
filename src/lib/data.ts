import type { IconName } from "@/components/ui/Icon";
import type { Localized } from "./i18n";

/* ------------------------------------------------------------------ */
/*  Hero slides                                                        */
/* ------------------------------------------------------------------ */

export type Slide = {
  id: string;
  image: string;
  eyebrow: Localized;
  title: Localized;
  body: Localized;
  primary: { label: Localized; href: string };
  secondary: { label: Localized; href: string };
};

export const slides: Slide[] = [
  {
    id: "assembly",
    image: "/images/hero-1.svg",
    eyebrow: { th: "สมัชชาชุมชนแห่งชาติ 2568", en: "National Community Assembly 2025" },
    title: {
      th: "ร่วมสร้างชุมชนเข้มแข็ง เพื่อคุณภาพชีวิตที่ยั่งยืน",
      en: "Building stronger communities for a sustainable quality of life",
    },
    body: {
      th: "เครือข่ายชุมชนกว่า 7,400 แห่งทั่วประเทศ ทำงานร่วมกับภาครัฐและเอกชน เพื่อยกระดับเศรษฐกิจฐานรากอย่างเป็นรูปธรรม",
      en: "More than 7,400 communities nationwide, working with government and private partners to lift the grassroots economy.",
    },
    primary: { label: { th: "รู้จักองค์กร", en: "About the organization" }, href: "/about" },
    secondary: { label: { th: "ดูโครงการทั้งหมด", en: "Browse projects" }, href: "/projects" },
  },
  {
    id: "grant",
    image: "/images/hero-2.svg",
    eyebrow: { th: "เปิดรับข้อเสนอโครงการ", en: "Grants now open" },
    title: {
      th: "ทุนพัฒนาชุมชน รอบที่ 2 ประจำปี 2568",
      en: "Community Development Grant — Round 2 / 2025",
    },
    body: {
      th: "สนับสนุนสูงสุด 500,000 บาทต่อโครงการ สำหรับกลุ่มวิสาหกิจชุมชนและองค์กรสาธารณประโยชน์ ยื่นได้ถึง 30 กันยายน 2568",
      en: "Up to ฿500,000 per project for community enterprises and non-profits. Applications close 30 September 2025.",
    },
    primary: { label: { th: "ยื่นคำขอออนไลน์", en: "Apply online" }, href: "/services/funding" },
    secondary: { label: { th: "ดาวน์โหลดคู่มือ", en: "Download the guide" }, href: "/downloads/handbook" },
  },
  {
    id: "carbon",
    image: "/images/hero-3.svg",
    eyebrow: { th: "โครงการเรือธง", en: "Flagship programme" },
    title: {
      th: "ชุมชนคาร์บอนต่ำ 100 แห่ง ภายในปี 2570",
      en: "100 low-carbon communities by 2027",
    },
    body: {
      th: "ลดการปล่อยก๊าซเรือนกระจกในระดับครัวเรือน พร้อมเปิดโอกาสให้ชุมชนสร้างรายได้จากคาร์บอนเครดิต",
      en: "Cutting household emissions while opening a new income stream for communities through carbon credits.",
    },
    primary: { label: { th: "ดูรายละเอียดโครงการ", en: "Explore the programme" }, href: "/projects/low-carbon" },
    secondary: { label: { th: "ติดต่อทีมงาน", en: "Talk to our team" }, href: "/contact" },
  },
];

/* ------------------------------------------------------------------ */
/*  About + statistics                                                 */
/* ------------------------------------------------------------------ */

export type Stat = {
  value: number;
  /** Rendered after the animated number, e.g. "+" or " แห่ง". */
  suffix?: Localized;
  label: Localized;
};

export const stats: Stat[] = [
  { value: 7412, suffix: { th: "+", en: "+" }, label: { th: "ชุมชนในเครือข่าย", en: "Communities in network" } },
  { value: 32, label: { th: "ปีของการดำเนินงาน", en: "Years of operation" } },
  { value: 1860, suffix: { th: "+", en: "+" }, label: { th: "โครงการที่สนับสนุน", en: "Projects funded" } },
  { value: 96, suffix: { th: "%", en: "%" }, label: { th: "ความพึงพอใจผู้รับบริการ", en: "Service satisfaction" } },
];

export const aboutHighlights: { icon: IconName; text: Localized }[] = [
  { icon: "check", text: { th: "ทำงานครอบคลุมทั้ง 77 จังหวัด", en: "Active in all 77 provinces" } },
  { icon: "check", text: { th: "รับรองมาตรฐาน ISO 9001:2015", en: "Certified to ISO 9001:2015" } },
  { icon: "check", text: { th: "เปิดเผยงบประมาณและผลงานทุกไตรมาส", en: "Budget and results published quarterly" } },
];

export const aboutBody: Localized = {
  th: "องค์การพัฒนาชุมชนแห่งประเทศไทย ก่อตั้งขึ้นเมื่อปี พ.ศ. 2536 เพื่อเป็นกลไกกลางในการเชื่อมประสานระหว่างชุมชน หน่วยงานภาครัฐ และภาคเอกชน เรามุ่งเสริมสร้างศักยภาพของผู้นำชุมชน สนับสนุนเงินทุนและองค์ความรู้ ตลอดจนผลักดันนโยบายที่ตอบโจทย์ชีวิตจริงของประชาชนในทุกภูมิภาค",
  en: "Founded in 1993, the Community Development Organization of Thailand acts as the connective tissue between communities, government agencies and the private sector. We build the capacity of local leaders, provide funding and know-how, and push for policy that reflects how people actually live — in every region of the country.",
};

/* ------------------------------------------------------------------ */
/*  Services                                                           */
/* ------------------------------------------------------------------ */

export type Service = {
  icon: IconName;
  title: Localized;
  body: Localized;
  href: string;
};

export const services: Service[] = [
  {
    icon: "briefcase",
    title: { th: "กองทุนพัฒนาชุมชน", en: "Community Development Fund" },
    body: {
      th: "เงินทุนสนับสนุนโครงการของกลุ่มและวิสาหกิจชุมชน พร้อมพี่เลี้ยงติดตามผลตลอดโครงการ",
      en: "Grant funding for community groups and enterprises, with a mentor attached for the life of the project.",
    },
    href: "/services/fund",
  },
  {
    icon: "graduation",
    title: { th: "อบรมและพัฒนาศักยภาพ", en: "Training & Capacity Building" },
    body: {
      th: "หลักสูตรผู้นำชุมชน การบริหารจัดการ และการตลาดดิจิทัล ทั้งแบบออนไลน์และในพื้นที่",
      en: "Courses in community leadership, management and digital marketing — online and on site.",
    },
    href: "/services/training",
  },
  {
    icon: "leaf",
    title: { th: "ชุมชนกับสิ่งแวดล้อม", en: "Community & Environment" },
    body: {
      th: "สนับสนุนการจัดการทรัพยากร ป่าชุมชน พลังงานสะอาด และการลดคาร์บอนในระดับครัวเรือน",
      en: "Support for resource management, community forests, clean energy and household carbon reduction.",
    },
    href: "/projects/low-carbon",
  },
  {
    icon: "users",
    title: { th: "เครือข่ายอาสาสมัคร", en: "Volunteer Network" },
    body: {
      th: "เชื่อมโยงอาสาสมัครกว่า 24,000 คน เข้ากับงานพัฒนาในพื้นที่ที่ตรงกับความถนัด",
      en: "Matching over 24,000 volunteers with development work that fits their skills.",
    },
    href: "/services/volunteer",
  },
  {
    icon: "document",
    title: { th: "ศูนย์ข้อมูลและเอกสาร", en: "Data & Documents" },
    body: {
      th: "แบบฟอร์ม คู่มือประชาชน ระเบียบที่เกี่ยวข้อง และชุดข้อมูลเปิดที่นำไปใช้ต่อได้",
      en: "Forms, citizen handbooks, regulations and open datasets you are free to reuse.",
    },
    href: "/downloads/forms",
  },
  {
    icon: "heart",
    title: { th: "สวัสดิการและคุณภาพชีวิต", en: "Welfare & Wellbeing" },
    body: {
      th: "โครงการดูแลผู้สูงอายุ เยาวชน และกลุ่มเปราะบาง ร่วมกับหน่วยงานสาธารณสุขในพื้นที่",
      en: "Programmes for older adults, youth and vulnerable groups, run with local health authorities.",
    },
    href: "/projects/elderly",
  },
];

/* ------------------------------------------------------------------ */
/*  News + notices                                                     */
/* ------------------------------------------------------------------ */

export type NewsItem = {
  id: string;
  image: string;
  category: Localized;
  date: string;
  title: Localized;
  excerpt: Localized;
  href: string;
  featured?: boolean;
};

export const news: NewsItem[] = [
  {
    id: "assembly-12",
    image: "/images/news-1.svg",
    category: { th: "ข่าวประชาสัมพันธ์", en: "Press release" },
    date: "2025-08-14",
    featured: true,
    title: {
      th: "เปิดลงทะเบียนสมัชชาชุมชนแห่งชาติ ครั้งที่ 12",
      en: "Registration opens for the 12th National Community Assembly",
    },
    excerpt: {
      th: "งานประชุมประจำปีที่รวมผู้นำชุมชน นักวิชาการ และภาคีเครือข่ายกว่า 3,000 คน จัดขึ้นระหว่างวันที่ 18 – 19 ตุลาคม 2568 ณ ศูนย์ประชุมแห่งชาติสิริกิติ์",
      en: "The annual gathering brings together more than 3,000 community leaders, researchers and partners on 18 – 19 October 2025 at the Queen Sirikit National Convention Center.",
    },
    href: "/news/assembly-12",
  },
  {
    id: "carbon-milestone",
    image: "/images/news-2.svg",
    category: { th: "สิ่งแวดล้อม", en: "Environment" },
    date: "2025-08-02",
    title: {
      th: "ชุมชนคาร์บอนต่ำครบ 60 แห่ง เร็วกว่าแผน 1 ปี",
      en: "Low-carbon community count reaches 60 — a year ahead of plan",
    },
    excerpt: {
      th: "ผลประเมินรอบครึ่งปีชี้ว่าการปล่อยก๊าซเรือนกระจกในพื้นที่นำร่องลดลงเฉลี่ย 18% ต่อครัวเรือน",
      en: "Mid-year assessment shows pilot areas cutting household emissions by an average of 18%.",
    },
    href: "/news/carbon-milestone",
  },
  {
    id: "market-platform",
    image: "/images/news-3.svg",
    category: { th: "เศรษฐกิจชุมชน", en: "Local economy" },
    date: "2025-07-25",
    title: {
      th: "ตลาดชุมชนออนไลน์ ยอดขายทะลุ 120 ล้านบาท",
      en: "Online community market passes ฿120 million in sales",
    },
    excerpt: {
      th: "แพลตฟอร์มที่เปิดให้กลุ่มวิสาหกิจขายตรงถึงผู้บริโภค มีร้านค้าเข้าร่วมแล้วกว่า 2,100 ร้าน",
      en: "The direct-to-consumer platform for community enterprises now hosts over 2,100 sellers.",
    },
    href: "/news/market-platform",
  },
  {
    id: "elderly-schools",
    image: "/images/news-4.svg",
    category: { th: "สังคม", en: "Society" },
    date: "2025-07-11",
    title: {
      th: "โรงเรียนผู้สูงอายุขยายครบ 45 จังหวัด",
      en: "Schools for older adults now open in 45 provinces",
    },
    excerpt: {
      th: "หลักสูตรสุขภาพ การเงิน และทักษะดิจิทัล สำหรับผู้สูงอายุกว่า 12,000 คนทั่วประเทศ",
      en: "Health, finance and digital-skills curricula now reach more than 12,000 older adults.",
    },
    href: "/news/elderly-schools",
  },
  {
    id: "open-data",
    image: "/images/news-1.svg",
    category: { th: "ข้อมูลเปิด", en: "Open data" },
    date: "2025-06-28",
    title: {
      th: "เปิดชุดข้อมูลกองทุนชุมชนให้ใช้งานฟรี",
      en: "Community fund datasets released for free reuse",
    },
    excerpt: {
      th: "ข้อมูลการจัดสรรงบประมาณรายจังหวัดย้อนหลัง 5 ปี ในรูปแบบ CSV และ API",
      en: "Five years of provincial budget allocations, published as CSV and an open API.",
    },
    href: "/news/open-data",
  },
];

export type Notice = {
  id: string;
  kind: "procurement" | "career" | "result" | "general";
  date: string;
  title: Localized;
  href: string;
  isNew?: boolean;
};

export const notices: Notice[] = [
  {
    id: "n1",
    kind: "procurement",
    date: "2025-08-18",
    isNew: true,
    title: {
      th: "ประกวดราคาจ้างพัฒนาระบบสารสนเทศกองทุนชุมชน ด้วยวิธี e-bidding",
      en: "E-bidding: development of the community fund information system",
    },
    href: "/notices/procurement/n1",
  },
  {
    id: "n2",
    kind: "career",
    date: "2025-08-15",
    isNew: true,
    title: {
      th: "รับสมัครนักวิเคราะห์นโยบายและแผน จำนวน 3 อัตรา",
      en: "Hiring: 3 policy and planning analysts",
    },
    href: "/notices/careers/n2",
  },
  {
    id: "n3",
    kind: "result",
    date: "2025-08-08",
    title: {
      th: "ประกาศผลการพิจารณาทุนพัฒนาชุมชน รอบที่ 1/2568",
      en: "Results: Community Development Grant, Round 1/2025",
    },
    href: "/notices/results/n3",
  },
  {
    id: "n4",
    kind: "general",
    date: "2025-07-30",
    title: {
      th: "แจ้งปิดปรับปรุงระบบยื่นคำขอออนไลน์ วันที่ 3 – 4 สิงหาคม 2568",
      en: "Online application system maintenance, 3 – 4 August 2025",
    },
    href: "/notices/general/n4",
  },
  {
    id: "n5",
    kind: "procurement",
    date: "2025-07-22",
    title: {
      th: "เผยแพร่แผนการจัดซื้อจัดจ้างประจำปีงบประมาณ 2569",
      en: "Publication of the FY2026 procurement plan",
    },
    href: "/notices/procurement/n5",
  },
];

export const noticeKindLabels: Record<Notice["kind"], Localized> = {
  procurement: { th: "จัดซื้อจัดจ้าง", en: "Procurement" },
  career: { th: "รับสมัครงาน", en: "Careers" },
  result: { th: "ผลการพิจารณา", en: "Results" },
  general: { th: "ประกาศทั่วไป", en: "General" },
};

/* ------------------------------------------------------------------ */
/*  Gallery + partners                                                 */
/* ------------------------------------------------------------------ */

export type GalleryItem = {
  id: string;
  image: string;
  caption: Localized;
  /** Controls the masonry footprint on large screens. */
  span?: "wide" | "tall";
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    image: "/images/gallery-1.svg",
    span: "wide",
    caption: { th: "เวทีประชาคมจังหวัดน่าน", en: "Community forum, Nan province" },
  },
  { id: "g2", image: "/images/gallery-2.svg", caption: { th: "อบรมผู้นำชุมชนรุ่นที่ 24", en: "Community leader training, cohort 24" } },
  { id: "g3", image: "/images/gallery-3.svg", caption: { th: "ตลาดนัดวิสาหกิจชุมชน", en: "Community enterprise market" } },
  {
    id: "g4",
    image: "/images/gallery-4.svg",
    span: "tall",
    caption: { th: "ปลูกป่าชุมชน อำเภอแม่แจ่ม", en: "Community reforestation, Mae Chaem" },
  },
  { id: "g5", image: "/images/gallery-5.svg", caption: { th: "ศูนย์เรียนรู้เกษตรอินทรีย์", en: "Organic farming learning center" } },
  { id: "g6", image: "/images/gallery-6.svg", caption: { th: "โรงเรียนผู้สูงอายุ จังหวัดสุรินทร์", en: "School for older adults, Surin" } },
  {
    id: "g7",
    image: "/images/gallery-7.svg",
    span: "wide",
    caption: { th: "ส่งมอบระบบน้ำสะอาดชุมชน", en: "Handover of a clean-water system" },
  },
  { id: "g8", image: "/images/gallery-8.svg", caption: { th: "ค่ายอาสาพัฒนาเยาวชน", en: "Youth volunteer camp" } },
  { id: "g9", image: "/images/gallery-9.svg", caption: { th: "ประชุมเครือข่ายภาคใต้", en: "Southern network meeting" } },
];

export type Partner = { name: string; logo: string };

export const partners: Partner[] = [
  { name: "Ministry of Interior", logo: "/images/partner-1.svg" },
  { name: "Thai Health Foundation", logo: "/images/partner-2.svg" },
  { name: "National Research Council", logo: "/images/partner-3.svg" },
  { name: "Bank for Agriculture", logo: "/images/partner-4.svg" },
  { name: "UNDP Thailand", logo: "/images/partner-5.svg" },
  { name: "Chulalongkorn University", logo: "/images/partner-6.svg" },
  { name: "Provincial Administration", logo: "/images/partner-7.svg" },
  { name: "Green Energy Council", logo: "/images/partner-8.svg" },
];
