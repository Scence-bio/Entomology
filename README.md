# Atlas of Entomology — ئەتڵەسی مێرووناسی

سەرچاوەیەکی فێرکاریی کراوە بۆ مێرووناسی، بە **کوردی**، **عەرەبی** و **ئینگلیزی**.  
ماڵپەڕ: [entomo.biio.dev](https://entomo.biio.dev)

An open teaching atlas of entomology in Kurdish, Arabic, and English.  
أطلس تعليمي مفتوح لعلم الحشرات بالكردية والعربية والإنجليزية.

## ئامانج / Aim

- ڕوونکردنەوەی پێناسە، جومگەپێیەکان، ئۆردەرە سەرەکییەکان، کێڵگە، گۆڕانەپەڕە و کلیلی ناسینەوە
- کویزی فرەزمان لەگەڵ شەهادەی فێرکاری
- پەیوەندی بە زانکۆی ڕاپەڕین و بەشی بایۆلۆجی

## تیم / Team

خوێندکارانی بایۆلۆجی، زانکۆی ڕاپەڕین (University of Raparin).

## کارکردن لەسەر کۆمپیوتەر

```bash
npm install
npm start
```

ناوخۆیی: `http://localhost:3017`

```bash
npm run build    # بەرهەمهێنان (+ PWA / service worker)
npm test         # تاقیکردنەوەی خێرا
npm run lint     # پشکنینی کۆد
npm run deploy   # بڵاوکردنەوە بۆ GitHub Pages
```

دوای دیپلۆی، لە مۆبایل/دێسکتۆپ دەتوانیت وەک **PWA** دایبمەزرێنیت (Add to Home Screen / Install).

وردەکاریی دیپلۆی و Google Sheets: بڕوانە `DEPLOY_README.md`.

## پێکهاتە

| بەش (ڕیزبەندی خوێندن) | ناوەڕۆک |
| --- | --- |
| ١–٣ · ch1–ch3 | پرۆژە، دەستپێک، Arthropoda |
| ٤–١٠ · ch5–ch8, ch10–ch11, ch13 | ئۆردەرەکان (پەپوولە تا تۆڕباڵ) |
| ١١–١٣ · ch9, ch12, ch14 | کێڵگە، گۆڕانەپەڕە، کلیل |
| ١٤ · ch4 | کویزی گشتی |

ناونیشانی چاپتەرەکان `/ch1` تا `/ch14` ـە و تۆماری فەونا `/ledger` ـە. `src/pages.js` ناو و پوختەیان دەنووسێت، و `vite.pages.js` لە کاتی build دا بۆ هەر یەکێکیان فایلێکی HTML دروست دەکات. بەستەرە کۆنەکانی وەک `/#/ch5` لە `presentAddress` دا دەگۆڕدرێن بۆ ناونیشانی ئێستا؛ لایان مەبە.

بۆ چاپتەرێکی نوێ: لە `src/catalog.js` زیادی بکە، و وێنەیەکی ١٢٠٠×٦٣٠ لە `public/og/` دابنێ (بۆ نموونە `ch15.jpg`)، کە لەگەڵ بەستەری هاوبەشکراودا پیشان دەدرێت.

## ڕێنووسی کوردی

دەقی کوردی بەپێی پوختەی ڕێنووسی وەزارەتی پەروەردە (٢٠٢٦) دەنووسرێت:  
https://diyako.yageyziman.com/wp-content/uploads/2026/06/Puxtey_Renus_Wezareti_Perwerde.pdf

## Changelog

بڕوانە [CHANGELOG.md](./CHANGELOG.md).
