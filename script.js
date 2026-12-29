document.querySelectorAll('.preview-tab').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.preview;
  document.querySelectorAll('.preview-tab').forEach(tab => {
    const active = tab.dataset.preview === selected;
    tab.setAttribute('aria-pressed', String(active));
    document.getElementById(tab.dataset.preview).hidden = !active;
  });
}));
