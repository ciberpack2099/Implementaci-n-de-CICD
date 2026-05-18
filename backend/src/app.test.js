const request = require('supertest');
const app = require('./app');

test('GET /api/products devuelve lista vacía inicialmente', async () => {
  const res = await request(app).get('/api/products');
  expect(res.status).toBe(200);
  expect(res.body.data).toEqual([]);
});

test('POST /api/products crea un producto válido', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ sku: 'C-001', nombre: 'Teclado', stock: 5 });

  expect(res.status).toBe(201);
  expect(res.body.data.sku).toBe('C-001');
  expect(res.body.data.nombre).toBe('Teclado');
  expect(res.body.data.stock).toBe(5);
});

test('POST /api/products devuelve 400 si faltan campos', async () => {
  const res = await request(app)
    .post('/api/products')
    .send({ sku: 'SIN-NOMBRE' });

  expect(res.status).toBe(400);
  expect(res.body.error).toBe('VALIDATION_ERROR');
});