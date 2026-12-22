export const VALID_STATUSES = ['inquiry', 'confirmed', 'cancelled'];

export function validateBookingDraft(draft) {
  const errors = [];
  const title = String(draft.title ?? '').trim();
  const date = String(draft.date ?? '').trim();
  const capacity = Number(draft.capacity);
  const status = String(draft.status ?? '');

  if (!title) errors.push('Event title is required.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push('Date must use YYYY-MM-DD format.');
  if (!Number.isSafeInteger(capacity) || capacity <= 0) {
    errors.push('Capacity must be a positive whole number.');
  }
  if (!VALID_STATUSES.includes(status)) {
    errors.push('Status must be inquiry, confirmed, or cancelled.');
  }

  return {
    valid: errors.length === 0,
    errors,
    value: { title, date, capacity, status }
  };
}

export function summarizeBookings(items) {
  const summary = { total: items.length, confirmed: 0, inquiry: 0, cancelled: 0 };
  for (const item of items) {
    if (item.status in summary) summary[item.status] += 1;
  }
  return summary;
}

export function debounce(fn, delay = 200) {
  let timer;
  function wrapped(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  }
  wrapped.cancel = () => clearTimeout(timer);
  return wrapped;
}
