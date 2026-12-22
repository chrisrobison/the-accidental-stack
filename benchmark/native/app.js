import { fetchBookings, updateBooking } from './api.js';
import { debounce, summarizeBookings, validateBookingDraft } from './domain.js';

const state = {
  items: [],
  query: '',
  status: 'all',
  loading: false,
  saving: false,
  error: '',
  selectedId: null,
  formErrors: []
};

const els = {
  summary: document.querySelector('#summary'),
  search: document.querySelector('#search'),
  statusFilter: document.querySelector('#status-filter'),
  banner: document.querySelector('#banner'),
  tbody: document.querySelector('#bookings-body'),
  emptyState: document.querySelector('#empty-state'),
  editorPlaceholder: document.querySelector('#editor-placeholder'),
  editorForm: document.querySelector('#editor-form'),
  editTitle: document.querySelector('#edit-title'),
  editDate: document.querySelector('#edit-date'),
  editCapacity: document.querySelector('#edit-capacity'),
  editStatus: document.querySelector('#edit-status'),
  editorErrors: document.querySelector('#editor-errors'),
  saveBtn: document.querySelector('#save-btn'),
  cancelBtn: document.querySelector('#cancel-btn')
};

let activeController = null;
let requestSeq = 0;

function renderBanner() {
  els.banner.replaceChildren();
  if (state.error) {
    const div = document.createElement('div');
    div.className = 'status-banner error';
    div.textContent = state.error;
    els.banner.append(div);
  } else if (state.loading) {
    const div = document.createElement('div');
    div.className = 'status-banner info';
    div.textContent = 'Loading bookings…';
    els.banner.append(div);
  }
}

function renderSummary() {
  const counts = summarizeBookings(state.items);
  els.summary.replaceChildren();
  const entries = [
    ['Showing', counts.total],
    ['Confirmed', counts.confirmed],
    ['Inquiries', counts.inquiry],
    ['Cancelled', counts.cancelled]
  ];
  for (const [label, value] of entries) {
    const span = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = String(value);
    span.append(`${label}: `, strong);
    els.summary.append(span);
  }
}

function renderTable() {
  els.tbody.replaceChildren();
  els.emptyState.hidden = state.loading || state.items.length > 0;

  for (const item of state.items) {
    const tr = document.createElement('tr');
    if (item.id === state.selectedId) tr.className = 'selected';

    const cells = [item.title, item.customer, item.date, String(item.capacity)];
    for (const text of cells) {
      const td = document.createElement('td');
      td.textContent = text;
      tr.append(td);
    }

    const statusTd = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `badge ${item.status}`;
    badge.textContent = item.status;
    statusTd.append(badge);
    tr.append(statusTd);

    const actionTd = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Edit';
    btn.dataset.editId = item.id;
    actionTd.append(btn);
    tr.append(actionTd);

    els.tbody.append(tr);
  }
}

function renderEditor() {
  const selected = state.items.find((b) => b.id === state.selectedId);
  if (!selected) {
    els.editorPlaceholder.hidden = false;
    els.editorForm.hidden = true;
    return;
  }

  els.editorPlaceholder.hidden = true;
  els.editorForm.hidden = false;
  els.saveBtn.disabled = state.saving;
  els.saveBtn.textContent = state.saving ? 'Saving…' : 'Save changes';

  els.editorErrors.replaceChildren();
  if (state.formErrors.length > 0) {
    const div = document.createElement('div');
    div.className = 'status-banner error';
    div.textContent = state.formErrors.join(' ');
    els.editorErrors.append(div);
  }
}

function populateEditor(booking) {
  els.editTitle.value = booking.title;
  els.editDate.value = booking.date;
  els.editCapacity.value = String(booking.capacity);
  els.editStatus.value = booking.status;
}

function render() {
  renderBanner();
  renderSummary();
  renderTable();
  renderEditor();
}

async function loadBookings() {
  activeController?.abort();
  activeController = new AbortController();
  const seq = ++requestSeq;

  state.loading = true;
  state.error = '';
  render();

  try {
    const items = await fetchBookings(
      { q: state.query, status: state.status },
      { signal: activeController.signal }
    );
    if (seq !== requestSeq) return;
    state.items = items;
    state.loading = false;
    render();
  } catch (err) {
    if (err.name === 'AbortError' || seq !== requestSeq) return;
    state.loading = false;
    state.error = err.message || 'Failed to load bookings.';
    render();
  }
}

const debouncedLoad = debounce(loadBookings, 200);

els.search.addEventListener('input', (event) => {
  state.query = event.target.value;
  debouncedLoad();
});

els.statusFilter.addEventListener('change', (event) => {
  debouncedLoad.cancel();
  state.status = event.target.value;
  loadBookings();
});

els.tbody.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-edit-id]');
  if (!btn) return;
  const booking = state.items.find((b) => b.id === btn.dataset.editId);
  if (!booking) return;
  state.selectedId = booking.id;
  state.formErrors = [];
  populateEditor(booking);
  render();
  els.editTitle.focus();
});

els.cancelBtn.addEventListener('click', () => {
  state.selectedId = null;
  state.formErrors = [];
  render();
});

els.editorForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!state.selectedId || state.saving) return;

  const check = validateBookingDraft({
    title: els.editTitle.value,
    date: els.editDate.value,
    capacity: els.editCapacity.value,
    status: els.editStatus.value
  });

  if (!check.valid) {
    state.formErrors = check.errors;
    renderEditor();
    return;
  }

  state.saving = true;
  state.formErrors = [];
  renderEditor();

  try {
    await updateBooking(state.selectedId, check.value);
    state.saving = false;
    state.selectedId = null;
    await loadBookings();
  } catch (err) {
    state.saving = false;
    state.formErrors = [err.message || 'Could not save changes.'];
    renderEditor();
  }
});

loadBookings();
