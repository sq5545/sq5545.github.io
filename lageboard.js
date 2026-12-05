const incidents = [
  { id: 'IT-1042', title: 'Anmeldung für mehrere Teams nicht möglich', service: 'Identitätsdienst', priority: 'Kritisch', status: 'In Bearbeitung' },
  { id: 'IT-1041', title: 'Eingehende Nachrichten werden verzögert zugestellt', service: 'E-Mail', priority: 'Hoch', status: 'Offen' },
  { id: 'IT-1040', title: 'Verbindungsabbrüche bei einzelnen Sitzungen', service: 'Fernzugriff', priority: 'Mittel', status: 'In Bearbeitung' },
  { id: 'IT-1039', title: 'Freigabe für einen Teamordner wiederhergestellt', service: 'Dateiablage', priority: 'Mittel', status: 'Behoben' },
  { id: 'IT-1038', title: 'Druckauftrag bleibt in der Warteschlange', service: 'Druckdienst', priority: 'Niedrig', status: 'Offen' }
];
const statuses = ['Offen', 'In Bearbeitung', 'Behoben'];
const storageKey = 'maytham-lageboard-status-v1';
const search = document.querySelector('#search');
const priority = document.querySelector('#priority');
const status = document.querySelector('#status');
const table = document.querySelector('#incidents');
const count = document.querySelector('#count');

let savedStatuses = {};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  savedStatuses = saved && typeof saved === 'object' ? saved : {};
} catch {
  // Die Demo bleibt ohne Browserspeicher nutzbar.
}
for (const incident of incidents) {
  if (statuses.includes(savedStatuses[incident.id])) incident.status = savedStatuses[incident.id];
}

function saveStatuses() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(savedStatuses));
  } catch {
    // Änderungen gelten bis zum Schließen der Seite.
  }
}

function render() {
  const active = incidents.filter(incident => incident.status !== 'Behoben');
  document.querySelector('#active').textContent = active.length;
  document.querySelector('#critical').textContent = active.filter(incident => incident.priority === 'Kritisch').length;
  document.querySelector('#resolved').textContent = incidents.length - active.length;
  const query = search.value.trim().toLocaleLowerCase('de');
  const results = incidents.filter(incident =>
    (!priority.value || priority.value === incident.priority) &&
    (!status.value || status.value === incident.status) &&
    [incident.id, incident.title, incident.service].join(' ').toLocaleLowerCase('de').includes(query)
  );
  count.textContent = results.length === 1 ? '1 Störung' : results.length + ' Störungen';
  table.replaceChildren();
  if (!results.length) {
    const row = table.insertRow();
    const cell = row.insertCell();
    cell.colSpan = 4;
    cell.textContent = 'Keine passenden Störungen gefunden.';
  }
  for (const incident of results) {
    const row = table.insertRow();
    const title = row.insertCell();
    const id = document.createElement('span');
    id.className = 'ticket-id';
    id.textContent = incident.id;
    title.append(id, incident.title);
    row.insertCell().textContent = incident.service;
    const badge = document.createElement('span');
    badge.className = 'priority';
    badge.dataset.level = incident.priority;
    badge.textContent = incident.priority;
    row.insertCell().append(badge);
    const select = document.createElement('select');
    select.dataset.incident = incident.id;
    select.setAttribute('aria-label', 'Status für ' + incident.id);
    for (const value of statuses) select.add(new Option(value, value));
    select.value = incident.status;
    select.addEventListener('change', () => {
      incident.status = select.value;
      savedStatuses[incident.id] = select.value;
      saveStatuses();
      render();
      (table.querySelector('[data-incident="' + incident.id + '"]') ?? status).focus();
    });
    row.insertCell().append(select);
  }
}

const initialStatuses = ['In Bearbeitung', 'Offen', 'In Bearbeitung', 'Behoben', 'Offen'];
document.querySelector('#reset').addEventListener('click', () => {
  incidents.forEach((incident, index) => { incident.status = initialStatuses[index]; });
  savedStatuses = {};
  saveStatuses();
  render();
});
search.addEventListener('input', render);
priority.addEventListener('change', render);
status.addEventListener('change', render);
render();
