import type { Localized } from "./i18n";

/**
 * UI chrome copy. Content copy (news, services, slides…) lives in `data.ts`.
 */
export const ui = {
  skipToContent: { th: "ข้ามไปยังเนื้อหาหลัก", en: "Skip to main content" },

  openMenu: { th: "เปิดเมนู", en: "Open menu" },
  closeMenu: { th: "ปิดเมนู", en: "Close menu" },
  mainNav: { th: "เมนูหลัก", en: "Main navigation" },
  expandSubmenu: { th: "ขยายเมนูย่อย", en: "Expand submenu" },
  search: { th: "ค้นหา", en: "Search" },
  searchPlaceholder: { th: "ค้นหาข่าว โครงการ หรือเอกสาร…", en: "Search news, projects or documents…" },
  changeLanguage: { th: "เปลี่ยนภาษา", en: "Change language" },
  followUs: { th: "ติดตามเรา", en: "Follow us" },

  heroPrev: { th: "สไลด์ก่อนหน้า", en: "Previous slide" },
  heroNext: { th: "สไลด์ถัดไป", en: "Next slide" },
  heroGoTo: { th: "ไปยังสไลด์ที่", en: "Go to slide" },
  heroPause: { th: "หยุดเล่นสไลด์อัตโนมัติ", en: "Pause autoplay" },
  heroPlay: { th: "เล่นสไลด์อัตโนมัติ", en: "Resume autoplay" },
  heroRegion: { th: "สไลด์ประชาสัมพันธ์", en: "Featured highlights" },

  aboutEyebrow: { th: "เกี่ยวกับองค์กร", en: "About us" },
  servicesEyebrow: { th: "บริการของเรา", en: "What we do" },
  newsEyebrow: { th: "ข่าวสาร", en: "Newsroom" },
  galleryEyebrow: { th: "ภาพกิจกรรม", en: "Gallery" },
  partnersEyebrow: { th: "เครือข่ายความร่วมมือ", en: "Our partners" },

  newsHeading: { th: "ข่าวประชาสัมพันธ์ล่าสุด", en: "Latest news" },
  announcementsHeading: { th: "ประกาศจากหน่วยงาน", en: "Official notices" },
  galleryHeading: { th: "ภาพบรรยากาศกิจกรรม", en: "Moments from the field" },
  partnersHeading: { th: "องค์กรที่ทำงานร่วมกับเรา", en: "Organizations we work with" },

  readMore: { th: "อ่านต่อ", en: "Read more" },
  viewAll: { th: "ดูทั้งหมด", en: "View all" },
  viewAllNews: { th: "ดูข่าวทั้งหมด", en: "All news" },
  viewAllNotices: { th: "ดูประกาศทั้งหมด", en: "All notices" },
  viewGallery: { th: "ดูอัลบั้มทั้งหมด", en: "Open full gallery" },
  learnMore: { th: "รายละเอียดเพิ่มเติม", en: "Learn more" },
  newLabel: { th: "ใหม่", en: "New" },

  quickLinks: { th: "ลิงก์ที่ใช้บ่อย", en: "Quick links" },
  contactUs: { th: "ติดต่อหน่วยงาน", en: "Contact us" },
  newsletterHeading: { th: "รับข่าวสารทางอีเมล", en: "Newsletter" },
  newsletterBody: {
    th: "สรุปข่าวสาร ทุน และกิจกรรม ส่งถึงคุณเดือนละครั้ง",
    en: "News, grants and events — one email a month.",
  },
  emailPlaceholder: { th: "อีเมลของคุณ", en: "Your email address" },
  subscribe: { th: "สมัครรับข่าว", en: "Subscribe" },
  subscribed: { th: "ขอบคุณ! ระบบได้บันทึกอีเมลของคุณแล้ว", en: "Thank you — you're on the list." },

  address: { th: "ที่อยู่", en: "Address" },
  phone: { th: "โทรศัพท์", en: "Phone" },
  fax: { th: "โทรสาร", en: "Fax" },
  email: { th: "อีเมล", en: "Email" },
  officeHours: { th: "เวลาทำการ", en: "Office hours" },

  privacy: { th: "นโยบายความเป็นส่วนตัว", en: "Privacy policy" },
  terms: { th: "เงื่อนไขการใช้งาน", en: "Terms of use" },
  sitemap: { th: "แผนผังเว็บไซต์", en: "Sitemap" },
  accessibility: { th: "การเข้าถึงเว็บไซต์", en: "Accessibility" },
  copyright: {
    th: "สงวนลิขสิทธิ์ตามกฎหมาย",
    en: "All rights reserved.",
  },
  backToTop: { th: "กลับขึ้นด้านบน", en: "Back to top" },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof ui;
