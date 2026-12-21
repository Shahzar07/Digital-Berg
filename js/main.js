/* DigitalBerg homepage — interactions and plan catalogue.
   Prices and order links copied from https://my.digitalberg.com/store (GBP, monthly).
   Edit PLAN_FAMILIES to change what the pricing table shows. */

const STORE = 'https://my.digitalberg.com/store/';

const PLAN_FAMILIES = [
  {
    label: 'AI-Ready VPS', category: 'ai-ready-vps',
    cols: ['Plan', 'CPU', 'vCores', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: 'All AI-ready plans include 1 IPv4, free setup and a 24-hour money-back guarantee. 1 Gbps plans can be upgraded to 10 Gbps.',
    plans: [
      ['Intel AI Starter', 'Intel E5v3/v4', 2, '2 GB', '40 GB SSD', '2 TB @ 1 Gbps', 13.99, 'intel-ai-starter'],
      ['Intel AI Chat', 'Intel E5v3/v4', 2, '4 GB', '60 GB SSD', '4 TB @ 1 Gbps', 17.00, 'intel-ai-chat'],
      ['Intel AI Workspace', 'Intel E5v3/v4', 4, '8 GB', '100 GB SSD', '8 TB @ 1 Gbps', 25.00, 'intel-ai-workspace'],
      ['Intel AI Workspace Plus', 'Intel E5v3/v4', 6, '16 GB', '200 GB SSD', '12 TB @ 1 Gbps', 39.00, 'intel-ai-workspace-plus'],
      ['Ryzen AI Developer', 'AMD Ryzen 3000–9000', 2, '4 GB', '50 GB NVMe', '3 TB @ 1 Gbps', 21.00, 'ryzen-ai-developer'],
      ['Ryzen AI Inference', 'AMD Ryzen 3000–9000', 4, '8 GB', '100 GB NVMe', '6 TB @ 1 Gbps', 36.00, 'ryzen-ai-inference'],
      ['Ryzen AI Inference Plus', 'AMD Ryzen 3000–9000', 8, '16 GB', '150 GB NVMe', '9 TB @ 1 Gbps', 60.00, 'ryzen-ai-inference-plus'],
      ['Ryzen AI Large Model', 'AMD Ryzen 3000–9000', 12, '32 GB', '200 GB NVMe', '12 TB @ 1 Gbps', 100.00, 'ryzen-ai-large-model'],
      ['EPYC AI Production', 'AMD EPYC Rome/Milan', 4, '8 GB', '75 GB NVMe', '8 TB @ 10 Gbps', 50.00, 'epyc-ai-production'],
      ['EPYC AI Team', 'AMD EPYC Rome/Milan', 8, '16 GB', '150 GB NVMe', '14 TB @ 10 Gbps', 80.00, 'epyc-ai-team'],
      ['EPYC AI Business', 'AMD EPYC Rome/Milan', 16, '32 GB', '300 GB NVMe', '18 TB @ 10 Gbps', 121.00, 'epyc-ai-business'],
      ['EPYC AI Enterprise', 'AMD EPYC Rome/Milan', 24, '64 GB', '450 GB NVMe', '24 TB @ 10 Gbps', 200.00, 'epyc-ai-enterprise'],
      ['EPYC AI Enterprise Max', 'AMD EPYC Rome/Milan', 32, '128 GB', '600 GB NVMe', '30 TB @ 10 Gbps', 350.00, 'epyc-ai-enterprise-max']
    ]
  },
  {
    label: 'SSD VPS', category: 'ssd-vps',
    cols: ['Plan', 'CPU', 'vCores', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: 'RAM is guaranteed on every SSD VPS plan. Storage is SSD or SATA HDD, chosen when you order.',
    plans: [
      ['Pro Berg', 'Virtual', 1, '4 GB', '100 GB SSD / 250 GB HDD', '100 Mbit/s port', 8.99, 'pro-berg'],
      ['Plus Berg', 'Virtual', 2, '8 GB', '200 GB SSD / 500 GB HDD', 'Unlimited', 10.99, 'plus-berg'],
      ['Premium Berg', 'Virtual', 4, '16 GB', '300 GB SSD / 1 TB HDD', 'Unlimited', 16.99, 'premium-berg'],
      ['Platinum Berg', 'Virtual', 6, '32 GB', '500 GB SSD / 2 TB HDD', 'Unlimited', 26.99, 'platinum-berg']
    ]
  },
  {
    label: 'Windows VPS', category: 'windows-vps-hosting',
    cols: ['Plan', 'CPU', 'vCPUs', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: 'Windows VPS includes a 24-hour money-back guarantee.',
    plans: [
      ['Winberg x4', 'AMD Ryzen', 2, '4 GB', '40 GB NVMe', 'Unlimited', 7.57, 'winberg-x4'],
      ['Winberg x8', 'AMD Ryzen', 4, '8 GB', '60 GB NVMe', 'Unlimited', 11.38, 'winberg-x8'],
      ['Winberg x12', 'AMD Ryzen', 4, '12 GB', '90 GB NVMe', 'Unlimited', 14.38, 'winberg-x12'],
      ['Winberg x16', 'AMD Ryzen', 6, '16 GB', '120 GB NVMe', 'Unlimited', 18.99, 'winberg-x16']
    ]
  },
  {
    label: 'macOS VPS', category: 'macos-vps',
    cols: ['Plan', 'CPU', 'Cores', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: '',
    plans: [
      ['Mac VPS X8', 'Apple / macOS', 4, '8 GB', '100 GB NVMe', '—', 25.99, 'mac-vps-x8'],
      ['Mac VPS X16', 'Apple / macOS', 4, '16 GB', '100 GB NVMe', '—', 49.99, 'mac-vps-x16', 'Popular'],
      ['Mac VPS X32', 'Apple / macOS', 8, '32 GB', '100 GB NVMe', '—', 94.99, 'mac-vps-x32']
    ]
  },
  {
    label: 'Dedicated', category: 'dedicated-servers',
    cols: ['Server', 'CPU', 'Cores', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: 'Some dedicated servers have a one-off setup fee, shown below the price.',
    plans: [
      ['Mercury', 'Intel Core2Duo 1.6 GHz+', '2C / 2T', '4 GB', '250 GB SATA', 'Unlimited · 100 Mbit/s', 16.00, 'mercury'],
      ['Venus', 'Intel i7-6700', '4C / 8T', '32–64 GB', '500 GB – 2 TB SSD/SATA', 'Unlimited · 1 Gbit/s', 39.00, 'venus'],
      ['Mars', 'Intel Xeon E3-1270v6', '4C / 8T', '32–64 GB', '2× 512 GB SSD – 2× 2 TB HDD', 'Unlimited · 1 Gbit/s', 49.00, 'mars'],
      ['Uranus', 'Intel Core E-2146G', '6C / 12T', '32 GB DDR4 ECC', '2× 1 TB SSD – 2× 4 TB HDD', 'Unlimited', 59.00, 'uranus', null, 10],
      ['Neptune', 'Intel Core i7-9700', '8C / 8T', '64 GB DDR4', '2× 1 TB NVMe – 2× 4 TB HDD', 'Unlimited', 79.00, 'neptune', null, 5],
      ['Saturn', 'Intel Core i7-6700K', '4C', '32 GB', '2× 2 TB or 2× 250 GB SSD', 'Unlimited · 1 Gbit/s', 99.00, 'saturn', null, 50],
      ['Earth', 'Intel Xeon X3320', '4C', '32 GB DDR4 ECC', '2× 2 TB HDD or 2× 256 GB SSD', '1 Gbit/s port', 110.00, 'earth'],
      ['Moon', 'Intel Xeon E5-2620v3', '6C', '32 GB DDR4 ECC', '2× 4 TB HDD or 2× 512 GB SSD', '1 Gbit/s port', 130.00, 'moon'],
      ['Jupiter', '2× Intel Xeon E5-2620v3', '12C', '64 GB DDR4', '2× 2 TB HDD or 2× 256 GB SSD', '1 Gbit/s port', 209.00, 'jupiter'],
      ['Pluto', '2× Intel Xeon E5-2620v3', '12C', '64 GB DDR4', '4× 4 TB HDD or 4× 512 GB SSD', '1 Gbit/s port', 249.00, 'pluto']
    ]
  },
  {
    label: 'Instant USA', category: 'instant-dedicated-servers-usa',
    cols: ['Server', 'CPU', 'Cores', 'RAM', 'Storage', 'Bandwidth', 'Price'],
    note: 'A selection of the 72 pre-configured USA servers. Instant servers are not refundable. <a href="' + STORE + 'instant-dedicated-servers-usa">See all configurations →</a>',
    plans: [
      ['Intel Core2Duo', 'Intel Core2Duo 1.6 GHz+', '2C / 2T', '4 GB DDR2', '250 GB SATA', '100 Mbit unmetered', 12.99, 'intel-core2duo-preconfigured'],
      ['Intel i3-3220 2TB', 'Intel i3-3220 3.3 GHz', '2C / 4T', '16 GB DDR3', '2 TB', '1 Gbit unmetered', 21.99, 'i3-3220-2tb-preconfigured'],
      ['Ryzen 7 5800H NVMe', 'AMD Ryzen 7 5800H', '8C / 16T', '32 GB DDR4', '1 TB NVMe', '1 Gbit unmetered', 40.00, 'amd-ryzen-7-5800h-nvme-dedicated-server-usa'],
      ['Intel i7-8700K', 'Intel Core i7-8700K', '6C / 12T', '32 GB DDR4', '2× 480 GB SSD', '1 Gbit unmetered', 62.99, 'intel-i7-8700k-nvme-ready-dedicated-server-usa'],
      ['Dual Xeon E5-2670v2', '2× Xeon E5-2670v2', '20C / 40T', '64 GB DDR3 ECC', '120 GB SSD + 2 TB HDD', '1 Gbit unmetered', 73.99, 'dual-intel-xeon-e5-2670v2-64gb-ram-dedicated-server-usa'],
      ['Ryzen 9 3900X', 'AMD Ryzen 9 3900X', '12C / 24T', '32 GB', '4 TB HDD', '1 Gbit unmetered', 80.00, 'amd-ryzen-9-3900x-dedicated-server-usa'],
      ['i9-9900K NVMe', 'Intel Core i9-9900K', '8C / 16T', '32 GB DDR4', '500 GB NVMe', '1 Gbit unmetered', 130.00, 'i9-9900k-nvme-custom-dedicated-server-usa'],
      ['Dual Xeon Gold 6130', '2× Xeon Gold 6130', '32C / 64T', '128 GB DDR4', '2 TB NVMe', '1 Gbit (10 Gbit port)', 218.99, 'dual-xeon-gold-6130-128gb-2tb-nvme-preconfig'],
      ['Threadripper 3990X', 'AMD Threadripper 3990X', '64C / 128T', '32 GB DDR4 ECC', '2× 500 GB SATA', '1 Gbit unmetered', 576.99, 'amd-ryzen-threadripper-3990x-dedicated-server-usa']
    ]
  }
];

const gbp = n => '£' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Theme ---------- */
(function theme() {
  const root = document.documentElement;
  const btn = $('#themeToggle');
  if (!btn) return;
  const sync = () => btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  sync();
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('db-theme', root.dataset.theme); } catch (e) {}
    sync();
  });
})();

/* ---------- Hero design switcher (preview helper) ---------- */
(function heroSwitch() {
  const root = document.documentElement;
  const btns = $$('[data-hero-set]');
  const sync = () => btns.forEach(b => b.classList.toggle('is-on', b.dataset.heroSet === root.dataset.hero));
  btns.forEach(b => b.addEventListener('click', () => {
    root.dataset.hero = b.dataset.heroSet;
    const u = new URL(location.href); u.searchParams.set('hero', b.dataset.heroSet); history.replaceState(null, '', u);
    sync(); syncHeader(); window.scrollTo({ top: 0 });
  }));
  sync();
})();

/* ---------- Header: transparent over the hero, solid once scrolled ---------- */
const header = $('#header');
const navEl = $('#nav');
function syncHeader() {
  if (!header) return;
  header.classList.toggle('is-solid', window.scrollY > 24 || (navEl && navEl.classList.contains('is-open')));
}
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

/* ---------- Navigation: mega menus + mobile drawer ---------- */
(function nav() {
  const items = $$('.has-mega');
  const desktop = () => window.matchMedia('(min-width: 1025px)').matches;
  const set = (item, on) => { item.classList.toggle('is-open', on); $('.nav__link', item).setAttribute('aria-expanded', String(on)); };
  const closeAll = except => items.forEach(i => i !== except && set(i, false));
  items.forEach(item => {
    let t;
    item.addEventListener('mouseenter', () => { if (!desktop()) return; clearTimeout(t); closeAll(item); set(item, true); });
    item.addEventListener('mouseleave', () => { if (!desktop()) return; t = setTimeout(() => set(item, false), 140); });
    $('.nav__link', item).addEventListener('click', () => { const on = !item.classList.contains('is-open'); closeAll(item); set(item, on); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  const burger = $('#burger');
  if (!burger || !navEl) return;
  const toggle = on => {
    navEl.classList.toggle('is-open', on);
    burger.setAttribute('aria-expanded', String(on));
    burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
    document.body.style.overflow = on ? 'hidden' : '';
    syncHeader();
  };
  burger.addEventListener('click', () => toggle(!navEl.classList.contains('is-open')));
  $$('a', navEl).forEach(a => a.addEventListener('click', () => toggle(false)));
})();

/* ---------- Accessible tabs (offices, code) ---------- */
$$('[data-tabs]').forEach(box => {
  const tabs = $$('[role="tab"]', box);
  const activate = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) { e.preventDefault(); activate(tabs[(i + step + tabs.length) % tabs.length], true); }
    });
  });
});

/* ---------- Product category menu follows scroll ---------- */
(function productNav() {
  const links = $$('.prod__nav a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('is-on', l.dataset.cat === en.target.id));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  $$('.bgroup[id]').forEach(g => io.observe(g));
})();

/* ---------- Feature accordion (one open) ---------- */
$$('[data-accordion]').forEach(acc => {
  const items = $$('.feat__item', acc);
  const open = item => items.forEach(i => {
    const on = i === item;
    i.classList.toggle('is-on', on);
    $('.feat__btn', i).setAttribute('aria-expanded', String(on));
    $('.feat__body', i).hidden = !on;
  });
  items.forEach(item => {
    $('.feat__btn', item).addEventListener('click', () => open(item));
    $('.feat__btn', item).addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) open(item); });
  });
});

