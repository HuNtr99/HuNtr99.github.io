# My portfolio website

My personal website, built from scratch with plain **HTML, CSS and JavaScript**, no frameworks.
I built it to show my CV and projects, and to learn how websites work.

## The three files (and what each one does)

| File | Job | Think of it as |
|---|---|---|
| `index.html` | The content and structure: headings, text, links, sections | The skeleton |
| `style.css` | How it looks: colours, fonts, spacing, layout | The skin and clothes |
| `script.js` | Small interactions: project filter, fade-in, footer year | The muscles |

The browser reads `index.html` first. That file links to `style.css` in the `<head>` and to `script.js` at the end of the `<body>`.
Every file is full of comments that start with `LESSON` or `TODO`. Read them in order: HTML, then CSS, then JS.

## How to open it on your computer

1. Download the folder.
2. Double-click `index.html`. It opens in your browser. That's it, no install needed.
3. Better: install [VS Code](https://code.visualstudio.com/) and the **Live Server** extension. Right-click `index.html` and choose "Open with Live Server". The page now reloads by itself every time you save.

## Your first edits (practice)

1. **Change a colour.** In `style.css`, find `--accent: #00d26a;` near the top. Change it to `#38bdf8` and save. Every green thing turns blue. That is what CSS variables are for.
2. **Fill in your CV.** In `index.html`, search for `TODO`. Replace the placeholder dates and jobs in the timeline with your real ones.
3. **Add your CV file.** Put your CV in this folder and name it exactly `cv.pdf`. Then search `index.html` for `cv.pdf` and turn the two hidden buttons back on.
4. **Add a project.** Copy one whole `<article class="project">…</article>` block, paste it below, and change the text and link.
5. **Use the browser's inspector.** Right-click anything on the page and choose "Inspect". You can see which HTML and CSS make it, and even change values live to experiment.

## Key ideas used here

- **Semantic HTML**: tags like `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>` describe what each part is. This helps Google and screen readers.
- **Flexbox** (`display: flex`): lines things up in a row or a column. Used for the nav bar and buttons.
- **CSS Grid** (`display: grid`): rows and columns. Used for skills and project cards. `repeat(auto-fit, minmax(170px, 1fr))` means "as many cards per row as fit".
- **Responsive design**: the `@media (max-width: 700px)` block at the bottom of `style.css` changes the layout on phones.
- **DOM + events**: in `script.js`, `querySelectorAll` finds elements and `addEventListener("click", …)` runs code when you click.

## How it's published (GitHub Pages)

GitHub Pages hosts static sites like this one for free.
Because this repository is called `HuNtr99.github.io`, the site lives at **https://huntr99.github.io**.
Every time you push a change to the `main` branch, the live site updates within a minute or two.

```bash
git add .
git commit -m "Describe what you changed"
git push
```
