const products = [];
let nextId = 1;

function crearProducto(data) {
  const { sku, nombre, stock = 0 } = data;

  if (!sku || !nombre) {
    throw new Error('SKU y nombre son obligatorios');
  }

  const nuevo = {
    id: nextId++,
    sku,
    nombre,
    stock: stock || 0
  };

  products.push(nuevo);
  return nuevo;
}

function listarProductos() {
  return [...products];
}

module.exports = {
  crearProducto,
  listarProductos
};