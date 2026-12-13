// AI-assisted by Codex: search, details, recommendations and tracker UI; verified with browser workflows.
// Catalog links lead to official registration; saving locally does not reserve a volunteer place.
const grid = document.querySelector('#opportunity-grid');
const searchInput = document.querySelector('#search');
const status = document.querySelector('#notification');
let opportunities = [];
let listRequest = 0;
let recommendationRequest = 0;
let messageTimer;

function showMessage(message, isError = false) {
  status.textContent = message;
  status.classList.toggle('error', isError);
  status.hidden = false;
  window.clearTimeout(messageTimer);
  messageTimer = window.setTimeout(() => { status.hidden = true; }, 5000);
}

async function api(endpoint, options = {}) {
  const response = await fetch(`/api${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Request failed.');
  return result;
}

function dateLabel(value) {
  if (!value) return 'Ongoing — choose a shift with the organization';
  const datePart = String(value).slice(0, 10);
  const date = new Date(`${datePart}T12:00:00`);
  return Number.isNaN(date.getTime()) ? datePart : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function showDetails(id) {
  try {
    const { opportunity: o } = await api(`/opportunities/${id}`);
    document.querySelector('#event-title').textContent = o.title;
    document.querySelector('#event-organization').textContent = o.organization;
    document.querySelector('#event-description').textContent = o.description;
    document.querySelector('#event-date').textContent = `Date: ${dateLabel(o.event_date)}`;
    if (o.schedule) document.querySelector('#event-date').textContent = `Schedule: ${o.schedule}`;
    document.querySelector('#event-location').textContent = `Location: ${o.location}`;
    document.querySelector('#event-category').textContent = `Category: ${o.category}`;
    document.querySelector('#event-verified').textContent = o.verified_on ? `Official source checked ${dateLabel(o.verified_on)}. Availability and requirements may change.` : '';
    const source = document.querySelector('#event-source');
    source.hidden = !o.source_url;
    if (o.source_url) source.href = o.source_url;
    const dialog = document.querySelector('#event-dialog');
    if (!dialog.open) dialog.showModal();
  } catch (error) { showMessage(error.message, true); }
}

function renderCards(target, matches, emptyMessage) {
  target.replaceChildren();
  if (!matches.length) return target.append(el('p', 'muted', emptyMessage));
  for (const opportunity of matches) {
    const card = el('article', 'opportunity-card');
    card.append(el('span', 'category', opportunity.category));
    card.append(el('h3', '', opportunity.title));
    card.append(el('p', 'organization', opportunity.organization));
    card.append(el('p', 'description', opportunity.description.length > 110 ? `${opportunity.description.slice(0, 110)}…` : opportunity.description));
    if (opportunity.reason) card.append(el('p', 'recommendation-reason', opportunity.reason));
    const details = el('div', 'event-details');
    details.append(el('span', '', `📅 ${opportunity.schedule || dateLabel(opportunity.event_date)}`));
    details.append(el('span', '', `📍 ${opportunity.location}`));
    card.append(details);
    const detailsButton = el('button', 'secondary-button', 'View event details');
    detailsButton.type = 'button';
    detailsButton.addEventListener('click', () => showDetails(opportunity.id));
    card.append(detailsButton);
    if (opportunity.source_url) {
      const official = el('a', 'primary-link official-link', 'View official opportunities ↗');
      official.href = opportunity.source_url;
      official.target = '_blank';
      official.rel = 'noopener noreferrer';
      card.append(official);
      card.append(el('p', 'source-note', `Official source · Checked ${dateLabel(opportunity.verified_on)}`));
    }
    const button = el('button', 'secondary-button', opportunity.registered ? '✓ Saved to tracker' : 'Save to tracker');
    button.type = 'button';
    button.disabled = opportunity.registered;
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        await api('/registrations', { method: 'POST', body: JSON.stringify({ opportunityId: opportunity.id }) });
        showMessage(`Saved ${opportunity.title}. Sign up on the organization's website.`);
        await refresh();
      } catch (error) {
        button.disabled = false;
        showMessage(error.message, true);
      }
    });
    card.append(button);
    target.append(card);
  }
}