/* ---------- Stories carousel ---------- */
$$('[data-carousel]').forEach(car => {
  const slides = $$('.slide', car);
  const [prev, next] = $$('.car__btn', car);
  let i = 0;
  const go = n => {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => { s.style.transform = 'translateX(' + (-100 * i) + '%)'; s.inert = k !== i; });
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  go(0);
});

/* ---------- Code block: line numbers + copy ---------- */
(function code() {
  $$('.code code').forEach(c => {
    c.innerHTML = c.innerHTML.split('\n').map(l => '<span class="ln">' + (l || ' ') + '</span>').join('');
  });
  const btn = $('.code__copy');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const panel = $('.code__panel:not([hidden]) code');
    const text = $$('.ln', panel).map(l => l.textContent).join('\n').trim();
    try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
    catch (e) { btn.textContent = 'Ctrl+C'; }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  });
})();

/* ---------- Hero A: copy the SSH command ---------- */
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) {}
  b.classList.add('is-copied');
  setTimeout(() => b.classList.remove('is-copied'), 1500);
}));

/* ---------- Hero A: grid of light blocks, some with a blinking server light ---------- */
(function blocks() {
  const box = $('[data-blocks]');
  if (!box) return;
  const COLS = 6, ROWS = 8;
  // Each row: [startCol, spanCols, reversed?]. Hand-placed so the pattern reads as a rack, not noise.
  const LAYOUT = [[3, 1], [4, 2], [1, 1, 1], [3, 3], [2, 1], [4, 1], [0, 2, 1], [3, 2], [5, 1], [2, 2], [4, 2, 1], [1, 1], [3, 1], [4, 2]];
  const rows = [[0, 1], [2], [3, 4], [5], [6, 7], [8, 9], [10], [11, 12, 13]];
  let html = '';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) html += '<div class="cell"></div>';
  box.innerHTML = html;
  const cells = $$('.cell', box);
  rows.forEach((ids, r) => ids.forEach(id => {
    const [c, span, rev] = LAYOUT[id];
    const cell = cells[r * COLS + c];
    const b = document.createElement('span');
    b.className = 'blk' + (rev ? ' blk--rev' : '');
    b.style.width = 'calc(' + span * 100 + '% + ' + (span - 1) + 'px)';
    b.style.setProperty('--d', (6 + (id % 4) * 1.7).toFixed(1) + 's');
    b.style.setProperty('--delay', (-(id * 1.37) % 7).toFixed(2) + 's');
    if (id % 3 === 0) { const led = document.createElement('i'); led.style.setProperty('--ld', (id * .23).toFixed(2) + 's'); b.appendChild(led); }
    cell.appendChild(b);
  }));
})();

