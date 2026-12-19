const form = document.getElementById('contact-form');
const success = document.getElementById('contact-success');
const error = document.getElementById('contact-error');
const button = document.getElementById('contact-submit');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  error.hidden = true;
  button.disabled = true;

  try {
    const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error();
    form.hidden = true;
    success.hidden = false;
  } catch {
    error.hidden = false;
  } finally {
    button.disabled = false;
  }
});
