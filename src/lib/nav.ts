import type { IconName } from "@/components/ui/Icon";
import type { Localized } from "./i18n";

export type NavLink = {
  label: Localized;
  href: string;
  description?: Localized;
};

export type NavColumn = {
  title: Localized;
  icon: IconName;
  links: NavLink[];
};

/** A full-width panel that opens under the menu bar. */
export type MegaMenu = {
  columns: NavColumn[];
  /** Promoted card pinned to the right edge of the panel. */
  feature: {
    eyebrow: Localized;
    title: Localized;
    description: Localized;
    href: string;
    cta: Localized;
    image: string;
  };
};

export type NavItem = {
  label: Localized;
  href: string;
  mega?: MegaMenu;
};

export const navigation: NavItem[] = [
  {
    label: { th: "หน้าแรก", en: "Home" },
    href: "/",
  },
  {
    label: { th: "เกี่ยวกับเรา", en: "About" },
    href: "/about",
    mega: {
      columns: [
        {
          title: { th: "รู้จักองค์กร", en: "Our Organization" },
          icon: "building",
          links: [
            {
              label: { th: "ประวัติความเป็นมา", en: "History" },
              href: "/about/history",
              description: { th: "เส้นทางกว่า 32 ปีของการทำงานเพื่อชุมชน", en: "32 years of work alongside communities" },
            },
            {
              label: { th: "วิสัยทัศน์และพันธกิจ", en: "Vision & Mission" },
              href: "/about/vision",
              description: { th: "ทิศทางและเป้าหมายขององค์กร", en: "Where we are headed and why" },
            },
            {
              label: { th: "ยุทธศาสตร์องค์กร", en: "Strategic Plan" },
              href: "/about/strategy",
              description: { th: "แผนยุทธศาสตร์ พ.ศ. 2566 – 2570", en: "Strategic plan 2023 – 2027" },
            },
          ],
        },
        {
          title: { th: "โครงสร้างและบุคลากร", en: "Structure & People" },
          icon: "users",
          links: [
            { label: { th: "โครงสร้างองค์กร", en: "Organization Chart" }, href: "/about/structure" },
            { label: { th: "คณะกรรมการบริหาร", en: "Board of Directors" }, href: "/about/board" },
            { label: { th: "ทำเนียบผู้บริหาร", en: "Executive Team" }, href: "/about/executives" },
            { label: { th: "หน่วยงานในสังกัด", en: "Regional Offices" }, href: "/about/offices" },
          ],
        },
        {
          title: { th: "ความโปร่งใส", en: "Transparency" },
          icon: "shield",
          links: [
            { label: { th: "รายงานประจำปี", en: "Annual Reports" }, href: "/about/annual-report" },
            { label: { th: "งบประมาณและการเงิน", en: "Budget & Finance" }, href: "/about/budget" },
            { label: { th: "นโยบายคุ้มครองข้อมูล", en: "Privacy Policy" }, href: "/privacy" },
            { label: { th: "ศูนย์ข้อมูลข่าวสาร", en: "Information Center" }, href: "/about/information" },
          ],
        },
      ],
      feature: {
        eyebrow: { th: "เอกสารเผยแพร่", en: "Publication" },
        title: { th: "รายงานประจำปี 2567", en: "Annual Report 2024" },
        description: {
          th: "สรุปผลการดำเนินงาน งบการเงิน และทิศทางองค์กรในปีถัดไป",
          en: "Results, financial statements and the year ahead — in one document.",
        },
        href: "/about/annual-report",
        cta: { th: "ดาวน์โหลด PDF", en: "Download PDF" },
        image: "/images/feature-report.svg",
      },
    },
  },
  {
    label: { th: "บริการประชาชน", en: "Services" },
    href: "/services",
    mega: {
      columns: [
        {
          title: { th: "บริการออนไลน์", en: "Online Services" },
          icon: "globe",
          links: [
            {
              label: { th: "ยื่นคำขอรับการสนับสนุน", en: "Apply for Funding" },
              href: "/services/funding",
              description: { th: "สำหรับกลุ่มและวิสาหกิจชุมชน", en: "For community groups and enterprises" },
            },
            {
              label: { th: "ลงทะเบียนอบรม", en: "Training Registration" },
              href: "/services/training",
              description: { th: "หลักสูตรพัฒนาศักยภาพตลอดปี", en: "Capacity-building courses, year round" },
            },
            {
              label: { th: "ตรวจสอบสถานะคำขอ", en: "Track Your Request" },
              href: "/services/track",
            },
          ],
        },
        {
          title: { th: "การสนับสนุนชุมชน", en: "Community Support" },
          icon: "heart",
          links: [
            { label: { th: "กองทุนพัฒนาชุมชน", en: "Community Development Fund" }, href: "/services/fund" },
            { label: { th: "ที่ปรึกษาวิสาหกิจชุมชน", en: "Enterprise Advisory" }, href: "/services/advisory" },
            { label: { th: "เครือข่ายอาสาสมัคร", en: "Volunteer Network" }, href: "/services/volunteer" },
            { label: { th: "ศูนย์เรียนรู้ชุมชน", en: "Learning Centers" }, href: "/services/learning" },
          ],
        },
        {
          title: { th: "ข้อมูลและเอกสาร", en: "Documents & Data" },
          icon: "document",
          links: [
            { label: { th: "แบบฟอร์มทั้งหมด", en: "All Forms" }, href: "/downloads/forms" },
            { label: { th: "คู่มือประชาชน", en: "Citizen Handbook" }, href: "/downloads/handbook" },
            { label: { th: "กฎหมายและระเบียบ", en: "Laws & Regulations" }, href: "/downloads/regulations" },
            { label: { th: "สถิติและชุดข้อมูลเปิด", en: "Open Data" }, href: "/downloads/open-data" },
          ],
        },
      ],
      feature: {
        eyebrow: { th: "เปิดรับสมัคร", en: "Now Open" },
        title: { th: "ทุนพัฒนาชุมชน รอบที่ 2/2568", en: "Community Grant — Round 2/2025" },
        description: {
          th: "เปิดรับข้อเสนอโครงการถึง 30 กันยายน 2568 วงเงินสูงสุด 500,000 บาทต่อโครงการ",
          en: "Proposals accepted until 30 Sep 2025. Up to ฿500,000 per project.",
        },
        href: "/services/funding",
        cta: { th: "ยื่นคำขอออนไลน์", en: "Apply online" },
        image: "/images/feature-grant.svg",
      },
    },
  },
  {
    label: { th: "ข่าวสารและกิจกรรม", en: "News & Events" },
    href: "/news",
    mega: {
      columns: [
        {
          title: { th: "ข่าวสาร", en: "Newsroom" },
          icon: "megaphone",
          links: [
            { label: { th: "ข่าวประชาสัมพันธ์", en: "Press Releases" }, href: "/news/press" },
            { label: { th: "ข่าวจากภูมิภาค", en: "Regional News" }, href: "/news/regional" },
            { label: { th: "บทความและงานวิจัย", en: "Articles & Research" }, href: "/news/articles" },
            { label: { th: "ภาพข่าวกิจกรรม", en: "Photo Stories" }, href: "/news/photos" },
          ],
        },
        {
          title: { th: "ประกาศราชการ", en: "Official Notices" },
          icon: "document",
          links: [
            { label: { th: "ประกาศจัดซื้อจัดจ้าง", en: "Procurement" }, href: "/notices/procurement" },
            { label: { th: "ประกาศรับสมัครงาน", en: "Careers" }, href: "/notices/careers" },
            { label: { th: "ผลการพิจารณาโครงการ", en: "Grant Results" }, href: "/notices/results" },
            { label: { th: "ประกาศทั่วไป", en: "General Announcements" }, href: "/notices/general" },
          ],
        },
        {
          title: { th: "กิจกรรม", en: "Events" },
          icon: "calendar",
          links: [
            { label: { th: "ปฏิทินกิจกรรม", en: "Event Calendar" }, href: "/events" },
            { label: { th: "การอบรมและสัมมนา", en: "Training & Seminars" }, href: "/events/training" },
            { label: { th: "งานประชุมประจำปี", en: "Annual Forum" }, href: "/events/forum" },
            { label: { th: "นิทรรศการสัญจร", en: "Travelling Exhibition" }, href: "/events/exhibition" },
          ],
        },
      ],
      feature: {
        eyebrow: { th: "กิจกรรมเด่น", en: "Featured Event" },
        title: { th: "สมัชชาชุมชนแห่งชาติ ครั้งที่ 12", en: "12th National Community Assembly" },
        description: {
          th: "18 – 19 ตุลาคม 2568 ณ ศูนย์ประชุมแห่งชาติสิริกิติ์ กรุงเทพมหานคร",
          en: "18 – 19 Oct 2025 · Queen Sirikit National Convention Center, Bangkok",
        },
        href: "/events/forum",
        cta: { th: "ลงทะเบียนเข้าร่วม", en: "Register now" },
        image: "/images/feature-forum.svg",
      },
    },
  },
  {
    label: { th: "โครงการ", en: "Projects" },
    href: "/projects",
    mega: {
      columns: [
        {
          title: { th: "ด้านเศรษฐกิจชุมชน", en: "Community Economy" },
          icon: "briefcase",
          links: [
            { label: { th: "หนึ่งตำบล หนึ่งผลิตภัณฑ์", en: "One Tambon One Product" }, href: "/projects/otop" },
            { label: { th: "ตลาดชุมชนออนไลน์", en: "Online Community Market" }, href: "/projects/market" },
            { label: { th: "การท่องเที่ยวโดยชุมชน", en: "Community-Based Tourism" }, href: "/projects/tourism" },
          ],
        },
        {
          title: { th: "ด้านสิ่งแวดล้อม", en: "Environment" },
          icon: "leaf",
          links: [
            { label: { th: "ชุมชนคาร์บอนต่ำ", en: "Low-Carbon Communities" }, href: "/projects/low-carbon" },
            { label: { th: "ป่าชุมชนยั่งยืน", en: "Sustainable Community Forests" }, href: "/projects/forest" },
            { label: { th: "จัดการขยะต้นทาง", en: "Waste at Source" }, href: "/projects/waste" },
          ],
        },
        {
          title: { th: "ด้านสังคมและการศึกษา", en: "Society & Education" },
          icon: "graduation",
          links: [
            { label: { th: "โรงเรียนผู้สูงอายุ", en: "Schools for Older Adults" }, href: "/projects/elderly" },
            { label: { th: "ทุนการศึกษาเยาวชน", en: "Youth Scholarships" }, href: "/projects/scholarship" },
            { label: { th: "ชุมชนปลอดภัย", en: "Safe Communities" }, href: "/projects/safety" },
          ],
        },
      ],
      feature: {
        eyebrow: { th: "โครงการเรือธง", en: "Flagship" },
        title: { th: "ชุมชนคาร์บอนต่ำ 100 แห่ง", en: "100 Low-Carbon Communities" },
        description: {
          th: "ลดการปล่อยก๊าซเรือนกระจกในระดับครัวเรือน พร้อมสร้างรายได้จากคาร์บอนเครดิต",
          en: "Household-level emission cuts, paired with carbon-credit income.",
        },
        href: "/projects/low-carbon",
        cta: { th: "ดูรายละเอียด", en: "Explore project" },
        image: "/images/feature-carbon.svg",
      },
    },
  },
  {
    label: { th: "ติดต่อเรา", en: "Contact" },
    href: "/contact",
  },
];