/* ---------- Hero C: deploy console cycles through real plans ---------- */
(function consoleCard() {
  const box = $('[data-console]');
  if (!box || REDUCED) return;
  const pick = [['AI-Ready VPS', 12], ['Instant USA', 7], ['Windows VPS', 1], ['macOS VPS', 1], ['SSD VPS', 3]];
  const OS = ['Ubuntu 24.04', 'Debian 12', 'Windows Server 2022', 'macOS', 'AlmaLinux 9'];
  const plans = pick.map(([l, i]) => { const f = PLAN_FAMILIES.find(x => x.label === l); return f && f.plans[i]; }).filter(Boolean);
  const el = k => $('[data-c-' + k + ']', box);
  let i = 0;
  const show = () => {
    const p = plans[i];
    el('plan').textContent = p[0];
    el('spec').textContent = String(p[2]).replace(/^(\d+)$/, '$1 vCores') + ' · ' + p[3] + ' · ' + p[4].split(' / ')[0];
    el('os').textContent = OS[i % OS.length];
    el('price').textContent = gbp(p[6]) + '/mo';
    el('state').textContent = 'Provisioning'; el('state').classList.remove('is-ok');
    setTimeout(() => { el('state').textContent = 'Running'; el('state').classList.add('is-ok'); }, 4200);
    i = (i + 1) % plans.length;
  };
  show(); setInterval(show, 6000);
})();

