export async function fetchBookings({ q = '', status = 'all' }, { signal } = {}) {
  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (status && status !== 'all') params.set('status', status);

  const response = await fetch(`/api/bookings?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`Could not load bookings (HTTP ${response.status}).`);
  }
  const data = await response.json();
  return data.items;
}

export async function updateBooking(id, payload) {
  const response = await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Save failed (HTTP ${response.status}).`);
  }
  return data.item;
}
