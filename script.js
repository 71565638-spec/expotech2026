// =====================================================
// ExpoTech 2026 — script.js
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menú hamburguesa (mobile) ---------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Cierra el menú al tocar un link (mobile)
  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Botón "Inscribirme" (header) y "Reservar mi cupo" (hero) ---------- */
  const ctaNav = document.getElementById('ctaNav');
  const btnInscripcionHero = document.getElementById('btnInscripcionHero');

  const irAInscripcion = () => {
    document.getElementById('inscripcion').scrollIntoView({ behavior: 'smooth' });
  };

  ctaNav.addEventListener('click', irAInscripcion);

  btnInscripcionHero.addEventListener('click', () => {
    Swal.fire({
      title: '¡Bienvenido a ExpoTech 2026!',
      text: 'Completa el formulario de inscripción para asegurar tu credencial de acceso.',
      icon: 'info',
      confirmButtonText: 'Ir al formulario',
      confirmButtonColor: '#FF5A36',
      background: '#F5F1E8',
      color: '#14171C'
    }).then((result) => {
      if (result.isConfirmed) {
        irAInscripcion();
      }
    });
  });

  /* ---------- Validación del formulario de inscripción ---------- */
  const form = document.getElementById('formInscripcion');
  const inputNombre = document.getElementById('nombre');
  const inputCorreo = document.getElementById('correo');
  const selectEscuela = document.getElementById('escuela');

  const errorNombre = document.getElementById('errorNombre');
  const errorCorreo = document.getElementById('errorCorreo');
  const errorEscuela = document.getElementById('errorEscuela');

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function marcarError(campo, mensajeEl, mensaje){
    campo.classList.add('invalid');
    mensajeEl.textContent = mensaje;
  }

  function limpiarError(campo, mensajeEl){
    campo.classList.remove('invalid');
    mensajeEl.textContent = '';
  }

  function validarFormulario(){
    let esValido = true;

    // Nombre completo
    const nombre = inputNombre.value.trim();
    if (nombre.length < 3){
      marcarError(inputNombre, errorNombre, 'Ingresa tu nombre completo (mínimo 3 caracteres).');
      esValido = false;
    } else {
      limpiarError(inputNombre, errorNombre);
    }

    // Correo electrónico
    const correo = inputCorreo.value.trim();
    if (!regexCorreo.test(correo)){
      marcarError(inputCorreo, errorCorreo, 'Ingresa un correo electrónico válido.');
      esValido = false;
    } else {
      limpiarError(inputCorreo, errorCorreo);
    }

    // Escuela profesional
    if (selectEscuela.value === ''){
      marcarError(selectEscuela, errorEscuela, 'Selecciona tu escuela profesional.');
      esValido = false;
    } else {
      limpiarError(selectEscuela, errorEscuela);
    }

    return esValido;
  }

  // Limpia el error en cuanto el usuario corrige el campo
  inputNombre.addEventListener('input', () => {
    if (inputNombre.value.trim().length >= 3) limpiarError(inputNombre, errorNombre);
  });
  inputCorreo.addEventListener('input', () => {
    if (regexCorreo.test(inputCorreo.value.trim())) limpiarError(inputCorreo, errorCorreo);
  });
  selectEscuela.addEventListener('change', () => {
    if (selectEscuela.value !== '') limpiarError(selectEscuela, errorEscuela);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validarFormulario()){
      Swal.fire({
        title: 'Faltan datos',
        text: 'Por favor revisa los campos marcados antes de continuar.',
        icon: 'error',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#FF5A36',
        background: '#F5F1E8',
        color: '#14171C'
      });
      return;
    }

    const nombre = inputNombre.value.trim();

    Swal.fire({
      title: '¡Inscripción exitosa!',
      html: `Gracias, <b>${nombre}</b>. Tu credencial para ExpoTech 2026 ha sido generada y enviada a tu correo.`,
      icon: 'success',
      confirmButtonText: 'Perfecto',
      confirmButtonColor: '#2FA88A',
      background: '#F5F1E8',
      color: '#14171C'
    });

    form.reset();
  });

  /* ---------- Header: sombra al hacer scroll ---------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10){
      header.style.boxShadow = '0 8px 20px rgba(0,0,0,.25)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

});
