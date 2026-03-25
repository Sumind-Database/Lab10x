const btn = document.getElementById('btn');
const out = document.getElementById('out');

if (btn && out) {
  btn.addEventListener('click', () => {
    const now = new Date();
    out.textContent = `Hola! Hora: ${now.toLocaleString()}`;
  });
} else {
  // Si alguien cambia el HTML, evita que el script rompa la página.
  console.warn('No se encontraron elementos esperados en el HTML.');
}

