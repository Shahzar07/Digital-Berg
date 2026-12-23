// node --test test/engine.test.js
const test = require('node:test');
const assert = require('node:assert');
const U = require('../engine.js');

const run = (s, ...steps) => steps.reduce((x, [type, args]) => U.act(x, type, args), s);
const sell = (s) => run(s, ['call'], ['call'], ['call'], ['next']);
const begin = () => U.act(U.create(), 'start');
// draw the first eligible player and sell to `team` at `amount`
const lot = (s, team, amount, player = U.upNext(s)[0]) => sell(run(s, ['draw', { player }], ['bid', { team, amount }]));

test('twelve players enter, ordered platinum, gold, silver and repeat', () => {
  const s = begin();
  assert.equal(s.phase, 'draw');
  assert.deepEqual(U.runningOrder(s).map((c) => c[0]).join(''), 'pgspgspgspgp');
  assert.throws(() => U.act(s, 'draw', { player: 'ahad' }));
});

test('bids open at base, move in fives, keep the reserve', () => {
  let s = begin();
  s = run(s, ['draw', { player: 'hayan' }]);
  assert.match(U.refuse(s, 0, 25), /Minimum is 30/);
  assert.match(U.refuse(s, 0, 32), /5s/);
  assert.match(U.refuse(s, 0, 75), /Limit is 70/);
  assert.equal(U.refuse(s, 0, 70), null);
  s = run(s, ['bid', { team: 0, amount: 30 }], ['call'], ['call']);
  assert.equal(U.refuse(s, 0, 35), 'Leading');
  s = run(s, ['bid', { team: 1, amount: 35 }]);
  assert.equal(s.lot.calls, 0, 'a new bid resets the calls');
  s = sell(s);
  assert.equal(U.purse(s, 1), 65);
  assert.equal(U.maxBid(s, 1), 45);
});

test('unsold players come back; ruling only when nobody can afford them', () => {
  // Team 1 spends 70 on the first platinum and can only ever pay 10 after that
  let s = begin();
  s = run(s, ['draw', { player: U.upNext(s)[0] }], ['bid', { team: 0, amount: 70 }]);
  assert.equal(U.wouldStrand(s), false, 'three silvers at 10 are still there');
  s = sell(s);
  const afterGold = lot(s, 1, 15);
  assert.equal(U.wouldStrand(run(afterGold, ['draw', { player: U.upNext(afterGold)[0] }], ['bid', { team: 1, amount: 10 }])), true);
  // Teams 2 and 3 fill up: G S P G S P G S
  for (const [team, amount] of [[1, 15], [1, 10], [1, 30], [1, 15], [2, 10], [2, 30], [2, 15], [2, 10]]) s = lot(s, team, amount);
  assert.equal(s.queue.length, 3);
  s = run(s, ['draw', { player: U.upNext(s)[0] }]);
  assert.equal(U.anyoneCanOpen(s), false);
  assert.throws(() => U.act(s, 'rule'));
  s = run(s, ['pass'], ['next']);
  while (s.round === 1) s = run(s, ['draw', { player: U.upNext(s)[0] }], ['pass'], ['next']);
  assert.equal(s.round, 2);
  while (s.phase !== 'done') s = sell(run(s, ['draw', { player: U.upNext(s)[0] }], ['rule'], ['bid', { team: 0, amount: 10 }]));
  assert.equal(U.purse(s, 0), 0);
});

test('2000 random auctions always finish with full squads and no overspend', () => {
  const rnd = (n) => Math.floor(Math.random() * n);
  for (let g = 0; g < 2000; g++) {
    let s = begin(), guard = 0;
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