function renderDashboard(data) {
  document.querySelector('#student-name').textContent = data.student?.name || 'Demo Student';
  document.querySelector('#registered-count').textContent = data.registrations.length;
  document.querySelector('#total-hours').textContent = data.totalHours.toFixed(2);

  const registrations = document.querySelector('#registrations-list');
  registrations.replaceChildren();
  if (!data.registrations.length) {
    registrations.append(el('p', 'muted', 'No saved opportunities yet. Explore the listings below.'));
  } else {
    for (const r of data.registrations) {
      const row = el('div', 'registration-row');
      row.append(el('strong', '', r.title));
      row.append(el('small', '', `${r.schedule || dateLabel(r.event_date)} • ${r.location}`));
      const cancel = el('button', 'secondary-button', 'Remove from saved');
      cancel.type = 'button';
      cancel.setAttribute('aria-label', `Remove ${r.title} from saved`);
      cancel.addEventListener('click', async () => {
        cancel.disabled = true;
        try {
          await api(`/registrations/${r.opportunity_id}`, { method: 'DELETE' });
          showMessage(`Removed ${r.title} from saved. Completed hours are preserved. This does not cancel an organization's registration.`);
          await refresh();
        } catch (error) { cancel.disabled = false; showMessage(error.message, true); }
      });
      row.append(cancel);
      registrations.append(row);
    }
  }

  const select = document.querySelector('#hours-event');
  const previousValue = select.value;
  select.replaceChildren(new Option('Select an opportunity', ''));
  for (const r of data.registrations) {
    select.append(new Option(r.title, String(r.opportunity_id)));
  }
  if ([...select.options].some((opt) => opt.value === previousValue)) select.value = previousValue;
  document.querySelector('#hours-form button').disabled = data.registrations.length === 0;

  const activity = document.querySelector('#activity-list');
  activity.replaceChildren();
  if (!data.hourLogs.length) {
    activity.append(el('p', 'muted', 'No service hours logged yet.'));
  } else {
    for (const log of data.hourLogs) {
      const row = el('div', 'activity-row');
      row.append(el('strong', '', `${log.hours} hour(s) • ${log.title}`));
      row.append(el('small', '', dateLabel(log.service_date)));
      activity.append(row);
    }
  }
}

async function loadOpportunities() {
  const requestId = ++listRequest;
  const query = new URLSearchParams({ q: searchInput.value.trim(),
    category: document.querySelector('#category').value,
    from: document.querySelector('#date-from').value,
    to: document.querySelector('#date-to').value });
  try {
    const list = await api(`/opportunities?${query}`);
    if (requestId !== listRequest) return;
    opportunities = list.opportunities;
    document.querySelector('#results-count').textContent = `${opportunities.length} matching opportunity(s)`;
    renderCards(grid, opportunities, 'No matching opportunities. Try another search or clear the filters.');
  } catch (error) {
    if (requestId !== listRequest) return;
    grid.replaceChildren(el('p', 'muted', error.message));
    document.querySelector('#results-count').textContent = '';
    showMessage(error.message, true);
  }
}

async function loadRecommendations() {
  const requestId = ++recommendationRequest;
  const interests = document.querySelector('#interests').value.trim();
  const note = document.querySelector('#recommendation-status');
  try {
    const result = await api(`/recommendations?${new URLSearchParams({ interests })}`);
    if (requestId !== recommendationRequest) return;
    note.textContent = interests ? 'Ranked by similarity to your interests.' : 'Add your interests to personalize these real volunteer programs.';
    renderCards(document.querySelector('#recommendation-grid'), result.recommendations,
      'No matches right now. Try a broader interest, or explore all opportunities below.');
  } catch (error) {
    if (requestId !== recommendationRequest) return;
    note.textContent = 'Recommendations are temporarily unavailable.';
    document.querySelector('#recommendation-grid').replaceChildren();
  }
}

async function refresh() {
  if (!document.querySelector('#category').dataset.loaded) {
    const { categories } = await api('/categories');
    const select = document.querySelector('#category');
    select.replaceChildren(new Option('All categories', ''), ...categories.map(c => new Option(c, c)));
    select.dataset.loaded = 'true';
  }
  await Promise.all([loadOpportunities(), loadRecommendations(),
    api('/dashboard').then(renderDashboard)]);
}

let searchTimer;
searchInput.addEventListener('input', () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(loadOpportunities, 200);
});
for (const id of ['category', 'date-from', 'date-to']) {
  document.querySelector(`#${id}`).addEventListener('change', loadOpportunities);
}
document.querySelector('#clear-filters').addEventListener('click', () => {
  for (const id of ['search', 'category', 'date-from', 'date-to']) document.querySelector(`#${id}`).value = '';
  loadOpportunities();
});
try { document.querySelector('#interests').value = localStorage.getItem('volunteerconnect-interests') || ''; } catch {}
document.querySelector('#interests-form').addEventListener('submit', async event => {
  event.preventDefault();
  try { localStorage.setItem('volunteerconnect-interests', document.querySelector('#interests').value); } catch {}
  await loadRecommendations();
});
document.querySelector('#hours-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  const opportunityId = Number(document.querySelector('#hours-event').value);
  const hours = Number(document.querySelector('#hours-amount').value);
  button.disabled = true;
  try {
    await api('/hours', { method: 'POST', body: JSON.stringify({ opportunityId, hours }) });
    document.querySelector('#hours-amount').value = '';
    showMessage('Volunteer hours saved successfully!');
    await refresh();
  } catch (error) {
    button.disabled = false;
    showMessage(error.message, true);
  }
});

refresh().catch((error) => {
  grid.replaceChildren(el('p', 'muted', 'Could not load opportunities. Check the server and database.'));
  document.querySelector('#registrations-list').replaceChildren(el('p', 'muted', 'Could not load the dashboard.'));
  showMessage(error.message, true);
});
