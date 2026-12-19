// Both forms remain usable without JavaScript via the noscript fallback.
const tabs = document.querySelectorAll('.auth-tabs a');
function selectForm(hash) {
  const target = hash === '#create-account' ? hash : '#sign-in';
  document.querySelectorAll('.form-section').forEach(section => {
    section.hidden = '#' + section.id !== target;
  });
  tabs.forEach(tab => {
    const active = tab.hash === target;
    tab.classList.toggle('active', active);
    if (active) tab.setAttribute('aria-current', 'location');
    else tab.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', () => selectForm(location.hash));
if (location.hash) selectForm(location.hash);
else {
  const active = document.querySelector('.auth-tabs a.active');
  if (active) selectForm(active.hash);
}
// PHP handles validation without JS. With JS, use English even on localized browsers.
const messages = {
  username: 'Enter your username using 3-32 letters, numbers or underscores.',
  r_username: 'Choose a username with 3-32 letters, numbers or underscores.',
  password: 'Enter your password.',
  r_password: 'Enter a password.',
  r_confirm: 'Confirm your password.',
  r_phone: 'Use 7-15 digits starting with 1-9, optionally preceded by +.',
  r_email: 'Enter a valid email address or leave it blank.'
};
for (const form of document.querySelectorAll('.form-section form')) {
  const inputs = form.querySelectorAll('input:not([type="hidden"])');
  const validate = () => {
    for (const field of inputs) {
      field.setCustomValidity('');
      if (!field.validity.valid) {
        field.setCustomValidity(messages[field.name]);
      } else if (field.type === 'password') {
        const value = field.value;
        if ([...value].length < 8 || new TextEncoder().encode(value).length > 72 || value.includes('\0')) {
          field.setCustomValidity('Use at least 8 characters and at most 72 UTF-8 bytes.');
        } else if (field.name === 'r_confirm' && value !== form.elements.r_password.value) {
          field.setCustomValidity('Your passwords do not match.');
        }
      }
    }
  };
  form.addEventListener('input', validate);
  form.addEventListener('submit', event => {
    validate();
    if (!form.reportValidity()) event.preventDefault();
  });
}
