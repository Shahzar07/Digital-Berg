# DigitalBerg homepage – developer handover

Static site in plain **HTML, CSS and JavaScript**. No framework, no dependencies. Open `index.html` in a browser.

This version is a redesign based on the client's feedback (screen recording of 11 Dec and voice note of 14 Dec 2026):
less copy, a stronger brand, Latitude.sh-style product boxes and server rack, a Command Code-style hero and pricing block, and three switchable hero designs.

---

## Files

```
index.html                   Homepage (generated, see "Editing")
custom-infrastructure.html   Custom infrastructure page (generated)
css/styles.css               All styles: light/dark theme, sections, responsive rules
js/main.js                   All behaviour, plus the pricing data (PLAN_FAMILIES)
favicon.svg                  "db" mark
assets/logo-mark.svg         "db" mark on its own
assets/games/*.svg           Game card artwork (placeholders)
src/                         Page sources: shared head, icon sprite, header, footer, page bodies
tools/build.py               Assembles src/ into the .html files
tools/rack.py                Generates the isometric server rack in the "Why" section
vercel.json                  Preview hosting only
```

## Editing

Edit files in `src/`, then run:

```bash
python3 tools/build.py
```

`src/_header.html` and `src/_footer.html` map straight to `header.php` / `footer.php` in WordPress. Each `<section>` in `src/index.body.html` maps to one template part.

---

## Homepage sections

1. **Header.** Mega menus, theme toggle, *Support online* dropdown (blinking green light; ticket, WhatsApp, sales, knowledge base, blog, status, FAQ), *Deploy a server* button (replaces "Get started").
2. **Hero – three designs**, switchable:
   - **A** (default): dark, animated light blocks with blinking server lights, announcement line, SSH command, figures, HostAdvice line.
   - **B**: light, big headline, six product shortcuts.
   - **C**: dark, live "deploy console" that cycles through real plans.
   - Visitors see `HERO_DEFAULT` (in `src/_head.html`). Preview any design with `?hero=a`, `?hero=b` or `?hero=c`.
   - The small **Hero A B C** pill bottom-left is a preview helper for the client. Delete the `.hero-switch` block before launch.
   - In WordPress, make the hero a theme option or a block pattern so it can be swapped from the admin.
3. **One home for your infrastructure.** Bento grid, grouped Compute / Storage / Network / Build, with a sticky category menu. Rows alternate wide and narrow boxes. Each box links to its store page.
4. **Pricing.** Pick a family on the left, the middle column features one plan, the right column lists the family. Data comes from `PLAN_FAMILIES` in `js/main.js`. The isometric server in the middle column is a placeholder for a future brand mascot.
5. **Why DigitalBerg.** Accordion and the animated isometric rack (slow fan, blinking lights).
6. **Trusted since 2001.** Story carousel (quote card + big figure) and four resource cards.
7. **Game servers.**
8. **Global reach.** Canvas globe with offices, customer cities and live traffic arcs.
9. **Developers.** Code examples in tabs.
10. **FAQ.** Native `<details>`. The client may remove it later.
11. **Final call to action, footer.**

## Things to keep

- **Colours.** Tokens at the top of `css/styles.css`. Brand cyan `--acc`; each product group has a tint (`--t-compute`, `--t-storage`, `--t-network`, `--t-build`).
- **Dark mode.** `data-theme="dark"` on `<html>`, saved in `localStorage` (`db-theme`). Dark sections use `.s-dark`.
- **Fonts.** Archivo (condensed, headings), Inter (body), JetBrains Mono (labels). Self-host for GDPR if needed.
- **Accessibility.** Keyboard tabs, `inert` carousel slides, skip link, `prefers-reduced-motion` stops all animation.

## Before going live

1. Remove `<meta name="robots" content="noindex, nofollow">` (in `src/_head.html`) and the `X-Robots-Tag` header in `vercel.json`.
2. Remove the hero preview pill.
3. Replace the game art in `assets/games/` with licensed images.
4. **Waiting on the client:**
   - Customer reviews / case studies for the stories carousel and the hero quote line (the client offered two).
   - Confirm figures: 409K+ clients, 99+ countries, 1.6M+ sites, since 2001, OpenStack Gold Member.
   - Confirm use of the HostAdvice award badges.
   - Re-check prices against my.digitalberg.com.
   - Final logo: the "db" mark is a proposal.
5. The newsletter form does not submit anywhere yet.
