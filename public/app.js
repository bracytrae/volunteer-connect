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
    document.querySelector('#event-location').textContent = `Location: ${o.location}`;
    document.querySelector('#event-category').textContent = `Category: ${o.category}`;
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
    details.append(el('span', '', `📅 ${dateLabel(opportunity.event_date)}`));
    details.append(el('span', '', `📍 ${opportunity.location}`));
    card.append(details);
    const detailsButton = el('button', 'secondary-button', 'View event details');
    detailsButton.type = 'button';
    detailsButton.addEventListener('click', () => showDetails(opportunity.id));
    card.append(detailsButton);
    const button = el('button', 'primary-button', opportunity.registered ? '✓ Registered' : 'Register for event');
    button.type = 'button';
    button.disabled = opportunity.registered;
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        await api('/registrations', { method: 'POST', body: JSON.stringify({ opportunityId: opportunity.id }) });
        showMessage(`Registered for ${opportunity.title}!`);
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
    registrations.append(el('p', 'muted', 'No registrations yet. Explore the opportunities below!'));
  } else {
    for (const r of data.registrations) {
      const row = el('div', 'registration-row');
      row.append(el('strong', '', r.title));
      row.append(el('small', '', `${dateLabel(r.event_date)} • ${r.location}`));
      const cancel = el('button', 'secondary-button', 'Cancel registration');
      cancel.type = 'button';
      cancel.setAttribute('aria-label', `Cancel registration for ${r.title}`);
      cancel.addEventListener('click', async () => {
        cancel.disabled = true;
        try {
          await api(`/registrations/${r.opportunity_id}`, { method: 'DELETE' });
          showMessage(`Registration cancelled for ${r.title}. Previously logged hours are preserved.`);
          await refresh();
        } catch (error) { cancel.disabled = false; showMessage(error.message, true); }
      });
      row.append(cancel);
      registrations.append(row);
    }
  }

  const select = document.querySelector('#hours-event');
  const previousValue = select.value;
  select.replaceChildren(new Option('Select an event', ''));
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
    note.textContent = interests ? 'Ranked by similarity to your interests.' : 'Add your interests to personalize these upcoming events.';
    renderCards(document.querySelector('#recommendation-grid'), result.recommendations,
      'No matches right now. Try a broader interest, or explore all opportunities below.');
  } catch (error) {
    if (requestId !== recommendationRequest) return;
    note.textContent = 'Recommendations are temporarily unavailable.';
    document.querySelector('#recommendation-grid').replaceChildren();
  }
}

async function refresh() {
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
