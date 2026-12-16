// Edvance questionnaire: send answers + documents to the n8n webhook.
// Paste into the form page and call submitToEdvance() from the "Submit to Edvance" button.
const N8N_WEBHOOK_URL = 'https://YOUR-N8N-DOMAIN/webhook/student-form';
const MAX_BYTES = 20 * 1024 * 1024;

const clean = t => (t || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
function labelFor(el) {
  const l = (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest('label');
  return clean(l ? l.textContent : (el.getAttribute('aria-label') || el.name || el.id));
}

async function submitToEdvance(statusEl, buttonEl) {
  const say = t => { if (statusEl) statusEl.textContent = t; };
  const fd = new FormData();
  const labels = {};
  const counters = {};
  let total = 0;

  document.querySelectorAll('input, select, textarea').forEach(el => {
    const name = el.name || el.id;
    if (!name || el.disabled || el.type === 'button' || el.type === 'submit') return;
    if (el.type === 'file') {
      labels[name] = labelFor(el);
      [...el.files].forEach(f => {
        counters[name] = (counters[name] ?? -1) + 1;
        total += f.size;
        fd.append(`f__${name}__${counters[name]}`, f, f.name);
      });
      return;
    }
    if ((el.type === 'checkbox' || el.type === 'radio') && !el.checked) return;
    fd.append(name, el.value);
    labels[name] = labelFor(el);
  });

  if (total > MAX_BYTES) {
    say('Your documents exceed 20 MB. Please reduce the size or contact our team to arrange another submission method.');
    return null;
  }
  fd.append('_labels', JSON.stringify(labels));

  if (buttonEl) buttonEl.disabled = true;
  say('Submitting…');
  try {
    const r = await fetch(N8N_WEBHOOK_URL, { method: 'POST', body: fd });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const { ref } = await r.json();
    say('Submitted. Your questionnaire has been sent to Edvance Pathways and a copy is on its way to your email. Reference: ' + ref);
    return ref;
  } catch (e) {
    say('Submission failed. Please try again, or download the PDF and email it to our team.');
    if (buttonEl) buttonEl.disabled = false;
    return null;
  }
}
