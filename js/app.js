const botonVolverArriba = document.querySelector('#volver-arriba');
const textoAnio = document.querySelector('#anio');

textoAnio.textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  botonVolverArriba.style.display = window.scrollY > 300 ? 'block' : 'none';
});

botonVolverArriba.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
