const deck = [
  ['der Termin', 'the appointment'], ['die Bewerbung', 'the job application'],
  ['die Schicht', 'the shift'], ['verfügbar', 'available'],
  ['die Erfahrung', 'the experience'], ['die Ausbildung', 'vocational training']
];
const counter = document.querySelector('#counter');
const word = document.querySelector('#word');
const translation = document.querySelector('#translation');
const flip = document.querySelector('#flip');
let current = 0;

function showMeaning(visible) {
  translation.hidden = !visible;
  flip.textContent = visible ? 'Hide meaning' : 'Show meaning';
  flip.setAttribute('aria-expanded', String(visible));
}

function showCard() {
  counter.textContent = (current + 1) + ' / ' + deck.length;
  word.textContent = deck[current][0];
  word.lang = 'de';
  translation.textContent = deck[current][1];
  showMeaning(false);
}

flip.addEventListener('click', () => showMeaning(translation.hidden));
document.querySelector('#next').addEventListener('click', () => {
  current = (current + 1) % deck.length;
  showCard();
});
showCard();
