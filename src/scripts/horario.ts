/** Marca la columna de hoy (se calcula en el navegador, no al compilar). */
const hoy = new Date().getDay() - 1; // lunes = 0

if (hoy >= 0 && hoy < 5) {
  document.querySelectorAll(`table[data-horario] thead th:nth-child(${hoy + 2})`).forEach((th) => {
    th.classList.add('hoy');
    th.setAttribute('aria-label', `${th.getAttribute('aria-label')}, hoy`);
  });
}
