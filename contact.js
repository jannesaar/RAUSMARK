const form = document.getElementById('contact-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const body = [
    `Sinu nimi: ${fields.get('nimi')}`,
    `Sinu telefon: ${fields.get('number')}`,
    `Sinu email: ${fields.get('email')}`,
    '',
    fields.get('tekst'),
  ].join('\r\n');

  window.location.href = `${form.action}?subject=${encodeURIComponent('Kiri Rausmarki veebilehelt')}&body=${encodeURIComponent(body)}`;
});
