# Abdulaziz Ali Al-Oruwi — Portfolio

A bilingual (English / Arabic) portfolio built with HTML5, CSS3 and vanilla JavaScript.
No build step, no backend. **Open `index.html` in a browser.**

[العربية](#العربية)

## Features

- English / Arabic with LTR / RTL (add `?lang=ar` to the address to open in Arabic)
- Dark and light mode; both choices are remembered
- Mobile menu, project filtering, smooth scrolling, scroll animations, back to top
- CV download in the current language

## Files

All files sit in one folder, so they can be dragged straight into GitHub.

| File | What it is |
|---|---|
| `index.html` | Page content, in both languages |
| `style.css` | Styles and colour variables |
| `script.js` | `CONFIG`: links, contact, projects, experience |
| `erp-*.webp`, `maintenance-*.webp` | System screenshots |
| `project-*.svg` | Illustrations for the other projects |
| `favicon.svg`, `apple-touch-icon.png` | Icons |
| `*-CV-EN.pdf`, `*-CV-AR.pdf` | CV, English and Arabic |

## Editing

| To change | Where |
|---|---|
| Any URL | `CONFIG.links` in `script.js` |
| Email, phone | `CONFIG.contact` (the cards appear once filled) |
| Photo | Put it next to the other files, set `CONFIG.photo` |
| CV | Replace the two PDFs with the same file names |
| Projects and filters | `CONFIG.projects`, `CONFIG.filters` |
| Screenshots | `gallery` of a project in `CONFIG.projects` |
| Job history | `CONFIG.employment` (example in the comment above it) |
| Experience areas | `CONFIG.experience` |
| Other page text | `index.html`: English inside the tag, Arabic in `data-ar="…"` |
| Colours | Variables at the top of `style.css` |

To add a live link to a placeholder project, fill its entry in `CONFIG.links`
(`warehouse`, `housekeeping`, `quality`). The button and badge update by themselves.

The page title and description also appear in the `<head>` of `index.html` (for search
engines and link previews) and in `CONFIG.seo`. Change both.

## Publishing with GitHub Pages

1. Create a repository, for example `portfolio`.
2. Upload all the files in this folder.
3. In the repository: **Settings → Pages → Deploy from a branch → `main` / root**.
4. The site appears at `https://abo-najwa.github.io/portfolio/`.

## Notes

- The screenshots are the real Rassafah ERP and maintenance interfaces, run locally with
  invented data. Hotel names in the maintenance screens are replaced with generic ones.
- Fonts load from Google Fonts. Offline, system fonts are used.
- Opened directly from disk, "Download CV" opens the PDF in a new tab. When hosted, it downloads.

---

<div dir="rtl">

## العربية

موقع مهني بلغتين (العربية والإنجليزية) مبني بـ HTML5 وCSS3 وJavaScript فقط.
لا يحتاج إلى خادم أو أدوات بناء. **يكفي فتح الملف <code>index.html</code> في المتصفح.**

### طريقة التعديل

| المطلوب تعديله | المكان |
|---|---|
| الروابط | <code>CONFIG.links</code> في <code>script.js</code> |
| البريد والهاتف | <code>CONFIG.contact</code> (تظهر البطاقات بعد تعبئتها) |
| الصورة الشخصية | ضع الصورة مع بقية الملفات ثم حدّد <code>CONFIG.photo</code> |
| السيرة الذاتية | استبدل ملفي PDF بملفين بنفس الأسماء |
| المشاريع | <code>CONFIG.projects</code> |
| لقطات الأنظمة | <code>gallery</code> في المشروع |
| التاريخ الوظيفي | <code>CONFIG.employment</code> |
| نصوص الصفحة | <code>index.html</code>: الإنجليزية داخل الوسم، والعربية في <code>data-ar</code> |
| الألوان | المتغيرات في أعلى <code>style.css</code> |

</div>
