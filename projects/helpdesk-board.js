const form = document.querySelector('#ticket-form');
const input = document.querySelector('#ticket');
const list = document.querySelector('#tickets');
const storageKey = 'maytham-helpdesk-tickets';
let tickets = [{title: 'Set up a new workstation', resolved: false}];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) tickets = saved;
} catch {
  // The demo still works when browser storage is unavailable.
}

function renderTickets() {
  list.replaceChildren();
  tickets.forEach((ticket, index) => {
    const row = document.createElement('li');
    const title = document.createElement('span');
    const toggle = document.createElement('button');
    title.textContent = ticket.title;
    toggle.textContent = ticket.resolved ? 'Reopen' : 'Resolve';
    toggle.setAttribute('aria-label', toggle.textContent + ' ' + ticket.title);
    if (ticket.resolved) title.style.textDecoration = 'line-through';
    toggle.addEventListener('click', () => {
      ticket.resolved = !ticket.resolved;
      saveTickets();
      renderTickets();
      list.children[index].querySelector('button').focus();
    });
    row.append(title, toggle);
    list.append(row);
  });
}

function saveTickets() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tickets));
  } catch {
    // Keep the current session usable.
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tickets.unshift({title, resolved: false});
  saveTickets();
  renderTickets();
  form.reset();
  input.focus();
});
renderTickets();

