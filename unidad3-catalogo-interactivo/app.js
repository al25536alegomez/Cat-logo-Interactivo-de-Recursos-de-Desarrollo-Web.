{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // 1. DATOS ESTRUCTURADOS (Arreglo de objetos)\
const recursos = [\
  \{ id: 1, titulo: "Gu\'eda completa de Flexbox", categoria: "HTML/CSS", minutos: 8, etiquetas: ["css", "layout", "dise\'f1o"], favorito: false \},\
  \{ id: 2, titulo: "Manipulaci\'f3n moderna del DOM", categoria: "JavaScript", minutos: 12, etiquetas: ["dom", "eventos", "js"], favorito: true \},\
  \{ id: 3, titulo: "Navegaci\'f3n por teclado y ARIA", categoria: "Accesibilidad", minutos: 10, etiquetas: ["a11y", "teclado", "aria"], favorito: false \},\
  \{ id: 4, titulo: "CSS Grid en 15 minutos", categoria: "HTML/CSS", minutos: 15, etiquetas: ["css", "grid", "responsive"], favorito: false \},\
  \{ id: 5, titulo: "M\'e9todos de arreglos en ES6+", categoria: "JavaScript", minutos: 9, etiquetas: ["arrays", "filter", "sort"], favorito: false \},\
  \{ id: 6, titulo: "Contraste de color y legibilidad", categoria: "Accesibilidad", minutos: 6, etiquetas: ["color", "wcag", "dise\'f1o"], favorito: false \}\
];\
\
// Referencias del DOM\
const searchInput = document.getElementById("search-input");\
const categorySelect = document.getElementById("category-select");\
const sortSelect = document.getElementById("sort-select");\
const resetBtn = document.getElementById("reset-btn");\
const emptyResetBtn = document.getElementById("empty-reset-btn");\
const catalogGrid = document.getElementById("catalog-grid");\
const statusBar = document.getElementById("status-bar");\
const emptyState = document.getElementById("empty-state");\
const emptyMessage = document.getElementById("empty-message");\
\
// 2. FUNCI\'d3N DE PROCESAMIENTO (Responsabilidad: filtrar y ordenar datos)\
function obtenerRecursosFiltrados() \{\
  const textoBusqueda = searchInput.value.trim().toLowerCase();\
  const categoriaSeleccionada = categorySelect.value;\
  const ordenSeleccionado = sortSelect.value;\
\
  // Filtrado combinado\
  const filtrados = recursos.filter((item) => \{\
    const coincideCategoria = categoriaSeleccionada === "todas" || item.categoria === categoriaSeleccionada;\
    const coincideTexto =\
      item.titulo.toLowerCase().includes(textoBusqueda) ||\
      item.etiquetas.some((tag) => tag.includes(textoBusqueda)); // Investigaci\'f3n: Array.prototype.some()\
\
    return coincideCategoria && coincideTexto;\
  \});\
\
  // Ordenamiento inmutable (Investigaci\'f3n: Array.prototype.toSorted())\
  if (ordenSeleccionado === "tiempo-asc") \{\
    return filtrados.toSorted((a, b) => a.minutos - b.minutos);\
  \}\
  if (ordenSeleccionado === "tiempo-desc") \{\
    return filtrados.toSorted((a, b) => b.minutos - a.minutos);\
  \}\
\
  return filtrados;\
\}\
\
// 3. FUNCI\'d3N DE RENDERIZADO (Responsabilidad: actualizar el DOM y estados)\
function renderizarCatalogo(lista) \{\
  catalogGrid.innerHTML = "";\
\
  // Validaci\'f3n de estado de error (b\'fasqueda con caracteres inv\'e1lidos)\
  if (/[<>\{\}]/.test(searchInput.value)) \{\
    statusBar.textContent = "Error en la consulta.";\
    emptyMessage.textContent = "Por favor, evita usar caracteres especiales como <, > o llaves.";\
    emptyState.hidden = false;\
    return;\
  \}\
\
  // Estado vac\'edo\
  if (lista.length === 0) \{\
    statusBar.textContent = "0 recursos encontrados.";\
    emptyMessage.textContent = "No se encontraron recursos que coincidan con tu b\'fasqueda.";\
    emptyState.hidden = false;\
    return;\
  \}\
\
  // Estado con resultados\
  emptyState.hidden = true;\
  const totalFavoritos = recursos.filter((r) => r.favorito).length;\
  statusBar.textContent = `Mostrando $\{lista.length\} de $\{recursos.length\} recursos ($\{totalFavoritos\} guardados en favoritos).`;\
\
  // Investigaci\'f3n DOM: DocumentFragment para inserci\'f3n en lote sin reflujos m\'faltiples\
  const fragmento = document.createDocumentFragment();\
\
  lista.forEach((recurso) => \{\
    const card = document.createElement("article");\
    card.className = "card";\
\
    card.innerHTML = `\
      <div class="card-header">\
        <span class="badge">$\{recurso.categoria\}</span>\
        <button type="button" class="fav-btn" data-id="$\{recurso.id\}" aria-pressed="$\{recurso.favorito\}">\
          $\{recurso.favorito ? "\uc0\u9733  Guardado" : "\u9734  Guardar"\}\
        </button>\
      </div>\
      <h2>$\{recurso.titulo\}</h2>\
      <p class="card-meta">Lectura estimada: $\{recurso.minutos\} min \'95 Etiquetas: $\{recurso.etiquetas.join(", ")\}</p>\
    `;\
\
    fragmento.appendChild(card);\
  \});\
\
  catalogGrid.appendChild(fragmento);\
\}\
\
// Funci\'f3n coordinadora\
function actualizarInterfaz() \{\
  const resultados = obtenerRecursosFiltrados();\
  renderizarCatalogo(resultados);\
\}\
\
function limpiarFiltros() \{\
  searchInput.value = "";\
  categorySelect.value = "todas";\
  sortSelect.value = "relevancia";\
  actualizarInterfaz();\
  searchInput.focus(); // Accesibilidad: devuelve el foco al buscador\
\}\
\
// 4. EVENTOS (M\'e1s de 3 interacciones)\
// Interacci\'f3n 1: Filtrado en tiempo real al escribir\
searchInput.addEventListener("input", actualizarInterfaz);\
\
// Interacci\'f3n 2: Filtrado por categor\'eda y ordenamiento\
categorySelect.addEventListener("change", actualizarInterfaz);\
sortSelect.addEventListener("change", actualizarInterfaz);\
\
// Interacci\'f3n 3: Reinicio de controles\
resetBtn.addEventListener("click", limpiarFiltros);\
emptyResetBtn.addEventListener("click", limpiarFiltros);\
\
// Interacci\'f3n 4 (Investigaci\'f3n Eventos): Delegaci\'f3n de eventos en el contenedor padre\
catalogGrid.addEventListener("click", (evento) => \{\
  const botonFav = evento.target.closest(".fav-btn");\
  if (!botonFav) return;\
\
  const idRecurso = Number(botonFav.dataset.id);\
  const recurso = recursos.find((item) => item.id === idRecurso);\
\
  if (recurso) \{\
    recurso.favorito = !recurso.favorito;\
    actualizarInterfaz();\
  \}\
\});\
\
// Inicializaci\'f3n\
actualizarInterfaz();}
