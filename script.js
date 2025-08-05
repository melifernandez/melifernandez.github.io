// Cuando la página se carga
window.onload = function () {
  // Buscamos todos los <li> (materias)
  const materias = document.querySelectorAll('li');

  // Para cada materia, agregamos un evento de clic
  materias.forEach((materia) => {
    materia.addEventListener('click', () => {
      materia.classList.toggle('aprobada'); // cambia o saca la clase "aprobada"
    });
  });
};

