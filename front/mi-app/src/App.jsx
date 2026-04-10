import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Welcome</h1>
      <p>Test API productos</p>
      <button onClick={() => navigate('/productos')}>
        Ver productos
      </button>
    </div>
  )
}

function Productos() {
  const navigate = useNavigate()
  const [productos, setProductos] = useState([
    { id: 1, name: "Remera", price: 5000, stock: 10 },
    { id: 2, name: "Pantalon", price: 12000, stock: 5 },
    { id: 3, name: "Zapatillas", price: 25000, stock: 3 },
  ])
  const [desdeApi, setDesdeApi] = useState(false)

  const cargarDesdeApi = () => {
    fetch("http://127.0.0.1:8000/products")
      .then(res => res.json())
      .then(data => {
        setProductos(data)
        setDesdeApi(true)
      })
      .catch(err => console.error("Error al traer productos:", err))
  }

  return (
    <div>
      <h1>Productos</h1>
      <button onClick={() => navigate('/')}>Volver</button>
      {' '}
      <button onClick={cargarDesdeApi}>Cargar desde API</button>
      {desdeApi && <p><small>Datos cargados desde la API</small></p>}
      <ul>
        {productos.map(p => (
          <li key={p.id}>
            {p.name} - ${p.price} - Stock: {p.stock}
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/productos" element={<Productos />} />
    </Routes>
  )
}

export default App
