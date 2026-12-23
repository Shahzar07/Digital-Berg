// node --test test/engine.test.js
const test = require('node:test');
const assert = require('node:assert');
const U = require('../engine.js');

const run = (s, ...steps) => steps.reduce((x, [type, args]) => U.act(x, type, args), s);
const sell = (s) => run(s, ['call'], ['call'], ['call'], ['next']);
function sign(ids) {
  let s = run(U.create(), ['start']);
  ids.forEach((player, team) => { s = sell(run(s, ['nominate', { player }], ['bid', { team, amount: 10 }])); });
  return s;
}
// draw the first eligible player and sell to `team` at `amount`
const lot = (s, team, amount, player = U.upNext(s)[0]) => sell(run(s, ['draw', { player }], ['bid', { team, amount }]));

test('direct signing: Rs. 10 opening, increment, one per team, purse untouched', () => {
  let s = run(U.create(), ['start'], ['nominate', { player: 'haris' }]);
  assert.throws(() => U.act(s, 'bid', { team: 0, amount: 5 }), /Minimum is 10/);
  s = run(s, ['bid', { team: 0, amount: 10 }]);
  assert.throws(() => U.act(s, 'bid', { team: 1, amount: 15 }), /Minimum is 20/);
  s = sell(run(s, ['bid', { team: 1, amount: 500 }]));
  assert.equal(U.purse(s, 1), 100);
  s = run(s, ['nominate', { player: 'hayan' }]);
  assert.match(U.refuse(s, 1, 10), /Already signed Haris/);
  assert.throws(() => U.act(U.act(s, 'pass'), 'nominate', { player: 'ali-raza' }));
});

test('nine players enter, ordered platinum, gold, silver and repeat', () => {
  const s = sign(['haris', 'basit', 'tehami']);
  assert.equal(s.phase, 'draw');
  assert.deepEqual(U.runningOrder(s).map((c) => c[0]).join(''), 'pgspgspgp');
  assert.throws(() => U.act(s, 'draw', { player: 'ahad' }));
});

test('bids open at base, move in fives, keep the reserve', () => {
  let s = sign(['haris', 'basit', 'tehami']);
  s = run(s, ['draw', { player: 'hayan' }]);
  assert.match(U.refuse(s, 0, 25), /Minimum is 30/);
  assert.match(U.refuse(s, 0, 32), /5s/);
  assert.match(U.refuse(s, 0, 85), /Limit is 80/);
  assert.equal(U.refuse(s, 0, 80), null);
  s = run(s, ['bid', { team: 0, amount: 30 }], ['call'], ['call']);
  assert.equal(U.refuse(s, 0, 35), 'Leading');
  s = run(s, ['bid', { team: 1, amount: 35 }]);
  assert.equal(s.lot.calls, 0, 'a new bid resets the calls');
  s = sell(s);
  assert.equal(U.purse(s, 1), 65);
  assert.equal(U.maxBid(s, 1), 55);
});

test('unsold players come back in a second round; ruling only when nobody can afford them', () => {
  // Team 1 overspends, so the last platinum cannot be bought at 30
  let s = sign(['aashib', 'tehami', 'ammar']); // 5 platinum, 3 gold, 1 silver left
  s = run(s, ['draw', { player: U.upNext(s)[0] }], ['bid', { team: 0, amount: 80 }]);
  assert.equal(U.wouldStrand(s), true);
  s = sell(s);
  s = lot(s, 1, 15); s = lot(s, 1, 10); s = lot(s, 1, 30); // team 2 full
  s = lot(s, 2, 15); s = lot(s, 2, 30); s = lot(s, 2, 15); // team 3 full
  s = run(s, ['draw', { player: U.upNext(s)[0] }]);
  assert.equal(U.anyoneCanOpen(s), false);
  assert.throws(() => U.act(s, 'rule'));
  s = run(s, ['pass'], ['next']);
  s = run(s, ['draw', { player: U.upNext(s)[0] }], ['pass'], ['next']);
  assert.equal(s.round, 2);
  for (let i = 0; i < 2; i++) {
    s = run(s, ['draw', { player: U.upNext(s)[0] }], ['rule'], ['bid', { team: 0, amount: 10 }]);
    s = sell(s);
  }
  assert.equal(s.phase, 'done');
});

test('2000 random auctions always finish with full squads and no overspend', () => {
  const rnd = (n) => Math.floor(Math.random() * n);
  for (let g = 0; g < 2000; g++) {
    const ids = U.pool(U.create()).map((p) => p.id).sort(() => Math.random() - .5).slice(0, 3);
    let s = sign(ids), guard = 0;
    while (s.phase !== 'done') {
      assert.ok(guard++ < 3000, 'stuck');
      if (s.phase === 'draw') { const u = U.upNext(s); s = U.act(s, 'draw', { player: u[rnd(u.length)] }); continue; }
      const amount = U.nextAmount(s) + 5 * rnd(4);
      const can = [0, 1, 2].filter((t) => !U.refuse(s, t, amount));
      if (can.length && rnd(3)) s = U.act(s, 'bid', { team: can[rnd(can.length)], amount });
      else if (U.top(s)) s = sell(s);
      else if (s.round > 1 && !U.anyoneCanOpen(s)) s = U.act(s, 'rule');
      else s = run(s, ['pass'], ['next']);
    }
    for (const t of [0, 1, 2]) { assert.equal(U.slots(s, t), 0); assert.ok(U.purse(s, t) >= 0); }
    assert.equal(Object.keys(s.won).length, 12);
  }
});
