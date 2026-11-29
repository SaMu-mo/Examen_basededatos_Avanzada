import { useState } from 'react'
import ProductoForm from './components/ProductoForm'
import ProductoList from './components/ProductoList'
import FiltroTecnologia from './components/FiltroTecnologia'

function App() {
  const [editarId, setEditarId] = useState<string | null>(null)
  const [recargar, setRecargar] = useState(0)

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20, fontFamily: 'sans-serif' }}>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <ProductoForm
        editarId={editarId}
        onGuardado={() => {
          setEditarId(null)
          setRecargar((r) => r + 1)
        }}
        onCancelar={() => setEditarId(null)}
      />
      <ProductoList
        recargar={recargar}
        onEditar={(id) => setEditarId(id)}
        onEliminado={(id) => {
          if (id === editarId) setEditarId(null)
        }}
      />
      <FiltroTecnologia />
    </div>
  )
}

export default App
