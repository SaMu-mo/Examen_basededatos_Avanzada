import { useState } from 'react'
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto } from '../types'

function FiltroTecnologia() {
  const [activo, setActivo] = useState(false)
  const [productos, setProductos] = useState<Producto[]>([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const consultar = async () => {
    setError('')
    setCargando(true)
    try {
      const q = query(
        collection(db, 'productos'),
        where('categoria', '==', 'Tecnología'),
        where('stock', '>', 0),
        orderBy('stock', 'asc'),
      )
      const snap = await getDocs(q)
      setProductos(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Producto))
      setActivo(true)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setCargando(false)
    }
  }

  const celda = { padding: 8, borderBottom: '1px solid #ddd', textAlign: 'left' as const }

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>Consulta filtrada</h2>
      <button onClick={consultar} disabled={cargando} style={{ padding: '8px 16px' }}>
        {cargando ? 'Consultando...' : 'Mostrar Tecnología con stock disponible'}
      </button>
      {activo && (
        <button onClick={() => setActivo(false)} style={{ padding: '8px 16px', marginLeft: 8 }}>
          Ocultar
        </button>
      )}
      <p style={{ fontSize: 13, color: '#555' }}>
        where("categoria", "==", "Tecnología") · where("stock", "&gt;", 0) · orderBy("stock", "asc")
      </p>
      {error && <p style={{ color: 'crimson', wordBreak: 'break-all' }}>{error}</p>}
      {activo && (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={celda}>Nombre</th>
              <th style={celda}>Categoría</th>
              <th style={celda}>Precio</th>
              <th style={celda}>Stock</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td style={celda}>{p.nombre}</td>
                <td style={celda}>{p.categoria}</td>
                <td style={celda}>${p.precio}</td>
                <td style={celda}>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {activo && productos.length === 0 && <p>No hay productos que cumplan las condiciones.</p>}
    </div>
  )
}

export default FiltroTecnologia
