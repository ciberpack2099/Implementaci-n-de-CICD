const { crearProducto, listarProductos } = require('./inventoryService');

test('crearProducto agrega un producto válido', () => {
  const nuevo = crearProducto({ sku: 'A-001', nombre: 'Laptop', stock: 10 });
  expect(nuevo.sku).toBe('A-001');
  expect(nuevo.nombre).toBe('Laptop');
  expect(nuevo.stock).toBe(10);
  expect(nuevo.id).toBeDefined();
});

test('listarProductos devuelve todos los productos', () => {
  crearProducto({ sku: 'B-001', nombre: 'Mouse' });
  const lista = listarProductos();
  expect(lista.length).toBeGreaterThan(0);
});

test('lanza error si falta sku o nombre', () => {
  expect(() => crearProducto({ sku: 'A-002' }))
    .toThrow('SKU y nombre son obligatorios');
  expect(() => crearProducto({ nombre: 'Monitor' }))
    .toThrow('SKU y nombre son obligatorios');
});