/* Waitlist form — solo guarda el correo en localStorage como demo.
   En producción, reemplaza el bloque "simulate" por un fetch() a tu backend. */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('waitlistForm');
  const msg  = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const email = input.value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('Por favor ingresa un correo válido.', 'error');
      input.focus();
      return;
    }

    /* ── Simulate save (swap for real API call) ── */
    const list = JSON.parse(localStorage.getItem('cesapre_waitlist') || '[]');
    if (list.includes(email)) {
      showMsg('Ya tienes tu lugar reservado. ¡Te avisaremos pronto!', 'success');
    } else {
      list.push(email);
      localStorage.setItem('cesapre_waitlist', JSON.stringify(list));
      showMsg('¡Listo! Te avisaremos en cuanto la plataforma esté disponible.', 'success');
    }

    input.value = '';
  });

  function showMsg(text, type) {
    msg.textContent = text;
    msg.className = 'form-note ' + type;
  }
});
