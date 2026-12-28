import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchBookings, updateBooking } from './api.js';
import { summarizeBookings, validateBookingDraft } from './domain.js';

export default function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState({ title: '', date: '', capacity: '', status: 'inquiry' });
  const [formErrors, setFormErrors] = useState([]);
  const [reloadToken, setReloadToken] = useState(0);

  const requestSeq = useRef(0);
  const titleInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    const seq = ++requestSeq.current;
    setLoading(true);
    setError('');

    fetchBookings({ q: debouncedQuery, status }, { signal: controller.signal })
      .then((data) => {
        if (seq !== requestSeq.current) return;
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError' || seq !== requestSeq.current) return;
        setLoading(false);
        setError(err.message || 'Failed to load bookings.');
      });

    return () => controller.abort();
  }, [debouncedQuery, status, reloadToken]);

  useEffect(() => {
    if (selectedId) titleInputRef.current?.focus();
  }, [selectedId]);

  const selectBooking = useCallback((booking) => {
    setSelectedId(booking.id);
    setFormErrors([]);
    setDraft({
      title: booking.title,
      date: booking.date,
      capacity: String(booking.capacity),
      status: booking.status
    });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!selectedId || saving) return;

    const check = validateBookingDraft(draft);
    if (!check.valid) {
      setFormErrors(check.errors);
      return;
    }

    setSaving(true);
    setFormErrors([]);
    try {
      await updateBooking(selectedId, check.value);
      setSaving(false);
      setSelectedId(null);
      setReloadToken((n) => n + 1);
    } catch (err) {
      setSaving(false);
      setFormErrors([err.message || 'Could not save changes.']);
    }
  }

  const counts = summarizeBookings(items);
  const selected = items.find((b) => b.id === selectedId) || null;

  return (
    <main>
      <header>
        <h1>Venue Bookings</h1>
        <div className="summary" aria-live="polite">
          <span>Showing: <strong>{counts.total}</strong></span>
          <span>Confirmed: <strong>{counts.confirmed}</strong></span>
          <span>Inquiries: <strong>{counts.inquiry}</strong></span>
          <span>Cancelled: <strong>{counts.cancelled}</strong></span>
        </div>
      </header>

      <section className="panel toolbar" aria-label="Filter bookings">
        <div className="field">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="search"
            placeholder="Title, customer, or ID"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="inquiry">Inquiry</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </section>

      <div aria-live="polite">
        {error ? (
          <div className="status-banner error">{error}</div>
        ) : loading ? (
          <div className="status-banner info">Loading bookings…</div>
        ) : null}
      </div>

      <div className="layout">
        <section className="panel" aria-label="Bookings list">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Cap.</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className={item.id === selectedId ? 'selected' : ''}>
                  <td>{item.title}</td>
                  <td>{item.customer}</td>
                  <td>{item.date}</td>
                  <td>{item.capacity}</td>
                  <td>
                    <span className={`badge ${item.status}`}>{item.status}</span>
                  </td>
                  <td>
                    <button type="button" onClick={() => selectBooking(item)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && items.length === 0 && (
            <p className="muted">No bookings match the current filter.</p>
          )}
        </section>

        <aside className="panel" aria-label="Edit booking">
          <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>Edit Booking</h2>
          {!selected ? (
            <p className="muted">Select a booking to edit its details.</p>
          ) : (
            <form className="editor-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="edit-title">Event title</label>
                <input
                  id="edit-title"
                  ref={titleInputRef}
                  value={draft.title}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="edit-date">Date</label>
                <input
                  id="edit-date"
                  type="date"
                  value={draft.date}
                  onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="edit-capacity">Capacity</label>
                <input
                  id="edit-capacity"
                  type="number"
                  min="1"
                  step="1"
                  value={draft.capacity}
                  onChange={(e) => setDraft((d) => ({ ...d, capacity: e.target.value }))}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="edit-status">Status</label>
                <select
                  id="edit-status"
                  value={draft.status}
                  onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))}
                >
                  <option value="inquiry">Inquiry</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div aria-live="polite">
                {formErrors.length > 0 && (
                  <div className="status-banner error">{formErrors.join(' ')}</div>
                )}
              </div>
              <div className="actions">
                <button className="primary" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Save changes'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(null);
                    setFormErrors([]);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </aside>
      </div>
    </main>
  );
}
