// JSON de productos (array de objetos)
const productos = [
  {
    id: 1,
    nombre: "Mouse inalámbrico",
    precio: 8900,
    descripcion: "Mouse compacto con receptor USB y batería AA.",
  },
  {
    id: 2,
    nombre: "Teclado mecánico",
    precio: 24900,
    descripcion: "Switches táctiles, retroiluminación y layout español.",
  },
  {
    id: 3,
    nombre: "Audífonos Bluetooth",
    precio: 17900,
    descripcion: "Cancelación de ruido básica y estuche de carga.",
  },
  {
    id: 4,
    nombre: "Webcam 1080p",
    precio: 15900,
    descripcion: "Autoenfoque, micrófono integrado y clip para monitor.",
  },
  {
    id: 5,
    nombre: "Base para laptop",
    precio: 9900,
    descripcion: "Aluminio, altura ajustable y mejor ventilación.",
  },
];

// Helpers
function formatearPrecioCRC(valor) {
  // Formato CRC (Costa Rica)
  return new Intl.NumberFormat("es-CR", {
    style: "currency",
    currency: "CRC",
    maximumFractionDigits: 0,
  }).format(valor);
}

function renderTabla(lista) {
  const tbody = document.getElementById("tbodyProductos");

  // Limpia la tabla
  tbody.innerHTML = "";

  // Si no hay datos, mostramos fila vacía
  if (!lista || lista.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="text-center text-muted py-4">
          No hay productos para mostrar
        </td>
      </tr>
    `;
    return;
  }

  // Render de filas
  const filasHTML = lista
    .map(
      (p) => `
      <tr>
        <td class="fw-semibold">${p.id}</td>
        <td>${p.nombre}</td>
        <td>${formatearPrecioCRC(p.precio)}</td>
        <td class="text-muted">${p.descripcion}</td>
      </tr>
    `
    )
    .join("");

  tbody.innerHTML = filasHTML;
}

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
  renderTabla(productos);

  // Botón para re-render (por si luego lo extendés a fetch o filtros)
  document.getElementById("btnRecargar").addEventListener("click", () => {
    renderTabla(productos);
  });
});
