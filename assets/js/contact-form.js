// Send in the background and show the result on this page.
// Without JavaScript, the form still posts normally and redirects to /contact/thanks.
const form = document.querySelector('.contact-form');
const button = form.querySelector('button');
const status = form.querySelector('.contact-form__status');
const intro = document.querySelector('.contact-intro');
const sent = document.querySelector('.contact-form-sent');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  button.textContent = 'Sending…';
  status.textContent = '';

  const data = Object.fromEntries(new FormData(form));
  delete data.redirect;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error(result.message);

    intro.remove();
    form.remove();
    sent.hidden = false;
  } catch {
    status.textContent = 'Sorry, something went wrong. Please try again.';
    button.disabled = false;
    button.textContent = 'Send';
  }
});
