import { useEffect, useState } from 'react'
import { collection, getDocs, limit, orderBy, query, startAfter } from 'firebase/firestore'
import type { QueryDocumentSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import type { Producto } from '../types'

const POR_PAGINA = 5

function Paginacion() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [pagina, setPagina] = useState(0)
  const [cursores, setCursores] = useState<QueryDocumentSnapshot[]>([])
  const [hayMas, setHayMas] = useState(false)
  const [cargando, setCargando] = useState(false)

  const cargarPagina = async (numero: number, lista: QueryDocumentSnapshot[]) => {
    setCargando(true)
    const base = collection(db, 'productos')
    const q =
      numero === 0
        ? query(base, orderBy('nombre', 'asc'), limit(POR_PAGINA))
        : query(base, orderBy('nombre', 'asc'), startAfter(lista[numero - 1]), limit(POR_PAGINA))
    const snap = await getDocs(q)
    if (snap.empty && numero > 0) {
      setHayMas(false)
      setCargando(false)
      return
    }
    const nuevos = [...lista]
    nuevos[numero] = snap.docs[snap.docs.length - 1]
    setCursores(nuevos)
    setProductos(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Producto))
    setPagina(numero)
    setHayMas(snap.docs.length === POR_PAGINA)
    setCargando(false)
  }

  useEffect(() => {
    cargarPagina(0, [])
  }, [])

  const celda = { padding: 8, borderBottom: '1px solid #ddd', textAlign: 'left' as const }

  return (
    <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>Listado paginado (5 por página, orden por nombre)</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={celda}>#</th>
            <th style={celda}>Nombre</th>
            <th style={celda}>Categoría</th>
            <th style={celda}>Precio</th>
            <th style={celda}>Stock</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p, i) => (
            <tr key={p.id}>
              <td style={celda}>{pagina * POR_PAGINA + i + 1}</td>
              <td style={celda}>{p.nombre}</td>
              <td style={celda}>{p.categoria}</td>
              <td style={celda}>${p.precio}</td>
              <td style={celda}>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => cargarPagina(pagina - 1, cursores)} disabled={pagina === 0 || cargando} style={{ padding: '8px 16px' }}>
          Anterior
        </button>
        <span>Página {pagina + 1}</span>
        <button onClick={() => cargarPagina(pagina + 1, cursores)} disabled={!hayMas || cargando} style={{ padding: '8px 16px' }}>
          Siguiente
        </button>
      </div>
    </div>
  )
}

export default Paginacion
