import { useState } from 'react'
import type { FormEvent } from 'react'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase'
import { CATEGORIAS } from '../types'

function ProductoForm() {
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState(CATEGORIAS[0])
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const registrar = async (e: FormEvent) => {
    e.preventDefault()
    setMensaje('')
    setError('')

    const precioNum = Number(precio)
    const stockNum = Number(stock)

    if (nombre.trim() === '') {
      setError('El nombre es obligatorio')
      return
    }
    if (precio === '' || isNaN(precioNum) || precioNum < 0) {
      setError('El precio no puede ser negativo')
      return
    }
    if (stock === '' || isNaN(stockNum) || stockNum < 0) {
      setError('El stock no puede ser negativo')
      return
    }

    try {
      setGuardando(true)
      const ref = await addDoc(collection(db, 'productos'), {
        nombre: nombre.trim(),
        categoria,
        precio: precioNum,
        stock: stockNum,
      })
      setMensaje(`Producto registrado con id ${ref.id}`)
      setNombre('')
      setCategoria(CATEGORIAS[0])
      setPrecio('')
      setStock('')
    } catch (err) {
      setError('Error al registrar: ' + (err as Error).message)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form onSubmit={registrar} style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>Registrar producto</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <label>
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} style={{ width: '100%', padding: 6 }} />
        </label>
        <label>
          Categoría
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ width: '100%', padding: 6 }}>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Precio
          <input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} style={{ width: '100%', padding: 6 }} />
        </label>
        <label>
          Stock
          <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} style={{ width: '100%', padding: 6 }} />
        </label>
      </div>
      <button type="submit" disabled={guardando} style={{ marginTop: 12, padding: '8px 16px' }}>
        {guardando ? 'Guardando...' : 'Registrar'}
      </button>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
    </form>
  )
}

export default ProductoForm
