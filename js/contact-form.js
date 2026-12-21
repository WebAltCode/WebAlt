const form = document.getElementById('contact-form');
const success = document.getElementById('contact-success');
const error = document.getElementById('contact-error');
const button = document.getElementById('contact-submit');
const label = button.textContent;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  error.hidden = true;
  button.disabled = true;
  button.textContent = 'Odesílám…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message);
    form.hidden = true;
    success.hidden = false;
  } catch {
    error.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
});
