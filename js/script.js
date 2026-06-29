

document.addEventListener('DOMContentLoaded', function () {

  const formulario = document.getElementById('formContacto');
  const mensajeConfirmacion = document.getElementById('mensajeConfirmacion');

  formulario.addEventListener('submit', function (evento) {

    if (!formulario.checkValidity()) {
      evento.preventDefault();
      evento.stopPropagation();
      formulario.classList.add('was-validated');

      const primerInvalido = formulario.querySelector(':invalid');
      if (primerInvalido) {
        primerInvalido.focus();
      }
      return;
    }

    formulario.classList.add('was-validated');

    evento.preventDefault();
    enviarFormulario();
  });

  function enviarFormulario() {
    const datos = new FormData(formulario);

    fetch(formulario.action, {
      method: 'POST',
      body: datos,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (respuesta) {
        mostrarConfirmacion();
        formulario.reset();
        formulario.classList.remove('was-validated');
      })
      .catch(function (error) {
        console.error('Error al enviar el formulario:', error);
        alert('Ocurrió un error al enviar el formulario. Por favor, intentá nuevamente.');
      });
  }

  function mostrarConfirmacion() {
    mensajeConfirmacion.classList.remove('d-none');
    mensajeConfirmacion.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(function () {
      mensajeConfirmacion.classList.add('d-none');
    }, 6000);
  }

});
