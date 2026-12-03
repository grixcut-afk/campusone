try {
  const state = JSON.parse(localStorage.getItem('campusone.asimsr.2026.v1'));
  if (state?.theme) document.documentElement.dataset.theme = state.theme;
} catch {}
const form = document.querySelector('form');
const issues = document.querySelector('#issues');
const toast = document.querySelector('.form-toast');
const status = toast.querySelector('[role=status]');
let toastTimer;
let closeTimer;
function hideToast() {
  clearTimeout(toastTimer);
  if (toast.hidden || toast.classList.contains('is-closing')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    toast.hidden = true;
    return;
  }
  toast.classList.add('is-closing');
  closeTimer = setTimeout(() => {
    toast.hidden = true;
    toast.classList.remove('is-closing');
  }, 300);
}
function showToast(message, type) {
  clearTimeout(toastTimer);
  clearTimeout(closeTimer);
  toast.classList.remove('is-closing');
  toast.hidden = false;
  toast.dataset.type = type;
  status.textContent = message;
  toastTimer = setTimeout(hideToast, 7000);
}
toast.querySelector('button').addEventListener('click', hideToast);
form.addEventListener('change', () => {
  if (issues) {
    issues.hidden = !['No','Partly'].includes(form.elements.experience.value);
    issues.disabled = issues.hidden;
  }
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  const button = form.querySelector('button');
  if (button.disabled) return;
  const data = new FormData(form);
  const fields = Object.fromEntries(data);
  if (!fields.email?.trim()) delete fields.email;
  const selectedIssues = data.getAll('issue');
  delete fields.issue;
  if (selectedIssues.length) fields.issues = selectedIssues.join(', ');
  button.disabled = true;
  hideToast();
  const label = button.textContent;
  button.textContent = 'Sending…';
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({...fields, access_key:'100c5946-0b64-483f-805a-2e089aee4c2a',subject:'[CampusOne] '+form.dataset.kind})
    });
    if (!response.ok || !(await response.json()).success) throw Error();
    form.reset();
    if (issues) {
      issues.hidden = true;
      issues.disabled = true;
    }
    showToast('Submission received. Thank you!', 'success');
  } catch {
    showToast('Could not submit. Your answers are still here. Please try again.', 'error');
  } finally {
    button.textContent = label;
    button.disabled = false;
  }
});