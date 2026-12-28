import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { validateBookingDraft, summarizeBookings, debounce } from '../native/domain.js';
import { createAppServer } from '../server.mjs';

test('validateBookingDraft accepts valid booking input', () => {
  const res = validateBookingDraft({
    title: '  Midnight Funk  ',
    date: '2027-03-10',
    capacity: '220',
    status: 'confirmed'
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.value, {
    title: 'Midnight Funk',
    date: '2027-03-10',
    capacity: 220,
    status: 'confirmed'
  });
});

test('validateBookingDraft rejects invalid inputs with clear errors', () => {
  const res = validateBookingDraft({
    title: '   ',
    date: '03/10/2027',
    capacity: -5,
    status: 'pending'
  });
  assert.equal(res.valid, false);
  assert.equal(res.errors.length, 4);
});

test('summarizeBookings counts statuses accurately', () => {
  const counts = summarizeBookings([
    { status: 'confirmed' },
    { status: 'confirmed' },
    { status: 'inquiry' },
    { status: 'cancelled' }
  ]);
  assert.deepEqual(counts, { total: 4, confirmed: 2, inquiry: 1, cancelled: 1 });
});

test('debounce invokes trailing call once and supports cancel', async () => {
  let calls = 0;
  let lastArg = null;
  const fn = debounce((val) => {
    calls += 1;
    lastArg = val;
  }, 30);

  fn('a');
  fn('b');
  fn('c');
  await new Promise((r) => setTimeout(r, 60));
  assert.equal(calls, 1);
  assert.equal(lastArg, 'c');

  fn('cancelled');
  fn.cancel();
  await new Promise((r) => setTimeout(r, 60));
  assert.equal(calls, 1);
});

test('shared API server lists, filters, updates, and validates bookings', async () => {
  const server = createAppServer({ staticDir: path.resolve(import.meta.dirname, '../native') });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const allRes = await fetch(`${base}/api/bookings`);
    assert.equal(allRes.status, 200);
    const allData = await allRes.json();
    assert.equal(allData.items.length, 6);

    const filterRes = await fetch(`${base}/api/bookings?q=jazz&status=confirmed`);
    const filterData = await filterRes.json();
    assert.equal(filterData.items.length, 1);
    assert.equal(filterData.items[0].id, 'BK-101');

    const badPatch = await fetch(`${base}/api/bookings/BK-101`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '', date: 'bad', capacity: 0, status: 'nope' })
    });
    assert.equal(badPatch.status, 400);

    const goodPatch = await fetch(`${base}/api/bookings/BK-101`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Late Night Jazz Quartet',
        date: '2027-01-14',
        capacity: 200,
        status: 'confirmed'
      })
    });
    assert.equal(goodPatch.status, 200);
    const patched = await goodPatch.json();
    assert.equal(patched.item.title, 'Late Night Jazz Quartet');
    assert.equal(patched.item.capacity, 200);
    assert.equal(patched.item.revision, 2);

    const htmlRes = await fetch(`${base}/`);
    assert.equal(htmlRes.status, 200);
    assert.match(await htmlRes.text(), /Venue Bookings/);

    const traversalRes = await fetch(`${base}/..%2fserver.mjs`);
    assert.equal(traversalRes.status, 403);
  } finally {
    await new Promise((r) => server.close(r));
  }
});
