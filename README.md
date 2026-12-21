# DigitalBerg homepage – developer handover

A static homepage built with plain **HTML, CSS and JavaScript**. It has no framework, no build step and no dependencies to install. Open `index.html` in a browser to see it.

Live preview: https://web-six-steel-on0t9dq5zy.vercel.app

---

## Files

```
index.html          The whole page: all sections, plus an inline SVG icon sprite at the top of <body>
css/styles.css      All styles; light and dark theme; responsive rules
js/main.js          All behaviour, plus the pricing data (PLAN_FAMILIES)
assets/logo.png         Grey logo (light backgrounds)
assets/logo-white.png   White logo (dark backgrounds)
assets/games/       Game card images go here (see "Game images")
vercel.json         Preview hosting only. Not needed for WordPress.
```

---

## Page sections, in order

Each section is a `<section>` with an HTML comment banner, for example `<!-- ============ PRICING ============ -->`. Each section maps to one template part or block.

1. **Promo bar.** Dismissible. The closed state is stored in `sessionStorage` under the key `db-promo-closed`.
2. **Header.** Mega menus (Products, Solutions, Developers), a theme toggle, and a burger menu below 1024px.
3. **Hero.** Headline and buttons. The animated "stage" cards are decorative.
4. **01 Workloads.** Tabs. The visual tile on the right changes with the active tab.
5. **Apps band.** Two rows of icon tiles scrolling in opposite directions. JavaScript duplicates the rows to make the loop seamless.
6. **02 Products.** Sticky category menu on the left; product cards on the right.
7. **03 Pricing.** JavaScript draws the plan cards from `PLAN_FAMILIES` in `js/main.js`.
8. **04 Why DigitalBerg.** Accordion and an animated SVG server rack.
9. **05 Game servers.** Cover-style cards.
10. **06 Trust.** Carousel with the HostAdvice awards and company figures.
11. **07 Global reach.** Canvas globe drawn by JavaScript, and an office tab card.
12. **08 Developers.** Code examples in tabs, plus a "coming soon" list of tools.
13. **09 FAQ.** Uses native `<details>` elements.
14. **Final call to action.**
15. **Footer.** Link columns, newsletter field and the "DIGITALBERG" watermark.

---

## Suggested WordPress approach

- **Theme.** Build a custom theme, either classic or block. A page builder would struggle to reproduce this layout.
  - `header.php` / `footer.php`: header and footer.
  - `front-page.php`: the sections, ideally one `template-parts/section-*.php` per section.
- **Assets.** Enqueue `css/styles.css` and `js/main.js` with `wp_enqueue_style` / `wp_enqueue_script`, and load the script in the footer.
- **Menus.** Replace the hard-coded mega menu and footer columns with `wp_nav_menu()` and a custom walker. Keep the class names so the CSS still works.
- **Theme toggle.** Keep the small inline script in `<head>`. It applies the saved theme before the page paints, which avoids a flash. Output it from `wp_head`.
- **Pricing data.** `PLAN_FAMILIES` in `js/main.js` is hard-coded. Options:
  - Pass it from PHP with `wp_localize_script` or `wp_add_inline_script`, reading from ACF or options fields.
  - Better: generate it from WHMCS (`my.digitalberg.com`) so prices stay in sync.
  - Each plan's order link is built as `https://my.digitalberg.com/store/<category>/<slug>`.
- **Editable content.** Hero text, workload tabs, product cards, game cards, FAQ and trust figures suit ACF fields or block patterns.
- **Newsletter.** The form is a placeholder and doesn't submit anywhere. Connect it to the client's mailing tool.

---

## Things to keep

- **Colour system.** Each section sets its colours with a class: `s-light`, `s-alt`, `s-dark`, `s-navy` or `s-foot`. The CSS custom properties are defined at the top of `styles.css`.
- **Dark mode.**
  - Controlled by `data-theme="dark"` on `<html>`.
  - Saved in `localStorage` under the key `db-theme`.
- **Breakpoints.** 1180px, 1024px and 680px.
- **Accessibility.**
  - Tabs use `role="tab"` with arrow-key support.
  - Carousel slides that aren't showing are `inert`.
  - A skip link jumps to the content.
- **Reduced motion.** All animations stop when the visitor has reduced motion turned on (`prefers-reduced-motion`).
- **Fonts (Google Fonts).** Archivo 700/800, Space Grotesk 400/500/600 and JetBrains Mono 400/500. Self-host them if GDPR is a concern.

---

## Before going live

1. **Remove the noindex tag.** Delete `<meta name="robots" content="noindex, nofollow">` from `<head>`. It is there only for the preview.
2. **Game images.** Put licensed artwork in `assets/games/` with these names:
   - `minecraft.jpg`, `rust.jpg`, `ark.jpg`, `7days.jpg`
   - `conan.jpg`, `garrysmod.jpg`, `unturned.jpg`, `cod4.jpg`
   - Until those files exist, the cards fall back to free Unsplash photos, set in each card's `data-fallback` attribute.
   - Self-host whichever images are finally used.
3. **HostAdvice badges** load from hostadvice.com. Confirm the client is entitled to show them.
4. **Content checks.**
   - Prices are in GBP, taken from my.digitalberg.com.
   - Re-check them against the store at launch.
   - The figures (409K+ clients, 99+ countries, 1.6M+ sites, since 2001) and the OpenStack Gold Member claim come from digitalberg.com. The client should confirm they are current.
