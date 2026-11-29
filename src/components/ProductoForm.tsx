import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { addDoc, collection, doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { CATEGORIAS } from '../types'

interface Props {
  editarId: string | null
  onGuardado: () => void
  onCancelar: () => void
}

function ProductoForm({ editarId, onGuardado, onCancelar }: Props) {
  const [nombre, setNombre] = useState('')
  const [categoria, setCategoria] = useState(CATEGORIAS[0])
  const [precio, setPrecio] = useState('')
  const [stock, setStock] = useState('')
  const [provNombre, setProvNombre] = useState('')
  const [provCiudad, setProvCiudad] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const limpiar = () => {
    setNombre('')
    setCategoria(CATEGORIAS[0])
    setPrecio('')
    setStock('')
    setProvNombre('')
    setProvCiudad('')
  }

  useEffect(() => {
    if (!editarId) {
      limpiar()
      return
    }
    setMensaje('')
    setError('')
    getDoc(doc(db, 'productos', editarId)).then((snap) => {
      if (!snap.exists()) {
        setError('El producto ya no existe')
        return
      }
      const data = snap.data()
      setNombre(data.nombre ?? '')
      setCategoria(data.categoria ?? CATEGORIAS[0])
      setPrecio(String(data.precio ?? ''))
      setStock(String(data.stock ?? ''))
      setProvNombre(data.proveedor?.nombre ?? '')
      setProvCiudad(data.proveedor?.ciudad ?? '')
    })
  }, [editarId])

  const guardar = async (e: FormEvent) => {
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

    const datos: Record<string, unknown> = {
      nombre: nombre.trim(),
      categoria,
      precio: precioNum,
      stock: stockNum,
    }
    if (provNombre.trim() !== '' || provCiudad.trim() !== '') {
      datos.proveedor = { nombre: provNombre.trim(), ciudad: provCiudad.trim() }
    }

    try {
      setGuardando(true)
      if (editarId) {
        await updateDoc(doc(db, 'productos', editarId), datos)
        setMensaje('Producto actualizado correctamente')
      } else {
        const ref = await addDoc(collection(db, 'productos'), datos)
        setMensaje(`Producto registrado con id ${ref.id}`)
      }
      limpiar()
      onGuardado()
    } catch (err) {
      setError('Error al guardar: ' + (err as Error).message)
    } finally {
      setGuardando(false)
    }
  }

  const campo = { width: '100%', padding: 6 }

  return (
    <form onSubmit={guardar} style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>{editarId ? 'Editar producto' : 'Registrar producto'}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <label>
          Nombre
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} style={campo} />
        </label>
        <label>
          Categoría
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)} style={campo}>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Precio
          <input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} style={campo} />
        </label>
        <label>
          Stock
          <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} style={campo} />
        </label>
        <label>
          Proveedor (nombre)
          <input value={provNombre} onChange={(e) => setProvNombre(e.target.value)} style={campo} />
        </label>
        <label>
          Proveedor (ciudad)
          <input value={provCiudad} onChange={(e) => setProvCiudad(e.target.value)} style={campo} />
        </label>
      </div>
      <button type="submit" disabled={guardando} style={{ marginTop: 12, padding: '8px 16px' }}>
        {guardando ? 'Guardando...' : editarId ? 'Guardar cambios' : 'Registrar'}
      </button>
      {editarId && (
        <button type="button" onClick={onCancelar} style={{ marginTop: 12, marginLeft: 8, padding: '8px 16px' }}>
          Cancelar
        </button>
      )}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
    </form>
  )
}

export default ProductoForm
