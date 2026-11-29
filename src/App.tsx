import { useState } from 'react'
import ProductoForm from './components/ProductoForm'
import ProductoList from './components/ProductoList'
import FiltroTecnologia from './components/FiltroTecnologia'
import Paginacion from './components/Paginacion'

function App() {
  const [editarId, setEditarId] = useState<string | null>(null)
  const [mostrarLista, setMostrarLista] = useState(true)

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20, fontFamily: 'sans-serif' }}>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <ProductoForm
        editarId={editarId}
        onGuardado={() => setEditarId(null)}
        onCancelar={() => setEditarId(null)}
      />
      <button onClick={() => setMostrarLista(!mostrarLista)} style={{ marginBottom: 12, padding: '8px 16px' }}>
        {mostrarLista ? 'Ocultar listado (cancela la suscripción)' : 'Mostrar listado en tiempo real'}
      </button>
      {mostrarLista && (
        <ProductoList
          onEditar={(id) => setEditarId(id)}
          onEliminado={(id) => {
            if (id === editarId) setEditarId(null)
          }}
        />
      )}
      <FiltroTecnologia />
      <Paginacion />
    </div>
  )
}

export default App
