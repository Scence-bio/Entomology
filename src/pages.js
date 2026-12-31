/** Addresses of the pages, and what search engines and shared links show about them. */
import { CHAPTERS, LEARNING_PATH, SITE_URL, chapterById } from "./catalog.js";

const BRAND = {
  ku: "ئەتڵەسی مێرووناسی",
  ar: "أطلس علم الحشرات",
  en: "Atlas of Entomology",
};

const HOME_DESCRIPTION = {
  ku: "ئەتڵەسی مێرووناسی بۆ زانکۆی ڕاپەڕین: پێناسە، جومگەپێیەکان، پەپوولەکان و کویز بە کوردی، عەرەبی و ئینگلیزی.",
  ar: "أطلس علم الحشرات لجامعة رابرين: التعريف ومفصليات الأرجل والفراشات واختبار، بالكردية والعربية والإنجليزية.",
  en: "Atlas of Entomology of the University of Raparin: definition, arthropods, butterflies and a quiz in Kurdish, Arabic and English.",
};

const LEDGER = {
  title: { ku: "تۆماری فەونای کوردستان", ar: "سجل فونة كردستان", en: "Kurdistan faunal ledger" },
  desc: LEARNING_PATH.find((step) => step.id === "fauna").desc,
  image: "/images/plates/ch1-uor-campus.jpg",
};

const NOT_FOUND = { ku: "نەدۆزرایەوە", ar: "غير موجود", en: "Not found" };

const PROVIDER = {
  "@type": "CollegeOrUniversity",
  name: "University of Raparin",
  url: "https://uor.edu.krd/en/",
};

export const PAGES = ["home", ...CHAPTERS.map((chapter) => chapter.id), "ledger"];

export function pathOf(page) {
  return page === "home" ? "/" : `/${page}`;
}

function decoded(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** The page of a path such as /ch5, also when it is written /ch5/ or /ch5.html. */
export function pageOf(pathname) {
  const name = decoded(pathname).toLowerCase().replace(/^\/+|\/+$|\.html$/g, "");
  if (name === "" || name === "index") return "home";
  return PAGES.includes(name) ? name : "notfound";
}

/**
 * The address to show for the one that was opened. Until the end of 2026 a chapter was /#/ch5 and a section of the
 * front page /#/#path. Such links are in messages, books and other sites, so they have to go on working.
 */
export function presentAddress({ pathname, search, hash }) {
  if (!hash.startsWith("#/")) {
    const page = pageOf(pathname);
    return (page === "notfound" ? pathname : pathOf(page)) + search + hash;
  }
  // iPhones write the second # of /#/#path as %23.
  const rest = decoded(hash.slice(2));
  if (rest.startsWith("#")) return `/${search}${rest}`;
  const name = rest.split(/[/?#]/)[0];
  const page = pageOf(name);
  return (page === "notfound" ? `/${encodeURIComponent(name)}` : pathOf(page)) + search;
}

export function describe(page, lang = "ku") {
  if (page === "home") {
    return {
      title: "Atlas of Entomology — ئەتڵەسی مێرووناسی",
      description: HOME_DESCRIPTION[lang],
      photo: "/images/plates/ch2-drawer.jpg",
      preview: "/og.jpg",
    };
  }
  if (page === "notfound") return { title: `${NOT_FOUND[lang]} — ${BRAND[lang]}` };

  const chapter = chapterById(page);
  const { title, desc, latin, image } = chapter || LEDGER;
  const place = {
    ku: `${chapter ? `${chapter.num.ku} لە` : "بەشێک لە"} ئەتڵەسی مێرووناسی، زانکۆی ڕاپەڕین، بە کوردی، عەرەبی و ئینگلیزی.`,
    ar: `${chapter ? `${chapter.num.ar} من` : "جزء من"} أطلس علم الحشرات، جامعة رابرين، بالكردية والعربية والإنجليزية.`,
    en: `${chapter ? `${chapter.num.en} of` : "Part of"} the Atlas of Entomology, University of Raparin, in Kurdish, Arabic and English.`,
  };
  return {
    title: `${title[lang]}${latin ? ` (${latin})` : ""} — ${BRAND[lang]}`,
    description: `${desc[lang]}. ${place[lang]}`,
    photo: image,
    preview: `/og/${page}.jpg`,
  };
}

function structuredData(page, lang) {
  const course = {
    "@type": "Course",
    name: BRAND.en,
    alternateName: [BRAND.ku, BRAND.ar],
    description:
      "An open educational atlas of entomology in Kurdish, Arabic, and English from the University of Raparin.",
    url: `${SITE_URL}/`,
    inLanguage: ["ckb", "ar", "en"],
    isAccessibleForFree: true,
    provider: PROVIDER,
    educationalLevel: "Undergraduate",
    learningResourceType: "Atlas",
  };
  if (page === "home") return { "@context": "https://schema.org", ...course };

  const { title, latin } = chapterById(page) || LEDGER;
  const { description, preview } = describe(page, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: title[lang],
        alternateName: Object.values(title).filter((name) => name !== title[lang]),
        ...(latin && { about: latin.split(" · ") }),
        description,
        url: SITE_URL + pathOf(page),
        image: SITE_URL + preview,
        inLanguage: course.inLanguage,
        isAccessibleForFree: true,
        isPartOf: { "@type": "Course", name: course.name, url: course.url },
        provider: PROVIDER,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: BRAND[lang], item: course.url },
          { "@type": "ListItem", position: 2, name: title[lang], item: SITE_URL + pathOf(page) },
        ],
      },
    ],
  };
}

const escape = (text) =>
  text.replace(/[&<>"]/g, (sign) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);

/** The part of <head> that differs from page to page. The build writes it into every file, the browser renews it. */
export function head(page, lang = "ku") {
  const { title, description, preview } = describe(page, lang);
  if (page === "notfound") {
    return `<title data-page>${escape(title)}</title>\n    <meta name="robots" content="noindex" data-page />`;
  }
  const url = SITE_URL + pathOf(page);
  return [
    `<title data-page>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" data-page />`,
    `<link rel="canonical" href="${url}" data-page />`,
    `<meta property="og:title" content="${escape(title)}" data-page />`,
    `<meta property="og:description" content="${escape(description)}" data-page />`,
    `<meta property="og:url" content="${url}" data-page />`,
    `<meta property="og:image" content="${SITE_URL}${preview}" data-page />`,
    '<meta property="og:image:width" content="1200" data-page />',
    '<meta property="og:image:height" content="630" data-page />',
    `<script type="application/ld+json" data-page>${JSON.stringify(structuredData(page, lang)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}
