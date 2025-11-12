// Variables globales
let notas = JSON.parse(localStorage.getItem("notas")) || [];
let paletaDesplegada = false;

// Elementos del DOM
const btnAgregar = document.querySelector(".btn-agregar");
const notasCuadro = document.getElementById("notas-cuadro");
const inputBuscar = document.querySelector(".input-buscar");
const paletaColor = document.querySelector(".paleta-color");
const colores = document.querySelectorAll(".opt-color");

// Inicializar la aplicación
document.addEventListener("DOMContentLoaded", () => {
  cargarNotas();
  agregarEventListeners();
});

// Event Listeners
function agregarEventListeners() {
  // Botón agregar - desplegar paleta de colores
  btnAgregar.addEventListener("click", togglePaletaColores);

  // Selección de colores - crear nota
  colores.forEach((color) => {
    color.addEventListener("click", (e) => {
      e.stopPropagation();
      const colorSeleccionado = window.getComputedStyle(color).backgroundColor;
      crearNuevaNota(colorSeleccionado);
      cerrarPaletaColores();
    });
  });

  // Cerrar paleta al hacer clic fuera
  document.addEventListener("click", (e) => {
    if (
      paletaDesplegada &&
      !paletaColor.contains(e.target) &&
      !btnAgregar.contains(e.target)
    ) {
      cerrarPaletaColores();
    }
  });
}

// Toggle paleta de colores
function togglePaletaColores() {
  if (paletaDesplegada) {
    cerrarPaletaColores();
  } else {
    abrirPaletaColores();
  }
}

// Abrir paleta de colores con animación
function abrirPaletaColores() {
  paletaDesplegada = true;
  btnAgregar.classList.add("rotado");
  paletaColor.classList.add("desplegada");

  // Animar cada color con delay
  colores.forEach((color, index) => {
    setTimeout(() => {
      color.classList.add("visible");
    }, index * 50);
  });
}

// Cerrar paleta de colores con animación
function cerrarPaletaColores() {
  paletaDesplegada = false;
  btnAgregar.classList.remove("rotado");

  // Remover clase visible de los colores
  colores.forEach((color) => {
    color.classList.remove("visible");
  });

  // Esperar a que termine la animación antes de remover la clase desplegada
  setTimeout(() => {
    paletaColor.classList.remove("desplegada");
  }, 200);
}

// Crear una nueva nota
function crearNuevaNota(color) {
  const nuevaNota = {
    id: Date.now(),
    titulo: "",
    contenido: "",
    color: color,
    fecha: new Date().toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  };

  notas.unshift(nuevaNota);
  guardarNotas();
  renderizarNotas();

  // Enfocar el textarea de la nueva nota después de un pequeño delay
  setTimeout(() => {
    const nuevaNotaElement = notasCuadro.querySelector(
      `[data-id="${nuevaNota.id}"]`
    );
    if (nuevaNotaElement) {
      const textarea = nuevaNotaElement.querySelector(".nota-input");
      textarea.focus();
    }
  }, 300);
}

// Renderizar todas las notas
function renderizarNotas(notasFiltradas = null) {
  notasCuadro.innerHTML = "";
  const notasAMostrar = notasFiltradas || notas;

  notasAMostrar.forEach((nota, index) => {
    const notaElement = crearElementoNota(nota, index);
    notasCuadro.appendChild(notaElement);

    // Animación de entrada con delay escalonado
    setTimeout(() => {
      notaElement.style.opacity = "1";
    }, index * 50);
  });
}

// Crear elemento HTML de una nota
function crearElementoNota(nota, index) {
  const notaDiv = document.createElement("div");
  notaDiv.className = "nota-card";
  notaDiv.setAttribute("data-id", nota.id);
  notaDiv.style.backgroundColor = nota.color;
  notaDiv.style.opacity = "0";

  notaDiv.innerHTML = `
        <textarea 
            class="nota-input" 
            placeholder="Escribe tu nota aquí..."
            maxlength="500"
        >${nota.contenido}</textarea>
        <div class="nota-footer">
            <span class="nota-fecha">${nota.fecha}</span>
        </div>
    `;

  // Event listener para editar
  const textarea = notaDiv.querySelector(".nota-input");
  textarea.addEventListener("input", (e) => {
    actualizarNota(nota.id, e.target.value);
  });

  return notaDiv;
}

// Actualizar contenido de una nota
function actualizarNota(id, contenido) {
  const nota = notas.find((n) => n.id === id);
  if (nota) {
    nota.contenido = contenido;
    guardarNotas();
  }
}

// Cargar notas desde localStorage
function cargarNotas() {
  renderizarNotas();
}

// Guardar notas en localStorage
function guardarNotas() {
  localStorage.setItem("notas", JSON.stringify(notas));
}

// Agregar estilos CSS adicionales dinámicamente
const estilosAdicionales = `
    .notas {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 24px;
        padding: 24px 80px;
        max-width: 1400px;
    }

    .nota-card {
        border-radius: 16px;
        padding: 24px;
        min-height: 200px;
        position: relative;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
    }

    .nota-input {
        width: 100%;
        border: none;
        background: none;
        outline: none;
        font-size: 15px;
        color: #333;
        resize: none;
        font-family: inherit;
        flex: 1;
        line-height: 1.6;
    }

    .nota-input::placeholder {
        color: rgba(0, 0, 0, 0.4);
    }

    .nota-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 16px;
        padding-top: 12px;
    }

    .nota-fecha {
        font-size: 12px;
        color: rgba(0, 0, 0, 0.6);
        font-weight: 500;
    }

    .btn-agregar {
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .btn-agregar:hover {
        transform: scale(1.1);
        background-color: #555;
    }

    .btn-agregar:active {
        transform: scale(0.95);
    }

    .btn-agregar.rotado {
        transform: rotate(180deg);
    }

    .btn-agregar.rotado:hover {
        transform: rotate(180deg) scale(1);
    }

    .paleta-color {
    pointer-events: none;
    }

    .paleta-color.desplegada {
    pointer-events: all;
    }

    .opt-color {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: scale(0) translateY(-10px);
    pointer-events: none;
    }

    .paleta-color.desplegada .opt-color {
    pointer-events: all;
    }

    .opt-color.visible {
    opacity: 1;
    transform: scale(1) translateY(0);
    }

    .opt-color:hover {
    transform: scale(1.2) translateY(0);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .opt-color:active {
    transform: scale(1.1) translateY(0);
    }
    `;

// Agregar los estilos al documento
const styleSheet = document.createElement("style");
styleSheet.textContent = estilosAdicionales;
document.head.appendChild(styleSheet);
