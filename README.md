# mahmood-omran.github.io

My personal portfolio site, live at **https://mahmood-omran.github.io**

Plain HTML, CSS and JavaScript. No build step, no frameworks, no `npm install`.
What you see in the files is exactly what the browser runs.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All the text and the structure of the page. **This is the file you edit most.** |
| `style.css` | Colours, spacing, fonts and the phone layout. |
| `script.js` | Four small behaviours: the phone menu, the header shadow, the fade-in, the footer year. |
| `README.md` | This file. |

---

## How to edit this (the short version)

**1. Change text.**
Open `index.html`. Look for comments that start with `EDIT ME`. The text sits
between the tags, for example:

```html
<h1 class="hero__name">Mahmoud Omran</h1>
```

Change what is between `>` and `<`. Do not delete the tags themselves.

**2. Add a project.**
In `index.html`, find the section that starts with `PROJECTS`. Copy one whole
`<article class="project"> ... </article>` block, paste it below the last one,
then change the title, the description, the tags and the links. Delete a block
to remove a project.

**3. Change the colours.**
Open `style.css`. The first 20 lines hold every colour on the site as a variable:

```css
--accent: #1f6feb;   /* the blue used for links, buttons and tags */
--bg:     #f7f8fb;   /* the page background */
```

Change one value and it changes everywhere on the page. The block right under it
is the dark-mode version, used automatically when the phone is in dark mode.

**4. Preview before publishing.**
Download the three files into one folder and double-click `index.html`.
It opens in your browser exactly as it will look online. On a phone, you can
also open the live URL and refresh after a change.

**5. Publish a change.**
On GitHub, open the file, click the pencil (Edit), make the change, then
**Commit changes**. GitHub Pages rebuilds the site in about a minute.

---

## Adding a version in Arabic later

The page is one language at a time, with `lang="en"` on the `<html>` tag. The
simplest way to add Arabic later is to copy `index.html` to `ar.html`, translate
the text, and set `lang="ar" dir="rtl"` on its `<html>` tag, then link the two
pages from the menu. The CSS is written to survive that (no fixed widths on text
blocks), but right-aligned layouts will need a few small tweaks.

---

## Notes

- The site has no tracking, no cookies, no analytics and no external fonts, so it
  loads fast on mobile data.
- No phone number is published anywhere on the page. Contact is by email,
  LinkedIn and GitHub.
- The design is my own; the page structure was inspired by other student
  portfolios I liked.

---

## باختصار (بالعربي)

الموقع ده 3 ملفات بس: `index.html` فيه كل الكلام، `style.css` فيه الألوان والشكل،
و`script.js` فيه حركة المنيو والظل. عشان تغيّر أي كلام، افتح `index.html` ودوّر على
التعليقات اللي مكتوب فيها `EDIT ME` وغيّر النص اللي بين العلامتين `>` و`<`.
عشان تضيف مشروع، انسخ بلوك `<article class="project">` كامل وحطه تحت آخر واحد وغيّر
الكلام والروابط. عشان تغيّر لون، افتح أول 20 سطر في `style.css`.
عشان تنشر، عدّل الملف على GitHub واعمل Commit، والموقع بيتحدث لوحده في خلال دقيقة.
