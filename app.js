const recursos = [
  { id: 1, titulo: "Guía completa de Flexbox", categoria: "HTML/CSS", minutos: 8, etiquetas: ["css", "layout", "diseño"], favorito: false },
  { id: 2, titulo: "Manipulación moderna del DOM", categoria: "JavaScript", minutos: 12, etiquetas: ["dom", "eventos", "js"], favorito: true },
  { id: 3, titulo: "Navegación por teclado y ARIA", categoria: "Accesibilidad", minutos: 10, etiquetas: ["a11y", "teclado", "aria"], favorito: false },
  { id: 4, titulo: "CSS Grid en 15 minutos", categoria: "HTML/CSS", minutos: 15, etiquetas: ["css", "grid", "responsive"], favorito: false },
  { id: 5, titulo: "Métodos de arreglos en ES6+", categoria: "JavaScript", minutos: 9, etiquetas: ["arrays", "filter", "sort"], favorito: false },
  { id: 6, titulo: "Contraste de color y legibilidad", categoria: "Accesibilidad", minutos: 6, etiquetas: ["color", "wcag", "diseño"], favorito: false }
];

const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");
const resetBtn = document.getElementById("reset-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const catalogGrid = document.getElementById("catalog-grid");
const statusBar = document.getElementById("status-bar");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");

function obtenerRecursosFiltrados() {
  const textoBusqueda = searchInput.value.trim().toLowerCase();
  const categoriaSeleccionada = categorySelect.value;
  const ordenSeleccionado = sortSelect.value;

  const filtrados = recursos.filter((item) => {
    const coincideCategoria = categoriaSeleccionada === "todas" || item.categoria === categoriaSeleccionada;
    const coincideTexto =
      item.titulo.toLowerCase().includes(textoBusqueda) ||
      item.etiquetas.some((tag) => tag.includes(textoBusqueda));

    return coincideCategoria && coincideTexto;
  });

  if (ordenSeleccionado === "tiempo-asc") {
    return filtrados.toSorted((a, b) => a.minutos - b.minutos);
  }
  if (ordenSeleccionado === "tiempo-desc") {
    return filtrados.toSorted((a, b) => b.minutos - a.minutos);
  }

  return filtrados;
}

function renderizarCatalogo(lista) {
  catalogGrid.innerHTML = "";

  if (/[<>{}]/.test(searchInput.value)) {
    statusBar.textContent = "Error en la consulta.";
    emptyMessage.textContent = "Por favor, evita usar caracteres especiales como <, > o llaves.";
    emptyState.hidden = false;
    return;
  }

  if (lista.length === 0) {
    statusBar.textContent = "0 recursos encontrados.";
    emptyMessage.textContent = "No se encontraron recursos que coincidan con tu búsqueda.";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const totalFavoritos = recursos.filter((r) => r.favorito).length;
  statusBar.textContent = `Mostrando ${lista.length} de ${recursos.length} recursos (${totalFavoritos} guardados en favoritos).`;

  const fragmento = document.createDocumentFragment();

  lista.forEach((recurso) => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="card-header">
        <span class="badge">${recurso.categoria}</span>
        <button type="button" class="fav-btn" data-id="${recurso.id}" aria-pressed="${recurso.favorito}">
          ${recurso.favorito ? "★ Guardado" : "☆ Guardar"}
        </button>
      </div>
      <h2>${recurso.titulo}</h2>
      <p class="card-meta">Lectura estimada: ${recurso.minutos} min • Etiquetas: ${recurso.etiquetas.join(", ")}</p>
    `;

    fragmento.appendChild(card);
  });

  catalogGrid.appendChild(fragmento);
}

function actualizarInterfaz() {
  const resultados = obtenerRecursosFiltrados();
  renderizarCatalogo(resultados);
}

function limpiarFiltros() {
  searchInput.value = "";
  categorySelect.value = "todas";
  sortSelect.value = "relevancia";
  actualizarInterfaz();
  searchInput.focus();
}

searchInput.addEventListener("input", actualizarInterfaz);
categorySelect.addEventListener("change", actualizarInterfaz);
sortSelect.addEventListener("change", actualizarInterfaz);
resetBtn.addEventListener("click", limpiarFiltros);
emptyResetBtn.addEventListener("click", limpiarFiltros);

catalogGrid.addEventListener("click", (evento) => {
  const botonFav = evento.target.closest(".fav-btn");
  if (!botonFav) return;

  const idRecurso = Number(botonFav.dataset.id);
  const recurso = recursos.find((item) => item.id === idRecurso);

  if (recurso) {
    recurso.favorito = !recurso.favorito;
    actualizarInterfaz();
  }
});

actualizarInterfaz();