/* ---------- Virtual machines box: OS tabs cycle ---------- */
(function osTerm() {
  const box = $('[data-osterm]');
  if (!box || REDUCED) return;
  const tabs = $$('.os em', box);
  const name = $('[data-vm-name]', box), spec = $('[data-vm-spec]', box);
  const OS = [['Platinum Berg', '6 vCores · 32 GB · 500 GB SSD'], ['Winberg x8', '4 vCPU · 8 GB · 60 GB NVMe'], ['Mac VPS X16', '4 cores · 16 GB · 100 GB NVMe']];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % OS.length;
    tabs.forEach((t, k) => t.classList.toggle('is-on', k === i));
    [name.textContent, spec.textContent] = OS[i];
  }, 3000);
})();

/* ---------- Pricing: families, featured plan, plan list ---------- */
(function pricing() {
  const tabsEl = $('#pricingTabs'), feat = $('#pricingFeat'), list = $('#pricingList'), note = $('#pricingNote');
  if (!tabsEl) return;
  const ICON = { 'AI-Ready VPS': 'a-ai', 'SSD VPS': 'a-cloud', 'Windows VPS': 'a-win', 'macOS VPS': 'a-apple', 'Dedicated': 'a-srv', 'Instant USA': 'a-term' };
  const MAX_ROWS = 7;
  // The featured column shows the middle plan of the family: good value, not the cheapest.
  const featuredIndex = fam => Math.floor((fam.plans.length - 1) / 2);
  const mascot = '<div class="mascot" aria-hidden="true"><svg viewBox="0 0 160 160">' +
    '<g fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round">' +
    [0, 1, 2].map(k => { const y = 54 + k * 26; return '<path d="M30 ' + y + ' L80 ' + (y - 24) + ' L130 ' + y + ' L80 ' + (y + 24) + ' Z" fill="#0A2B5C"/><path d="M30 ' + y + ' V' + (y + 18) + ' L80 ' + (y + 42) + ' V' + (y + 24) + 'M130 ' + y + ' V' + (y + 18) + ' L80 ' + (y + 42) + '" fill="#0B3A75"/>'; }).reverse().join('') +
    '</g>' +
    [0, 1, 2].map(k => { const y = 54 + k * 26; return [0, 1, 2, 3].map(j => { const x = 38 + j * 9, yy = y + 7 + (x - 30) * .48; return '<path class="m-led" d="M' + x + ' ' + yy.toFixed(1) + 'l5 2.4v3l-5-2.4z" fill="' + (j === 3 ? '#7CF0C8' : '#22D3EE') + '"/>'; }).join(''); }).join('') +
    '<circle cx="80" cy="30" r="5" fill="#22D3EE"><animate attributeName="opacity" values="1;.3;1" dur="2.4s" repeatCount="indefinite"/></circle>' +
    '</svg></div>';
  let fam = PLAN_FAMILIES[0];

  const showPlan = (p, f) => {
    const [name, cpu, cores, ram, disk, bw, price, slug, , setup] = p;
    feat.innerHTML = mascot +
      '<p class="ph__fam">' + esc(f.label) + '</p>' +
      '<p class="ph__name">' + esc(name) + '</p>' +
      '<p class="ph__price">' + gbp(price) + '<small>/mo</small></p>' +
      '<div class="ph__specs"><span>' + esc(cpu) + ' · ' + esc(cores) + ' ' + esc(f.cols[2]) + '</span><span>' + esc(ram) + ' RAM · ' + esc(disk) + '</span>' +
      (setup ? '<span>+ ' + gbp(setup) + ' one-off setup</span>' : '') + '</div>' +
      '<a class="btn btn--sm" href="' + STORE + f.category + '/' + slug + '"><span>Order now</span><span class="btn__arr"><svg width="12" height="12"><use href="#i-arrow"/></svg></span></a>';
    $$('.prow', list).forEach(r => r.classList.toggle('is-on', r.dataset.slug === slug));
  };

  const render = f => {
    fam = f;
    const shown = f.plans.slice(0, MAX_ROWS);
    list.innerHTML = shown.map(p => '<li><button type="button" class="prow" data-slug="' + esc(p[7]) + '"><b>' + esc(p[0]) + '</b><span>' + gbp(p[6]) + '/mo</span></button></li>').join('') +
      (f.plans.length > MAX_ROWS ? '<li class="price__more">+ ' + (f.plans.length - MAX_ROWS) + ' more · <a href="' + STORE + f.category + '">see all</a></li>' : '');
    $$('.prow', list).forEach((r, k) => {
      r.addEventListener('click', () => showPlan(shown[k], f));
      r.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) showPlan(shown[k], f); });
    });
    note.innerHTML = f.note;
    showPlan(f.plans[Math.min(featuredIndex(f), shown.length - 1)], f);
  };

  const tabs = PLAN_FAMILIES.map((f, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pfam' + (i === 0 ? ' is-on' : '');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(i === 0));
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = '<svg><use href="#' + (ICON[f.label] || 'a-srv') + '"/></svg>' + esc(f.label);
    b.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-on'); t.setAttribute('aria-selected', 'false'); t.tabIndex = -1; });
      b.classList.add('is-on'); b.setAttribute('aria-selected', 'true'); b.tabIndex = 0;
      render(f);
    });
    b.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) { e.preventDefault(); const n = tabs[(i + step + tabs.length) % tabs.length]; n.click(); n.focus(); }
    });
    tabsEl.appendChild(b);
    return b;
  });
  render(fam);
})();

