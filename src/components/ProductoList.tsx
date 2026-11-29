import { useEffect, useState } from 'react'
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto } from '../types'

interface Props {
  recargar: number
  onEditar: (id: string) => void
  onEliminado: (id: string) => void
}

function ProductoList({ recargar, onEditar, onEliminado }: Props) {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(true)
  const [confirmarId, setConfirmarId] = useState<string | null>(null)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    setCargando(true)
    getDocs(collection(db, 'productos')).then((snap) => {
      setProductos(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Producto))
      setCargando(false)
    })
  }, [recargar])

  const eliminar = async (id: string) => {
    await deleteDoc(doc(db, 'productos', id))
    setConfirmarId(null)
    setProductos((lista) => lista.filter((p) => p.id !== id))
    setMensaje('Producto eliminado de Firestore')
    onEliminado(id)
  }

  const celda = { padding: 8, borderBottom: '1px solid #ddd', textAlign: 'left' as const }

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>Productos ({productos.length})</h2>
      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
      {cargando ? (
        <p>Cargando...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={celda}>Nombre</th>
              <th style={celda}>Categoría</th>
              <th style={celda}>Precio</th>
              <th style={celda}>Stock</th>
              <th style={celda}>Proveedor</th>
              <th style={celda}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id}>
                <td style={celda}>{p.nombre}</td>
                <td style={celda}>{p.categoria}</td>
                <td style={celda}>${p.precio}</td>
                <td style={celda}>{p.stock}</td>
                <td style={celda}>{p.proveedor ? `${p.proveedor.nombre} (${p.proveedor.ciudad})` : '-'}</td>
                <td style={celda}>
                  {confirmarId === p.id ? (
                    <>
                      <span>¿Eliminar? </span>
                      <button onClick={() => eliminar(p.id)}>Sí</button>
                      <button onClick={() => setConfirmarId(null)} style={{ marginLeft: 4 }}>No</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => onEditar(p.id)}>Editar</button>
                      <button onClick={() => setConfirmarId(p.id)} style={{ marginLeft: 4 }}>Eliminar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default ProductoList
