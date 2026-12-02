(() => {
  const dialog = document.getElementById('registration-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  let trigger;
  document.querySelectorAll('.register-trigger').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    if (!dialog.open) dialog.showModal();
  }));
  dialog.querySelectorAll('[data-register-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { if (trigger) trigger.focus(); });
})();