/* ---------- Third-party badges: hide cleanly if the remote image fails ---------- */
$$('img[src^="https://hostadvice.com/"]').forEach(img => img.addEventListener('error', () => { img.style.display = 'none'; }));

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Reveal on scroll + chart bars ---------- */
(function reveal() {
  const els = $$('.sec__head, .box, .price, .story, .stat, .read, .game, .faq__list, .code, .steps li, .cta__title');
  const charts = $$('.chart');
  if (!('IntersectionObserver' in window) || REDUCED) { charts.forEach(c => c.classList.add('in-view')); return; }
  els.forEach(e => e.classList.add('rv'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.concat(charts).forEach(e => io.observe(e));
})();

/* ---------- Network globe: dotted, rotating, with office pins and a link arc ---------- */
(function globe() {
  const canvas = $('#globe');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');

  // Coarse continent outlines [lon, lat]; enough to read as a world map in dots.
  const LAND = [
    [[-168,66],[-162,70],[-140,70],[-120,72],[-95,72],[-80,74],[-62,66],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,22],[-92,18],[-87,21],[-88,15],[-83,9],[-78,8],[-80,7],[-86,12],[-92,14],[-105,20],[-110,23],[-115,30],[-118,34],[-124,40],[-124,48],[-132,55],[-140,60],[-152,58],[-165,60]],
    [[-55,60],[-44,60],[-20,70],[-18,80],[-40,83],[-65,80],[-72,77],[-55,70]],
    [[-78,8],[-72,12],[-62,10],[-52,5],[-35,-5],[-38,-13],[-41,-22],[-48,-26],[-58,-35],[-63,-41],[-66,-47],[-69,-52],[-74,-52],[-74,-44],[-72,-30],[-71,-18],[-76,-14],[-81,-5],[-80,0],[-77,4]],
    [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[8,57],[5,62],[12,66],[18,70],[28,71],[40,68],[44,66],[60,68],[60,55],[50,46],[40,46],[36,42],[29,41],[26,40],[23,36],[20,40],[16,38],[12,44],[7,44],[3,43],[-1,37],[-6,36]],
    [[-5,50],[1,51],[2,53],[-2,57],[-4,59],[-6,58],[-5,55],[-3,54],[-5,52]],
    [[-17,21],[-17,14],[-12,7],[-5,5],[5,5],[9,4],[10,-2],[12,-6],[13,-12],[12,-18],[15,-27],[18,-34],[22,-34],[27,-33],[32,-29],[35,-24],[35,-18],[40,-15],[40,-10],[39,-5],[42,0],[48,5],[51,11],[44,11],[43,13],[38,18],[35,24],[32,31],[25,32],[20,31],[11,33],[10,37],[3,37],[-2,35],[-6,35],[-10,30],[-13,27]],
    [[26,40],[36,36],[35,32],[34,28],[39,21],[43,13],[45,13],[52,16],[57,19],[59,22],[56,26],[52,24],[50,27],[48,30],[56,27],[62,25],[67,24],[72,21],[73,16],[77,8],[80,15],[87,21],[92,22],[94,16],[98,16],[98,8],[103,1],[104,10],[109,12],[108,21],[115,23],[120,27],[122,31],[119,35],[122,40],[126,38],[127,35],[129,35],[130,43],[140,48],[142,53],[137,54],[140,58],[155,59],[163,60],[178,64],[180,68],[170,70],[150,71],[140,73],[120,73],[110,77],[100,78],[80,73],[70,73],[60,70],[60,55],[50,46],[44,42],[40,41],[29,41]],
    [[130,31],[135,34],[140,36],[141,41],[145,44],[141,45],[139,39],[133,34]],
    [[114,-22],[114,-34],[118,-35],[124,-34],[131,-31],[138,-35],[141,-38],[147,-38],[150,-37],[153,-31],[153,-25],[146,-19],[142,-11],[136,-12],[136,-15],[130,-12],[125,-14],[121,-19]],
    [[109,1],[117,7],[119,5],[118,1],[116,-4],[110,-3]],
    [[95,5],[98,4],[106,-6],[102,-5]],
    [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
    [[166,-46],[172,-41],[174,-37],[178,-38],[174,-41],[170,-46]]
  ];
  const inPoly = (x, y, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };

  // Evenly spaced dots on land (3D unit vectors).
  const D2R = Math.PI / 180;
  const toVec = (lon, lat) => [Math.cos(lat * D2R) * Math.sin(lon * D2R), Math.sin(lat * D2R), Math.cos(lat * D2R) * Math.cos(lon * D2R)];
  const dots = [];
  const STEP = 1.6;
  for (let lat = -58; lat <= 82; lat += STEP) {
    const lonStep = STEP / Math.max(Math.cos(lat * D2R), 0.2);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (LAND.some(p => inPoly(lon, lat, p))) dots.push(toVec(lon, lat));
    }
  }

  const PINS = [
    { v: toVec(-90.2, 38.6) },   // St. Louis, MO
    { v: toVec(55.5, 25.4) }     // Ajman, UAE
  ];
  // Customer cities the traffic flows to (illustrative, not data-centre locations).
  const CITIES = [
    [-0.1, 51.5], [8.7, 50.1], [103.8, 1.35], [151.2, -33.9], [-46.6, -23.5], [-79.4, 43.7], [3.4, 6.5], [72.9, 19.1],
    [139.7, 35.7], [67.0, 24.9], [-99.1, 19.4], [-122.4, 37.8], [-74.0, 40.7], [28.0, -26.2], [31.2, 30.0], [37.6, 55.8],
    [2.35, 48.9], [121.5, 31.2], [-58.4, -34.6], [18.1, 59.3], [-87.6, 41.9], [-95.4, 29.8], [-118.2, 34.1], [-80.2, 25.8],
    [-43.2, -22.9], [-70.6, -33.4], [-77.0, -12.0], [4.9, 52.4], [12.5, 41.9], [-3.7, 40.4], [21.0, 52.2], [28.9, 41.0],
    [46.7, 24.7], [51.5, 25.3], [74.3, 31.5], [77.2, 28.6], [90.4, 23.8], [100.5, 13.8], [106.8, -6.2], [114.2, 22.3],
    [126.9, 37.6], [144.9, -37.8], [174.8, -36.8], [36.8, -1.3], [-6.3, 53.3], [-123.1, 49.3], [-111.9, 40.8], [55.3, 25.3]
  ];
  const DEST = CITIES.map(([lon, lat]) => ({ v: toVec(lon, lat), office: lon > -30 ? 1 : 0 }));

  // Great-circle arc, lifted off the surface (higher for longer routes).
  const buildArc = (a, b) => {
    const pts = [];
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const om = Math.acos(Math.min(1, Math.max(-1, dot)));
    const N = Math.max(24, Math.round(om * 40));
    const h = Math.min(0.2, 0.05 + om * 0.07);
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om);
      const lift = 1 + Math.sin(Math.PI * t) * h;
      pts.push([(a[0] * s1 + b[0] * s2) * lift, (a[1] * s1 + b[1] * s2) * lift, (a[2] * s1 + b[2] * s2) * lift]);
    }
    return pts;
  };
  // Office-to-office link, office-to-customer routes, plus customer-to-customer traffic so the globe feels busy.
  const ARCS = [{ pts: buildArc(PINS[0].v, PINS[1].v), phase: 0, speed: 1, main: true }]
    .concat(DEST.map((d, i) => ({ pts: buildArc(PINS[d.office].v, d.v), phase: (i * 0.37) % 1, speed: 0.6 + (i % 5) * 0.14 })))
    .concat(Array.from({ length: 34 }, (_, i) => {
      const a = DEST[(i * 7) % DEST.length], b = DEST[(i * 13 + 5) % DEST.length];
      return a === b ? null : { pts: buildArc(a.v, b.v), phase: (i * 0.29) % 1, speed: 0.5 + (i % 4) * 0.18, faint: true };
    }).filter(Boolean));

  const TILT = 0.38;                 // lean the north pole towards the viewer
  const cT = Math.cos(TILT), sT = Math.sin(TILT);
  let rot = 17 * D2R;                // start with the Atlantic, both offices in view
  let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;

  const project = (v, cR, sR) => {
    const x = v[0] * cR + v[2] * sR;
    const z0 = -v[0] * sR + v[2] * cR;
    const y = v[1] * cT - z0 * sT;
    const z = v[1] * sT + z0 * cT;
    return [cx + R * x, cy - R * y, z];
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = W < 600;
    R = small ? W * 0.5 : Math.min(W * 0.34, 420);
    cx = W / 2;
    cy = small ? H * 0.24 + R : H * 0.4 + R;              // large globe rising from the bottom, like the reference
    draw(performance.now());
  };

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const cR = Math.cos(rot), sR = Math.sin(rot);

    // atmosphere glow + sphere body
    const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.18);
    glow.addColorStop(0, 'rgba(33,184,213,0.28)'); glow.addColorStop(1, 'rgba(33,184,213,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill();
    const body = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.55, R * 0.1, cx, cy, R);
    body.addColorStop(0, '#0E2A45'); body.addColorStop(1, '#050E19');
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(33,184,213,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();

    // land dots, brighter towards the viewer
    for (let i = 0; i < dots.length; i++) {
      const [x, y, z] = project(dots[i], cR, sR);
      if (z <= 0.02 || y > H + 4) continue;
      ctx.fillStyle = 'rgba(124,212,232,' + (0.18 + 0.72 * z).toFixed(3) + ')';
      const s = 1 + z * 1.1;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }

    // destination dots
    DEST.forEach(d => {
      const [x, y, z] = project(d.v, cR, sR);
      if (z <= 0.02) return;
      ctx.fillStyle = 'rgba(160,232,246,' + (0.35 + 0.6 * z).toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
      const k = (((now / 2400) + d.v[0] * 3) % 1 + 1) % 1;
      ctx.strokeStyle = 'rgba(160,232,246,' + (0.4 * (1 - k) * z).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, 2 + k * 9, 0, Math.PI * 2); ctx.stroke();
    });

    // arcs, each with a travelling highlight
    ARCS.forEach(a => {
      const pts = a.pts.map(v => project(v, cR, sR));
      ctx.lineWidth = a.main ? 1.6 : 1;
      ctx.strokeStyle = a.main ? 'rgba(33,184,213,0.45)' : a.faint ? 'rgba(107,140,255,0.12)' : 'rgba(33,184,213,0.18)';
      ctx.beginPath();
      let pen = false;
      pts.forEach(([x, y, z]) => { if (z > -0.05) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false; });
      ctx.stroke();
      const n = pts.length, tail = Math.max(8, Math.round(n * 0.22));
      const head = Math.floor((((now / 3200) * a.speed + a.phase) % 1) * (n + tail)) - tail;
      for (let i = Math.max(0, head); i < Math.min(n, head + tail); i++) {
        const [x, y, z] = pts[i];
        if (z <= -0.05) continue;
        ctx.fillStyle = (a.faint ? 'rgba(160,180,255,' : 'rgba(160,232,246,') + ((i - head) / tail).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(x, y, a.main ? 1.8 : 1.3, 0, Math.PI * 2); ctx.fill();
      }
    });

    // office pins with a pulse
    const pulse = (now / 1600) % 1;
    PINS.forEach(p => {
      const [x, y, z] = project(p.v, cR, sR);
      if (z <= 0) return;
      ctx.fillStyle = 'rgba(33,184,213,' + (0.45 * (1 - pulse)).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, 6 + pulse * 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#21B8D5';
      ctx.shadowColor = 'rgba(33,184,213,0.9)'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    });
  }

  let raf = 0, last = 0, visible = false;
  const loop = now => {
    const dt = last ? Math.min(now - last, 64) : 16;
    last = now;
    rot += dt * 0.00007;             // about 4 degrees a second
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!raf && !REDUCED) { last = 0; raf = requestAnimationFrame(loop); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(canvas);
  } else start();
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : visible && start(); });
})();
