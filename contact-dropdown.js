document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('businessDivision');
  if (!select) return;

  const picker = document.createElement('div');
  picker.className = 'division-picker';
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'division-trigger form-control';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-label', 'Target Business Unit');
  const label = document.createElement('span');
  const chevron = document.createElement('span');
  chevron.className = 'division-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.textContent = '⌄';
  trigger.append(label, chevron);

  const list = document.createElement('div');
  list.id = 'businessDivisionOptions';
  list.className = 'division-options';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'Target Business Unit');
  list.hidden = true;
  trigger.setAttribute('aria-controls', list.id);

  const choices = [...select.options].filter((option) => option.value).map((option) => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'division-option';
    choice.setAttribute('role', 'option');
    choice.setAttribute('aria-selected', 'false');
    choice.tabIndex = -1;
    choice.textContent = option.textContent;
    choice.dataset.value = option.value;
    choice.addEventListener('click', () => {
      select.value = option.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      close();
      trigger.focus();
    });
    list.append(choice);
    return choice;
  });

  function sync() {
    label.textContent = select.selectedOptions[0]?.textContent || 'Select business unit';
    trigger.classList.toggle('division-placeholder', !select.value);
    choices.forEach((choice) => choice.setAttribute('aria-selected', String(choice.dataset.value === select.value)));
  }

  function open() {
    list.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    picker.classList.add('is-open');
  }

  function close() {
    list.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    picker.classList.remove('is-open');
  }

  trigger.addEventListener('click', () => list.hidden ? open() : close());
  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      open();
      const selected = choices.find((choice) => choice.dataset.value === select.value);
      (selected || choices[0])?.focus();
    } else if (event.key === 'Escape') close();
  });
  list.addEventListener('keydown', (event) => {
    const index = choices.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      choices[(index + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      choices[event.key === 'Home' ? 0 : choices.length - 1]?.focus();
    } else if (event.key === 'Escape') {
      close();
      trigger.focus();
    }
  });
  document.addEventListener('click', (event) => { if (!picker.contains(event.target)) close(); });
  select.addEventListener('change', sync);
  select.form?.addEventListener('reset', () => setTimeout(sync, 0));

  picker.append(trigger, list);
  select.after(picker);
  select.hidden = true;
  document.querySelector('label[for="businessDivision"]')?.addEventListener('click', (event) => {
    event.preventDefault();
    trigger.focus();
    open();
  });
  sync();
});
