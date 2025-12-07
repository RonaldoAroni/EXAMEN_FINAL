// Validación Bootstrap
(() => {
  const form = document.getElementById('form-inscripcion');

  if (!form) return;

  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }

    form.classList.add('was-validated');
  });
})();
