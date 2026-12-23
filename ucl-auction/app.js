(function () {
  'use strict';
  const U = window.UCL;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const framed = window.top !== window;
  const stageOnly = location.hash === '#stage';      // second window for the projector
  const cap = (t) => U.PLAYERS[t].name;              // the first three players are the captains
  const money = (kind, n) => (kind === 'pkr' ? 'Rs. ' + n.toLocaleString('en') : n + ' points');
  document.body.classList.toggle('stage-only', stageOnly);

  /* Saved in this browser after every action, so a refresh loses nothing */
  const KEY = 'ucl-auction-v1', PHOTO_KEY = 'ucl-photos-v1', MUTE_KEY = 'ucl-mute';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  let history = load(KEY, null);
  if (!Array.isArray(history) || !history.length || history[0].v !== 1) history = [U.create()];
  let photos = load(PHOTO_KEY, {});
  let muted = load(MUTE_KEY, false);
  let busy = false, warned = false;
  const now = () => history[history.length - 1];

  function store() {
    if (!save(KEY, history) && !warned) { warned = true; toast('This browser is not saving the auction. Do not close or refresh the page'); }
  }
  function go(type, args) {
    if (busy || stageOnly) return;
    let next;
    try { next = U.act(now(), type, args); } catch (e) { toast(e.message); return; }
    const prev = now();
    // Setup edits replace the first state, so Undo only steps through the auction itself
    if (prev.phase === 'lobby' && type !== 'start') history = [next];
    else history.push(next);
    store();
    sound(type, next);
    show(prev);
  }
  function undo() {
    if (busy || stageOnly || history.length < 2) return;
    const prev = history.pop();
    store(); show(prev, true);
    toast('Last step undone');
  }

  /* Sound: a knock for each bid, a heavier one for the hammer */
  let audio;
  function knock(freq, len, vol, at) {
    const t = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq / 3, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
  }
  function sound(type, s) {
    if (muted || !['bid', 'call'].includes(type)) return;
    try {
      audio = audio || new AudioContext();
      audio.resume();
      if (type === 'bid') knock(620, .09, .3, 0);
      else if (s.phase === 'sold') { knock(240, .3, .8, 0); knock(900, .06, .3, .02); knock(1300, .07, .2, .12); }
      else knock(300, .16, .5, 0);
    } catch { /* no audio on this device */ }
  }

  /* Photo, or the back of a shirt when there is none */
  const src = (id) => photos[id] || (window.UCL_PHOTOS || {})[id];
  function pic(id) {
    const p = U.byId[id];
    if (src(id)) return `<div class="pic"><img src="${esc(src(id))}" alt="${esc(p.name)}"></div>`;
    const words = p.name.split(' '), last = words[words.length - 1];
    const w = Math.min(104, last.length * 17);
    return `<div class="pic"><svg viewBox="-14 34 268 266" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${esc(p.name)}, no photo yet">
      <path d="M84 62 38 82C22 90 15 104 10 124L-6 196l45 14 15-44v134h132V166l15 44 45-14-16-72c-5-20-12-34-28-42l-46-20c-9 12-22 17-36 17s-27-5-36-17z" fill="#14171a"/>
      <path d="M84 62c9 12 22 17 36 17s27-5 36-17l-7-4c-7 9-17 13-29 13s-22-4-29-13z" fill="#fff"/>
      <path d="M-3 183 42 197l-3 13-45-14zM243 183l-45 14 3 13 45-14z" fill="#fff"/>
      <text x="120" y="142" text-anchor="middle" fill="#fff" font-family="SofiaX,Arial Narrow,sans-serif" font-weight="600" font-size="46" textLength="${w}" lengthAdjust="spacingAndGlyphs">${esc(last)}</text></svg></div>`;
  }

  /* ---------- Screens ---------- */
  function lineup(s) {
    const pick = s.phase === 'pick';
    const signed = s.teams.filter((_, t) => U.signing(s, t)).length;
    const waiting = s.teams.filter((_, t) => !U.signing(s, t));
    const tile = (p) => {
      const c = p.captain, w = s.won[p.id];
      const cls = 'tile ' + (c !== undefined ? 'k-' + c : w ? 'k-' + w.team : 'k-' + p.cat);
      const line = c !== undefined ? esc(s.teams[c]) + ' captain' : w ? esc(s.teams[w.team]) + ', ' + money(w.kind, w.price) : U.LABEL[p.cat];
      const body = `${pic(p.id)}<span class="cap"><b>${esc(p.name)}</b><small>${line}</small></span>`;
      if (pick) {
        const off = c !== undefined || w || stageOnly;
        return `<button class="${cls}" data-do="nominate" data-player="${p.id}" ${off ? 'disabled' : ''}>${body}</button>`;
      }
      return `<label class="${cls}">${body}<span class="add">${src(p.id) ? 'Change photo' : 'Add photo'}</span><input class="sr" type="file" accept="image/*" data-photo="${p.id}" aria-label="Photo of ${esc(p.name)}"></label>`;
    };
    const head = pick
      ? `<div><h1>Direct signings</h1><p>Choose who goes up. Bids are in rupees from Rs. 10 and never touch the points purse. ${waiting.length === 1 ? esc(waiting[0]) + ' still needs a signing' : waiting.length + ' teams still need a signing'}</p></div>`
      : `<div><h1>University Cricket League</h1><p>Fifteen players, three teams, 100 points each. Select a player to change their photo</p></div>
         <div class="fields">${s.teams.map((n, t) => `<label>${esc(cap(t))}’s team<input class="tm c${t}" data-k="tm${t}" data-team="${t}" value="${esc(n)}" maxlength="24" autocomplete="off"></label>`).join('')}
         <label>Rupee step<input data-k="step" data-step value="${s.pkrStep}" inputmode="numeric" autocomplete="off"></label></div>`;
    const last = pick
      ? `<div class="go"><b>${signed} of 3 signed</b><span>One direct signing per team</span></div>`
      : `<button class="go" data-do="start" data-k="go"><b>Start the auction</b><span>Direct signings first, then points</span></button>`;
    return `<div class="lineup"><div class="head">${head}</div><div class="wall">${U.PLAYERS.map(tile).join('')}${last}</div></div>`;
  }

  function draw(s) {
    const ids = U.upNext(s), c = U.byId[ids[0]].cat, one = ids.length === 1;
    return `<div class="draw"><div class="txt enter"><h1>${U.LABEL[c]}</h1>
      <p>${s.round > 1 ? 'Round ' + s.round + ', players who went unsold. ' : ''}Bidding opens at ${U.BASE[c]} points. ${one ? 'One player left in this category' : ids.length + ' players, one comes out at random'}</p>
      ${stageOnly ? '' : '<div><button class="btn" data-do="draw" data-k="primary">Bring out the player<kbd>Enter</kbd></button></div>'}</div>
      <div class="cands">${ids.map((id) => `<div class="cand" data-id="${id}">${pic(id)}${src(id) ? `<b>${esc(U.byId[id].name)}</b>` : ''}</div>`).join('')}</div></div>`;
  }

  const WICKET = `<svg class="wicket" id="wicket" data-calls="0" viewBox="20 0 80 150" aria-hidden="true" fill="currentColor">
    <g class="s1"><rect x="22" y="20" width="12" height="128" rx="5"/></g><g class="s2"><rect x="54" y="20" width="12" height="128" rx="5"/></g><g class="s3"><rect x="86" y="20" width="12" height="128" rx="5"/></g>
    <g class="bail b1"><rect x="23" y="9" width="35" height="8" rx="4"/></g><g class="bail b2"><rect x="62" y="9" width="35" height="8" rx="4"/></g></svg>`;
  function lot(s) {
    const p = U.byId[s.lot.player];
    return `<div class="lot">${pic(p.id)}<div class="info enter"><p class="meta" id="meta"></p>
      <h1 class="name">${esc(p.name)}</h1>
      <div class="mid">${WICKET}<div class="plates" id="plates"></div><div class="who" id="who"></div></div>
      <div class="act" id="act"></div></div></div>`;
  }
  let shown = '';
  function patchLot(s) {
    const L = s.lot, p = U.byId[L.player], b = U.top(s), pkr = L.kind === 'pkr';
    const amount = b ? b.amount : L.open;
    $('meta').textContent = pkr ? `Direct signing, ${U.LABEL[p.cat]} player` : `${U.LABEL[p.cat]}, player ${L.n}${s.round > 1 ? ', round ' + s.round : ' of 9'}`;
    $('wicket').dataset.calls = L.calls;
    const chars = [...String(amount)], old = [...shown];
    $('plates').innerHTML = (pkr ? '<span class="plate rs">Rs</span>' : '') +
      chars.map((d, i) => `<span class="plate${old.length !== chars.length || old[i] !== d ? ' hang' : ''}">${d}</span>`).join('');
    shown = String(amount);

    const chip = (t) => `<b class="chip c${t}">${esc(s.teams[t])}</b>`;
    const trail = L.bids.slice(-4, -1).reverse().map((x) => `${esc(s.teams[x.team])} ${x.amount}`).join(', ');
    let who;
    if (s.phase === 'sold') who = `<b>Sold to ${esc(s.teams[b.team])}</b>for ${money(L.kind, b.amount)}`;
    else if (s.phase === 'unsold') who = `<b>Unsold</b>${pkr ? 'Goes back to the pool' : 'Comes back in the next round'}`;
    else if (b) who = `${chip(b.team)}${trail ? `<p class="hist">Before that: ${trail}</p>` : `<p class="hist">Opening bid</p>`}`;
    else who = `<b>Opening price</b>${L.ruled ? 'Organizer’s ruling, list price is ' + U.BASE[p.cat] : pkr ? 'Raises of at least Rs. ' + s.pkrStep : 'Bids go up in 5s'}`;
    $('who').innerHTML = who;

    const btn = (d, t, k, q) => `<button class="btn${q ? ' quiet' : ''}" data-do="${d}" ${q ? '' : 'data-k="primary"'}>${t}<kbd>${k}</kbd></button>`;
    let act = '';
    if (s.phase === 'sold' || s.phase === 'unsold') act = btn('next', 'Continue', 'Enter');
    else if (b) {
      act = btn('call', ['Going once', 'Going twice', 'Sold'][L.calls], 'Enter');
      if (U.wouldStrand(s)) act += `<p class="note">At ${b.amount}, the players left can no longer all be bought at list price. The sale is still valid</p>`;
    } else {
      const stuck = !pkr && !U.anyoneCanOpen(s);
      if (stuck && s.round > 1) act = btn('rule', 'Open at 10 by ruling', 'R') + '<p class="note">No team can afford the list price. The organizer can open at 10 so every squad reaches five</p>';
      else act = btn('pass', 'Mark unsold', 'X', true) + (stuck ? '<p class="note">No team can afford the opening price</p>' : '<p class="note">Waiting for the first bid</p>');
    }
    $('act').innerHTML = act;
  }

  function squad(s, t) {
    const sg = U.signing(s, t), pts = U.wins(s, t, 'pts');
    const li = (r) => `<li>${esc(U.byId[r.player].name)}<span>${r.kind === 'pkr' ? 'Rs. ' + r.price.toLocaleString('en') : r.price + ' pts'}</span></li>`;
    return `<li>${esc(cap(t).split(' ').pop())}<span>Captain</span></li>` + (sg ? li(sg) : '<li class="open">Signing<span>Rupees</span></li>') +
      pts.map(li).join('') + '<li class="open">Open<span>Points</span></li>'.repeat(U.SLOTS - pts.length);
  }
  function teams(s) {
    const box = $('teams'), on = !['lobby', 'pick', 'done'].includes(s.phase);
    box.hidden = !on; box.style.display = on ? '' : 'none';
    if (!on) return;
    if (!box.children.length) box.innerHTML = [0, 1, 2].map((t) => `<article class="team c${t}"></article>`).join('');
    const b = s.phase === 'bid' ? U.top(s) : null, pkr = s.lot && s.lot.kind === 'pkr';
    [...box.children].forEach((el, t) => {
      const lead = b && b.team === t, purse = U.purse(s, t), keep = U.slots(s, t) ? 10 * (U.slots(s, t) - 1) : 0;
      const live = lead && !pkr ? b.amount : 0;
      el.classList.toggle('lead', !!lead);
      const ticks = Array.from({ length: 20 }, (_, i) => {
        const v = (i + 1) * 5;
        return `<i class="${v > purse ? 'gone' : v <= keep ? 'kept' : v > purse - live ? 'bid' : ''}"></i>`;
      }).join('');
      let jump = '';
      if (s.phase === 'bid' && !stageOnly) {
        const n = U.nextAmount(s), why = U.refuse(s, t, n), raise = pkr ? [s.pkrStep * 5, s.pkrStep * 10] : [5, 10];
        const label = why ? esc(lead ? 'Leading at ' + (pkr ? 'Rs. ' : '') + b.amount.toLocaleString('en') : why) : 'Bid ' + (pkr ? 'Rs. ' : '') + n.toLocaleString('en');
        jump = `<div class="jump"><button class="main" data-do="bid" data-k="b${t}" data-team="${t}" data-amount="${n}" ${why ? 'disabled' : ''}>${label}<kbd>${t + 1}</kbd></button>` +
          raise.map((r) => `<button data-do="bid" data-k="b${t}-${r}" data-team="${t}" data-amount="${n + r}" ${U.refuse(s, t, n + r) ? 'disabled' : ''} aria-label="${esc(s.teams[t])} bid ${n + r}">${(n + r).toLocaleString('en')}</button>`).join('') +
          (pkr ? `<form data-team="${t}"><input name="amount" data-k="a${t}" inputmode="numeric" placeholder="Rs." autocomplete="off" aria-label="${esc(s.teams[t])}, other amount in rupees" ${why ? 'disabled' : ''}></form>` : '') + '</div>';
      }
      const lim = pkr ? 'Rupee bids do not touch these points' : !U.slots(s, t) ? 'Squad complete' : keep ? `Can bid up to ${U.maxBid(s, t)}, ${keep} held for open places` : `Can bid up to ${U.maxBid(s, t)}`;
      el.innerHTML = `<div class="top"><div><h2>${esc(s.teams[t])}</h2><p class="cap2">${esc(cap(t))}, captain</p></div><p class="left"><b>${purse}</b>points left</p></div>
        <div class="purse" aria-hidden="true">${ticks}</div><p class="lim">${lim}</p><ul class="squad">${squad(s, t)}</ul>${jump}`;
    });
  }

  function done(s) {
    return `<div class="done">${s.teams.map((n, t) => {
      const sg = U.signing(s, t), rows = [{ id: U.PLAYERS[t].id, line: 'Captain' }, { id: sg.player, line: 'Signed for ' + money('pkr', sg.price) }]
        .concat(U.wins(s, t, 'pts').map((r) => ({ id: r.player, line: r.price + ' points' })));
      return `<section class="final c${t}"><header><h2>${esc(n)}</h2><p>${100 - U.purse(s, t)} points spent<br>${U.purse(s, t)} left</p></header>
        <ul class="five">${rows.map((r) => `<li>${pic(r.id)}<div><b>${esc(U.byId[r.id].name)}</b><small>${r.line}</small></div></li>`).join('')}</ul></section>`;
    }).join('')}<div class="endbar"><ol><li>Match 1: ${esc(s.teams[0])} v ${esc(s.teams[1])}</li><li>Match 2: ${esc(s.teams[1])} v ${esc(s.teams[2])}</li><li>Match 3: ${esc(s.teams[0])} v ${esc(s.teams[2])}</li><li>Final: 1st v 2nd</li></ol>
      ${stageOnly ? '' : '<button class="btn" data-do="copy" data-k="primary">Copy results</button>' + (framed ? '' : '<button class="btn quiet" data-do="csv">Download CSV</button>')}</div></div>`;
  }

  function order(s) {
    let html = '';
    const li = (list) => `<ol>${list.map(([c, st]) => `<li class="${c} ${st}"></li>`).join('')}</ol>`;
    if (s.phase === 'lobby') html = '<span>Player auction 2026</span>';
    else if (s.phase === 'done') html = '<span>All 15 players placed</span>';
    else if (s.phase === 'pick' || (s.lot && s.lot.kind === 'pkr')) {
      const n = s.log.filter((r) => r.kind === 'pkr' && r.result === 'sold').length - (s.phase === 'sold' ? 1 : 0);
      html = li([0, 1, 2].map((i) => ['note', i < n ? 'done' : i === n ? 'now' : ''])) + '<span class="wide">Direct signings</span>';
    } else {
      const past = s.log.filter((r) => r.kind === 'pts' && r.round === s.round).map((r) => [U.byId[r.player].cat, 'done']);
      if (s.phase === 'sold' || s.phase === 'unsold') past[past.length - 1][1] = 'now';
      if (s.phase === 'bid') past.push([U.byId[s.lot.player].cat, 'now']);
      const rest = U.runningOrder(s).map((c, i) => [c, s.phase === 'draw' && !i ? 'now' : '']);
      const nx = s.phase === 'draw' ? '' : rest.length ? 'Next: ' + U.LABEL[rest[0][0]] : s.unsold.length ? 'Next: unsold players' : 'Last player';
      html = li(past.concat(rest)) + `<span class="wide">${nx}</span>`;
    }
    $('order').innerHTML = html;
  }
  function tools() {
    $('tools').innerHTML = `<button data-do="undo" ${history.length < 2 ? 'disabled' : ''}>Undo</button><button data-do="record">Record</button><button data-do="rules">Rules</button>
      <button data-do="mute" class="wide">${muted ? 'Sound off' : 'Sound on'}</button>${framed ? '' : '<button data-do="projector" class="wide">Projector window</button>'}
      ${document.documentElement.requestFullscreen ? '<button data-do="full" class="wide">Full screen</button>' : ''}<button data-do="restart">Start over</button>`;
  }

  /* ---------- Render ---------- */
  let screen = '';
  function field(s) {
    if (s.phase === 'lobby' || s.phase === 'pick' || s.phase === 'done') return 'paper';
    if (s.phase === 'draw') return U.byId[U.upNext(s)[0]].cat;
    if (s.phase === 'sold') return 't' + U.top(s).team;
    return s.lot.kind === 'pkr' ? 'note' : U.byId[s.lot.player].cat;
  }
  function render() {
    const s = now(), f = document.activeElement, k = f && f.dataset ? f.dataset.k : null;
    document.body.dataset.field = field(s);
    const key = s.lot ? 'lot' + s.lot.kind + s.lot.n : s.phase + s.log.length + (s.phase === 'lobby' ? JSON.stringify(Object.keys(photos)) : '');
    if (key !== screen) {
      screen = key; shown = '';
      $('main').innerHTML = s.lot ? lot(s) : s.phase === 'draw' ? draw(s) : s.phase === 'done' ? done(s) : lineup(s);
    }
    if (s.lot) patchLot(s);
    teams(s); order(s); tools();
    if (k) { const el = document.querySelector(`[data-k="${k}"]`); if (el && el !== document.activeElement) el.focus({ preventScroll: true }); }
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function show(prev, back) {
    const s = now();
    if (!back && prev && prev.phase === 'draw' && s.phase === 'bid') {
      const box = document.querySelector('.cands'), els = box ? [...box.children] : [];
      if (els.length > 1 && !calm) {
        busy = true;
        box.classList.add('spin');
        const goal = els.findIndex((e) => e.dataset.id === s.lot.player), steps = els.length * Math.ceil(9 / els.length) + goal;
        for (let i = 0; i <= steps; i++) {
          els.forEach((e, j) => e.classList.toggle('lit', j === i % els.length));
          await wait(70 + 260 * Math.pow(i / steps, 4));
        }
        await wait(420);
        busy = false;
      }
    }
    render();
    const L = now().lot, b = L && U.top(now()), n = now();
    if (L) $('say').textContent = n.phase === 'sold' ? `${U.byId[L.player].name} sold to ${n.teams[b.team]} for ${money(L.kind, b.amount)}`
      : n.phase === 'unsold' ? 'Unsold' : b ? `${n.teams[b.team]}, ${b.amount}${['', ', going once', ', going twice'][L.calls]}` : `${U.byId[L.player].name}, opens at ${L.open}`;
  }

  /* ---------- Record, rules, dialogs ---------- */
  function sheet(html, small) {
    const d = $('sheet');
    d.classList.toggle('small', !!small); d.innerHTML = html;
    if (!d.open) d.showModal();
  }
  const close = '<button class="btn quiet" data-do="close">Close</button>';
  function record() {
    const s = now(), sold = s.log.filter((r) => r.result === 'sold');
    const team = (t) => `<span class="dot c${t}"></span>${esc(s.teams[t])}`;
    const pk = sold.filter((r) => r.kind === 'pkr'), pt = sold.filter((r) => r.kind === 'pts');
    const none = (n) => `<tr><td colspan="${n}">Nothing sold yet</td></tr>`;
    sheet(`<div class="row"><h2 id="sheet-title">Auction record</h2>${close}</div>
      <h3>Direct signings</h3><table><tr><th>Player<th>Team<th>Rupees</tr>${pk.map((r) => `<tr><td>${esc(U.byId[r.player].name)}<td>${team(r.team)}<td>${r.price.toLocaleString('en')}</tr>`).join('') || none(3)}</table>
      <h3>Points auction</h3><table><tr><th>Player<th>Category<th>Team<th>Points</tr>${pt.map((r) => `<tr><td>${esc(U.byId[r.player].name)}<td>${U.LABEL[U.byId[r.player].cat]}${r.ruled ? ', by ruling' : ''}<td>${team(r.team)}<td>${r.price}</tr>`).join('') || none(4)}</table>
      <h3>Purses</h3><table><tr><th>Team<th>Spent<th>Left</tr>${s.teams.map((_, t) => `<tr><td>${team(t)}<td>${100 - U.purse(s, t)}<td>${U.purse(s, t)}</tr>`).join('')}</table>
      <p style="margin-top:24px"><button class="btn" data-do="copy">Copy results</button></p>`);
  }
  function rules() {
    sheet(`<div class="row"><h2 id="sheet-title">Rules</h2>${close}</div>
      <h3>Squads</h3><ul><li>Five players each: the captain, one direct signing and three from the points auction</li></ul>
      <h3>Direct signings</h3><ul><li>Bids are in rupees and open at Rs. 10. Each raise is at least Rs. ${now().pkrStep}</li><li>One per team. The amount is recorded separately and does not reduce the 100 points</li></ul>
      <h3>Points auction</h3><ul><li>Players come out Platinum, Gold, Silver, then Platinum again until everyone is sold</li><li>Opening prices are Platinum 30, Gold 15, Silver 10. Bids go up in 5s</li><li>A team must keep 10 points for every place it still has to fill after the current one</li><li>A player with no bid is unsold and comes back in the next round</li><li>If no team can afford a returning player at list price, the organizer can open that player at 10</li></ul>
      <h3>League</h3><ul><li>Win 2, tie 1 each, loss 0. The top two play the final, net run rate breaks ties</li></ul>
      <h3>Keys</h3><table><tr><th>Key<th>Action</tr><tr><td>1, 2, 3<td>Minimum bid for that team</tr><tr><td>Enter<td>Going once, going twice, sold, continue</tr><tr><td>X<td>Mark unsold</tr><tr><td>U<td>Undo</tr></table>`);
  }
  function resultsText() {
    const s = now(), out = ['University Cricket League, auction results', ''];
    s.teams.forEach((n, t) => {
      const sg = U.signing(s, t);
      out.push(`${n} (${U.purse(s, t)} points left)`, `- ${cap(t)}, captain`);
      if (sg) out.push(`- ${U.byId[sg.player].name}, direct signing, ${money('pkr', sg.price)}`);
      U.wins(s, t, 'pts').forEach((r) => out.push(`- ${U.byId[r.player].name}, ${U.LABEL[U.byId[r.player].cat]}, ${r.price} points${r.ruled ? ' (organizer ruling)' : ''}`));
      out.push('');
    });
    return out.join('\n').trim();
  }
  function csv() {
    const s = now(), q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const rows = [['Player', 'Category', 'Team', 'How', 'Points', 'PKR']];
    s.teams.forEach((n, t) => rows.push([cap(t), 'Silver', n, 'Captain', '', '']));
    s.log.filter((r) => r.result === 'sold').forEach((r) => rows.push([U.byId[r.player].name, U.LABEL[U.byId[r.player].cat], s.teams[r.team], r.kind === 'pkr' ? 'Direct signing' : 'Points auction', r.kind === 'pts' ? r.price : '', r.kind === 'pkr' ? r.price : '']));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' }));
    a.download = 'ucl-auction-results.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  let toastTimer;
  function toast(t) {
    const el = $('toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
  }
  async function addPhoto(id, file) {
    try {
      const url = URL.createObjectURL(file), img = new Image();
      img.src = url; await img.decode();
      const k = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = img.width * k; c.height = img.height * k;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      photos = { ...photos, [id]: c.toDataURL('image/jpeg', .82) };
      if (!save(PHOTO_KEY, photos)) toast('Photo added, but this browser has no room to save it');
      screen = ''; render();
    } catch { toast('That file is not a photo this browser can read'); }
  }

  /* ---------- Input ---------- */
  const doers = {
    draw() { const ids = U.upNext(now()); go('draw', { player: ids[Math.floor(Math.random() * ids.length)] }); },
    bid(d) { go('bid', { team: +d.team, amount: +d.amount }); },
    nominate(d) { go('nominate', { player: d.player }); },
    undo, record, rules, csv,
    close() { $('sheet').close(); },
    mute() { muted = !muted; save(MUTE_KEY, muted); tools(); },
    full() { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => toast('Full screen is not available here')); },
    projector() { if (!window.open(location.href.split('#')[0] + '#stage', 'ucl-stage')) toast('Allow pop-ups to open the projector window'); },
    async copy() { try { await navigator.clipboard.writeText(resultsText()); toast('Results copied'); } catch { toast('Copying is blocked in this browser'); } },
    restart() { sheet('<h2 id="sheet-title">Start over?</h2><p style="margin:12px 0 24px">Every bid and sale is cleared. Team names and photos stay</p><div class="row"><button class="btn quiet" data-do="close">Keep going</button><button class="btn" data-do="wipe">Clear the auction</button></div>', true); },
    wipe() {
      const s = now(), n = U.create();
      n.teams = s.teams; n.pkrStep = s.pkrStep; history = [n];
      store(); $('sheet').close(); screen = ''; render();
    },
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-do]');
    if (!b || b.disabled || busy) return;
    const d = b.dataset;
    if (doers[d.do]) doers[d.do](d); else go(d.do);
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.photo && t.files[0]) addPhoto(t.dataset.photo, t.files[0]);
    else if (t.dataset.team !== undefined && t.classList.contains('tm')) { go('rename', { team: +t.dataset.team, name: t.value }); screen = ''; setTimeout(render); }
    else if (t.dataset.step !== undefined) { go('pkrStep', { step: Number(t.value) }); t.value = now().pkrStep; }
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    go('bid', { team: +f.dataset.team, amount: Number(f.elements.amount.value.replace(/[,\s]/g, '') || NaN) });
  });
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || stageOnly || $('sheet').open || e.target.closest('input')) return;
    const s = now(), k = e.key.toLowerCase();
    if (k === 'enter') {
      if (e.target.closest('button')) return;
      const b = document.querySelector('#main .btn[data-k=primary]');
      if (b) { e.preventDefault(); b.click(); }
    } else if ('123'.includes(k) && s.phase === 'bid') go('bid', { team: +k - 1, amount: U.nextAmount(s) });
    else if (k === 'x' && s.phase === 'bid') go('pass');
    else if (k === 'r' && s.phase === 'bid' && s.round > 1 && !U.top(s)) go('rule');
    else if (k === 'u') undo();
  });
  /* The projector window follows the auctioneer's window */
  addEventListener('storage', (e) => {
    if (e.key === PHOTO_KEY) { photos = load(PHOTO_KEY, {}); screen = ''; render(); }
    if (e.key !== KEY || !e.newValue) return;
    const prev = now(), len = history.length;
    history = load(KEY, history);
    if (busy) return;
    if (now().phase === 'lobby') screen = '';
    show(prev, history.length < len);
  });
  render();
})();
