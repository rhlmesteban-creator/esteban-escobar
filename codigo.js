let inventario = JSON.parse(localStorage.getItem('inventario')) || [];

const formulario = document.getElementById('inventarioForm');
const tabla = document.getElementById('tablaInventario');
const totalEl = document.getElementById('totalInventario');
const tableEmpty = document.getElementById('tableEmpty');

mostrarInventario();

formulario.addEventListener('submit', e => {
  e.preventDefault();

  const producto = document.getElementById('producto').value.trim();
  const precio = Number(document.getElementById('precio').value);
  const tipo = document.querySelector('input[name="tipo"]:checked').value;
  const cantidad = Number(document.getElementById('cantidad').value);

  let item = inventario.find(p => p.producto.toLowerCase() === producto.toLowerCase());

  if (!item) {
    item = { producto, precio, entradas: 0, salidas: 0, saldo: 0 };
    inventario.push(item);
  }

  if (tipo === 'entrada') item.entradas += cantidad;
  else item.salidas += cantidad;

  item.saldo = item.entradas - item.salidas;

  guardar();
  mostrarInventario();
  formulario.reset();
});

function guardar() {
  localStorage.setItem('inventario', JSON.stringify(inventario));
}

function mostrarInventario() {
  tabla.innerHTML = '';
  let total = 0;

  inventario.forEach(item => {
    const valorTotal = item.saldo * item.precio;
    total += valorTotal;

    const neg = item.saldo < 0 ? 'class="neg"' : '';
    tabla.innerHTML += `
      <tr>
        <td>${item.producto}</td>
        <td>$${item.precio.toLocaleString('es-CO')}</td>
        <td>${item.entradas}</td>
        <td>${item.salidas}</td>
        <td ${neg}>${item.saldo}</td>
        <td>$${valorTotal.toLocaleString('es-CO')}</td>
      </tr>
    `;
  });

  totalEl.textContent = '$' + total.toLocaleString('es-CO');
  tableEmpty.style.display = inventario.length === 0 ? 'block' : 'none';
}

document.getElementById('exportar').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(inventario, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'inventario.json';
  a.click();
});

document.getElementById('importarArchivo').addEventListener('change', function(e) {
  const archivo = e.target.files[0];
  if (!archivo) return;
  const lector = new FileReader();
  lector.onload = ev => {
    inventario = JSON.parse(ev.target.result);
    guardar();
    mostrarInventario();
  };
  lector.readAsText(archivo);
});
