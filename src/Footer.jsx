function t(lang, ku, ar, en) {
  return lang === "ku" ? ku : lang === "ar" ? ar : en;
}

const INSTITUTION = [
  {
    href: "https://gov.krd/mohe/",
    ku: "وەزارەتی خوێندنی باڵا و توێژینەوەی زانستی",
    ar: "وزارة التعليم العالي والبحث العلمي",
    en: "Ministry of Higher Education",
  },
  {
    href: "https://uor.edu.krd/en/",
    ku: "زانکۆی ڕاپەڕین",
    ar: "جامعة رابرين",
    en: "University of Raparin",
  },
  {
    href: "https://sci.uor.edu.krd/en/",
    ku: "کۆلێژی زانست",
    ar: "كلية العلوم",
    en: "College of Science",
  },
  {
    href: "https://sci.uor.edu.krd/en/departments/biology/",
    ku: "بەشی بایۆلۆجی",
    ar: "قسم علوم الحياة",
    en: "Biology Department",
  },
];

const APP_LINKS = [
  { href: "/", ku: "سەرەکی", ar: "الرئيسية", en: "Home" },
  { href: "/#path", ku: "نەخشەی فێرکاری", ar: "مسار التعلم", en: "Learning path" },
  { href: "/ledger", ku: "تۆماری فەونای کوردستان", ar: "سجل فونة كردستان", en: "Kurdistan faunal ledger" },
  { href: "/#chapters", ku: "بەشەکان", ar: "الفصول", en: "Chapters" },
  { href: "/ch14", ku: "کلیلی ناسینەوە", ar: "مفتاح التعريف", en: "Identification key" },
  { href: "/ch4", ku: "کویز و بڕوانامە", ar: "الاختبار والشهادة", en: "Quiz & certificate" },
];

const RESOURCES = [
  {
    href: "https://scence-bio.github.io/Biology/",
    ku: "ڕێبەری زیندەیی",
    ar: "الدليل الحيوي",
    en: "BioGuide",
  },
  {
    href: "https://scence-bio.github.io/library/",
    ku: "کتێبخانەی ئەلیکترۆنیی کۆلێژی زانست",
    ar: "المكتبة الإلكترونية لكلية العلوم",
    en: "College of Science e-Library",
  },
];

export function AppFooter({ lang }) {
  const dir = lang === "en" ? "ltr" : "rtl";
  const arrow = lang === "en" ? "→" : "←";

  return (
    <footer className="ento-footer" role="contentinfo">
      <div className="ento-footer-inner" dir={dir}>
        <div className="ento-footer-col ento-footer-brand-col">
          <div className="ento-footer-col-title">{t(lang, "پرۆژە", "المشروع", "Project")}</div>
          <div className="ento-footer-project" dir="ltr">
            Atlas of <span>Entomology</span>
          </div>
          <p className="ento-footer-tagline">
            {t(
              lang,
              "ئەتڵەسێکی ئەکادیمیی فەرمی بۆ مێرووناسی — کوردی، عەرەبی و ئینگلیزی بە یەک ستانداردی زانستی. زانکۆی ڕاپەڕین · کۆلێژی زانست.",
              "أطلس أكاديمي رسمي لعلم الحشرات — كردية وعربية وإنجليزية بمعيار واحد. جامعة رابرين · كلية العلوم.",
              "A formal academic entomology atlas — Kurdish, Arabic and English at one standard. University of Raparin · College of Science."
            )}
          </p>
          <div className="ento-footer-badges" dir="ltr">
            <span className="ento-footer-badge">PWA</span>
            <span className="ento-footer-badge">Offline-ready</span>
            <span className="ento-footer-badge">ckb · ar · en</span>
          </div>
        </div>

        <div className="ento-footer-col">
          <div className="ento-footer-col-title">{t(lang, "لە ئەپەکەدا", "في التطبيق", "In the app")}</div>
          <div className="ento-footer-links">
            {APP_LINKS.map((link) => (
              <a key={link.href} className="ento-footer-link" href={link.href}>
                <span className="ento-footer-link-arrow" aria-hidden="true">{arrow}</span>
                <span>{t(lang, link.ku, link.ar, link.en)}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="ento-footer-col">
          <div className="ento-footer-col-title">{t(lang, "دامەزراوە", "المؤسسة", "Institution")}</div>
          <div className="ento-footer-links">
            {INSTITUTION.map((link) => (
              <a
                key={link.href}
                className="ento-footer-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ento-footer-link-arrow" aria-hidden="true">{arrow}</span>
                <span>{t(lang, link.ku, link.ar, link.en)}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="ento-footer-col">
          <div className="ento-footer-col-title">{t(lang, "سەرچاوە", "موارد", "Resources")}</div>
          <div className="ento-footer-links">
            {RESOURCES.map((link) => (
              <a
                key={link.href}
                className="ento-footer-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ento-footer-link-arrow" aria-hidden="true">{arrow}</span>
                <span>{t(lang, link.ku, link.ar, link.en)}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <hr className="ento-footer-divider" />

      <div className="ento-footer-bottom" dir="ltr">
        <span className="ento-footer-copy">
          © 2025–2026 Atlas of Entomology · University of Raparin · Web App
        </span>
        <div className="ento-maker">
          <a href="https://biio.dev" target="_blank" rel="noopener" title="biio.dev">
            <svg viewBox="0 0 64 64" width="24" height="24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path className="ento-maker-bracket" d="M25 17 12.5 32 25 47M39 17 51.5 32 39 47" strokeWidth="5.5" />
              <path stroke="currentColor" strokeWidth="4.6" d="M27.5 21.5C41 29 23 35 36.5 42.5" />
              <path stroke="currentColor" strokeWidth="4.6" opacity=".5" d="M36.5 21.5C23 29 41 35 27.5 42.5" />
            </svg>
            <b>Bio<span>Dev</span></b>
          </a>
          <a href="https://wa.me/9647704692000" target="_blank" rel="noopener">0770 469 2000</a>
        </div>
      </div>
    </footer>
  );
}
