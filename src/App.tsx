import ProductoForm from './components/ProductoForm'

function App() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20, fontFamily: 'sans-serif' }}>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <ProductoForm />
    </div>
  )
}

export default App
