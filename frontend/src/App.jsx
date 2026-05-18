import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000/api/products';

function App() {
  const [productos, setProductos] = useState([]);
  const [sku, setSku] = useState('');
  const [nombre, setNombre] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(json => setProductos(json.data ?? []))
      .catch(err => console.error('Error cargando productos', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const nuevo = { sku, nombre, stock: parseInt(stock) || 0 };

    try {
      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevo)
      });

      if (resp.ok) {
        const json = await resp.json();
        setProductos([...productos, json.data]);
        setSku('');
        setNombre('');
        setStock('');
      } else {
        const err = await resp.json();
        setError(err.message || 'Error al crear producto');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <h1>📦 Sistema de Inventario</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20, padding: 20, background: 'white', borderRadius: 8 }}>
        <h2>Agregar Producto</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <input
          type="text"
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          required
          style={{ margin: 5, padding: 8 }}
        />
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={{ margin: 5, padding: 8 }}
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ margin: 5, padding: 8 }}
        />
        <button type="submit" style={{ margin: 5, padding: 8, background: '#007bff', color: 'white', border: 'none', borderRadius: 4 }}>
          Agregar
        </button>
      </form>

      <h2>Lista de Productos</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>SKU</th>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>Nombre</th>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>Stock</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{p.id}</td>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{p.sku}</td>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{p.nombre}</td>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;