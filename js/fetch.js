let peliculas = [];

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("https://japceibal.github.io/japflix_api/movies-data.json");
    peliculas = await response.json();
    console.log("Películas cargadas:", peliculas.length);
  } catch (error) {
    console.error("Error al cargar películas:", error);
  }
});

document.getElementById("btnBuscar").addEventListener("click", () => {
  const input = document.getElementById("inputBuscar");
  const valor = input.value.trim().toLowerCase();
  const lista = document.getElementById("lista");

  lista.innerHTML = "";

  if (valor === "") {
    alert("Por favor, ingrese un término de búsqueda.");
    return;
  }

  const resultados = peliculas.filter(pelicula =>
    pelicula.title.toLowerCase().includes(valor) ||
    (pelicula.tagline && pelicula.tagline.toLowerCase().includes(valor)) ||
    pelicula.genres.join(", ").toLowerCase().includes(valor) ||
    (pelicula.overview && pelicula.overview.toLowerCase().includes(valor))
  );

  if (resultados.length === 0) {
    lista.innerHTML = `<li class="list-group-item text-center text-light bg-secondary">No se encontraron resultados.</li>`;
    return;
  }

  resultados.forEach(pelicula => {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "bg-dark", "text-light", "border-secondary", "list-group-item-action");
    li.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h5 class="mb-1">${pelicula.title}</h5>
          <small class="text-muted">${pelicula.tagline || ""}</small>
        </div>
        <div>${mostrarEstrellas(pelicula.vote_average)}</div>
      </div>
    `;

    li.addEventListener("click", () => toggleInfoDebajo(pelicula, li));
    lista.appendChild(li);
  });
});

// ⭐ Mostrar estrellas amarillas
function mostrarEstrellas(voto) {
  const estrellas = Math.round(voto / 2);
  let html = "";
  for (let i = 0; i < 5; i++) {
    html += `<span class="fa fa-star${i < estrellas ? ' checked' : ''}"></span>`;
  }
  return html;
}

// 🟨 Toggle info debajo del li clickeado
function toggleInfoDebajo(pelicula, li) {
  const infoExistente = document.querySelector(".infoExtra");

  if (infoExistente && infoExistente.previousElementSibling === li) {
    infoExistente.remove();
    return;
  }

  if (infoExistente) infoExistente.remove();

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("infoExtra");
  infoDiv.innerHTML = `
    <p><strong>Descripción:</strong> ${pelicula.overview}</p>
    <p><strong>Géneros:</strong> ${pelicula.genres.join(", ")}</p>
    <div class="dropdown mt-2">
      <button class="btn btn-dark btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
        Más información
      </button>
      <ul class="dropdown-menu dropdown-menu-dark">
        <li><span class="dropdown-item-text">📅 Año: ${pelicula.release_date.slice(0, 4)}</span></li>
        <li><span class="dropdown-item-text">⏱ Duración: ${pelicula.runtime} min</span></li>
        <li><span class="dropdown-item-text">💰 Presupuesto: $${pelicula.budget.toLocaleString()}</span></li>
        <li><span class="dropdown-item-text">🎟️ Ganancias: $${pelicula.revenue.toLocaleString()}</span></li>
      </ul>
    </div>
  `;

  li.after(infoDiv);

  // 🔹 Inicializar el dropdown dinámico de Bootstrap
  const dropdownEl = infoDiv.querySelector('.dropdown-toggle');
  new bootstrap.Dropdown(dropdownEl);
}

