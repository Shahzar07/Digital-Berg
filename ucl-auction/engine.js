/* UCL auction rules. No DOM in here, so it can be tested with Node.
   Every action takes a state and returns a new one, or throws with a reason. */
(function (root) {
  'use strict';

  const PLAYERS = [
    { id: 'ali-raza', name: 'Ali Raza', cat: 'silver', captain: 0 },
    { id: 'anas-arif', name: 'Anas Arif', cat: 'silver', captain: 1 },
    { id: 'anas-zaman', name: 'Anas Zaman', cat: 'silver', captain: 2 },
    { id: 'haris', name: 'Haris', cat: 'platinum' },
    { id: 'hayan', name: 'Hayan', cat: 'platinum' },
    { id: 'rafay', name: 'Rafay', cat: 'platinum' },
    { id: 'shahzar', name: 'Shahzar', cat: 'platinum' },
    { id: 'konain', name: 'Konain', cat: 'platinum' },
    { id: 'basit', name: 'Molana Basit', cat: 'gold' },
    { id: 'aashib', name: 'Aashib', cat: 'gold' },
    { id: 'ahad', name: 'Ahad', cat: 'gold' },
    { id: 'hamid', name: 'Hamid', cat: 'gold' },
    { id: 'tehami', name: 'Tehami', cat: 'silver' },
    { id: 'ammar', name: 'Ammar', cat: 'silver' },
    { id: 'muazz', name: 'Muazz', cat: 'silver' },
  ];
  const CATS = ['platinum', 'gold', 'silver'];
  const LABEL = { platinum: 'Platinum', gold: 'Gold', silver: 'Silver' };
  const BASE = { platinum: 30, gold: 15, silver: 10 };
  const PURSE = 100, SLOTS = 4, STEP = 5, RESERVE = 10;

  const byId = Object.fromEntries(PLAYERS.map((p) => [p.id, p]));
  const fail = (why) => { throw new Error(why); };
  const clone = (s) => JSON.parse(JSON.stringify(s));

  function create() {
    return {
      v: 2, phase: 'lobby', teams: ['Team 1', 'Team 2', 'Team 3'],
      won: {}, lot: null, turn: 0, round: 1, queue: [], unsold: [], count: 0, log: [],
    };
  }

  /* Derived values */
  const wins = (s, t) => s.log.filter((r) => r.result === 'sold' && r.team === t);
  const purse = (s, t) => PURSE - wins(s, t).reduce((n, r) => n + r.price, 0);
  const slots = (s, t) => SLOTS - wins(s, t).length;
  /* Rule 4.6: keep 10 points back for every slot still open after this one */
  const maxBid = (s, t) => (slots(s, t) ? purse(s, t) - RESERVE * (slots(s, t) - 1) : 0);
  const top = (s) => (s.lot && s.lot.bids.length ? s.lot.bids[s.lot.bids.length - 1] : null);
  const nextAmount = (s) => {
    const b = top(s);
    return b ? b.amount + STEP : s.lot.open;
  };
  const pool = (s) => PLAYERS.filter((p) => p.captain === undefined && !s.won[p.id]);

  /* null when the bid is allowed, otherwise the reason it is not */
  function refuse(s, t, amount) {
    if (s.phase !== 'bid') return 'No player is up';
    if (!slots(s, t)) return 'Squad full';
    const b = top(s);
    if (b && b.team === t) return 'Leading';
    if (!Number.isSafeInteger(amount)) return 'Enter a whole number';
    if (amount < nextAmount(s)) return 'Minimum is ' + nextAmount(s);
    if (amount % STEP) return 'Bids go up in 5s';
    if (amount > maxBid(s, t)) return 'Limit is ' + maxBid(s, t);
    return null;
  }
  const anyoneCanOpen = (s) => s.teams.some((_, t) => !refuse(s, t, s.lot.open));

  /* Platinum, Gold, Silver, repeat. Empty categories are skipped. */
  function nextCat(queue, turn) {
    for (let i = 0; i < 3; i++) {
      const c = (turn + i) % 3;
      if (queue.some((id) => byId[id].cat === CATS[c])) return c;
    }
    return -1;
  }
  function runningOrder(s) {
    const left = [0, 0, 0], out = [];
    s.queue.forEach((id) => left[CATS.indexOf(byId[id].cat)]++);
    for (let turn = s.turn, n = s.queue.length; n--;) {
      let c = turn % 3;
      while (!left[c]) c = (c + 1) % 3;
      left[c]--; out.push(CATS[c]); turn = c + 1;
    }
    return out;
  }
  const upNext = (s) => {
    const c = nextCat(s.queue, s.turn);
    return c < 0 ? [] : s.queue.filter((id) => byId[id].cat === CATS[c]);
  };

  /* Can every remaining player still be placed at list price?
     The 10 point reserve does not guarantee it, for example when
     only a Platinum is left and the last team holds 20. */
  function canFinish(s) {
    const left = pool(s).map((p) => BASE[p.cat]).sort((a, b) => b - a);
    const money = s.teams.map((_, t) => purse(s, t)), open = s.teams.map((_, t) => slots(s, t));
    const place = (i) => {
      if (i === left.length) return true;
      for (let t = 0; t < money.length; t++) {
        if (!open[t] || money[t] < left[i]) continue;
        open[t]--; money[t] -= left[i];
        const ok = place(i + 1);
        open[t]++; money[t] += left[i];
        if (ok) return true;
      }
      return false;
    };
    return place(0);
  }
  function wouldStrand(s) {
    if (s.phase !== 'bid' || !top(s) || !canFinish(s)) return false;
    return !canFinish(settle(clone(s)));
  }

  function settle(s) {
    const b = top(s);
    s.won[s.lot.player] = { team: b.team, price: b.amount };
    s.log.push({ player: s.lot.player, result: 'sold', team: b.team, price: b.amount, round: s.round, ruled: !!s.lot.ruled });
    s.phase = 'sold';
    return s;
  }

  const ACTIONS = {
    rename(s, { team, name }) { s.teams[team] = String(name).trim().slice(0, 24) || 'Team ' + (team + 1); },
    start(s) { if (s.phase !== 'lobby') fail('Already started'); s.queue = pool(s).map((p) => p.id); s.phase = 'draw'; },
    draw(s, { player }) {
      if (s.phase !== 'draw') fail('Not ready for the next player');
      if (!upNext(s).includes(player)) fail('That player is not in the next category');
      s.turn = CATS.indexOf(byId[player].cat) + 1;
      s.queue = s.queue.filter((id) => id !== player);
      s.count++;
      s.lot = { player, open: BASE[byId[player].cat], bids: [], calls: 0, n: s.count };
      s.phase = 'bid';
    },
    bid(s, { team, amount }) {
      const why = refuse(s, team, amount);
      if (why) fail(why);
      s.lot.bids.push({ team, amount });
      s.lot.calls = 0;
    },
    /* Going once, going twice, sold */
    call(s) {
      if (s.phase !== 'bid' || !top(s)) fail('No bid to call');
      if (++s.lot.calls === 3) settle(s);
    },
    pass(s) {
      if (s.phase !== 'bid' || top(s)) fail('This player has a bid');
      s.unsold.push(s.lot.player);
      s.log.push({ player: s.lot.player, result: 'unsold', round: s.round });
      s.phase = 'unsold';
    },
    /* Organizer's decision, only once a player has gone unsold and no team can afford them */
    rule(s) {
      if (s.phase !== 'bid' || s.round < 2 || anyoneCanOpen(s)) fail('A team can still open at list price');
      s.lot.open = RESERVE; s.lot.ruled = true;
    },
    next(s) {
      if (s.phase !== 'sold' && s.phase !== 'unsold') fail('Finish this player first');
      if (s.queue.length) s.phase = 'draw';
      else if (s.unsold.length) { s.queue = s.unsold; s.unsold = []; s.turn = 0; s.round++; s.phase = 'draw'; }
      else s.phase = 'done';
      s.lot = null;
    },
  };
  function act(state, type, args) {
    const s = clone(state);
    ACTIONS[type](s, args || {});
    return s;
  }

  const api = {
    PLAYERS, CATS, LABEL, BASE, PURSE, SLOTS, STEP, byId, create, act, purse, slots, wins, maxBid,
    top, nextAmount, pool, refuse, anyoneCanOpen, runningOrder, upNext, canFinish, wouldStrand,
  };
  if (typeof module !== 'undefined') module.exports = api;
  else root.UCL = api;
})(this);
