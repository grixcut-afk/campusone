try {
  const state = JSON.parse(localStorage.getItem('campusone.asimsr.2026.v1'));
  if (state?.theme) document.documentElement.dataset.theme = state.theme;
} catch {}
const form = document.querySelector('form');
const issues = document.querySelector('#issues');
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
  const status = form.querySelector('[role=status]');
  const data = new FormData(form);
  const fields = Object.fromEntries(data);
  const selectedIssues = data.getAll('issue');
  delete fields.issue;
  if (selectedIssues.length) fields.issues = selectedIssues.join(', ');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({...fields, access_key:'100c5946-0b64-483f-805a-2e089aee4c2a',subject:'[CampusOne] '+form.dataset.kind})
    });
    if (!response.ok || !(await response.json()).success) throw Error();
    form.reset();
    if (issues) issues.hidden = true;
    status.textContent = 'Thank you! Your message has been sent.';
  } catch {
    status.textContent = 'Could not send. Your answers are here so you can try again.';
  } finally { button.disabled = false; }
});