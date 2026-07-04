import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useCatalog } from './CatalogContext'

const KEY_PEDIDOS = 'launion:pedidos'
const KEY_VISITA = 'launion:visitaEnCurso'

// Identidad fija del vendedor de la demo (misma persona que ya aparece
// en vendedores.json / index.html — mantiene continuidad entre los mocks).
export const VENDEDOR_DEMO = { id: 1, nombre: 'Miguel Santiago A.' }

const VentasContext = createContext(null)

function leerStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function siguienteIdPedido(pedidos) {
  const n = pedidos.length + 1
  return `PED-${String(200 + n).padStart(3, '0')}`
}

export function VentasProvider({ children }) {
  const { productos } = useCatalog()

  const [pedidos, setPedidos] = useState(() => leerStorage(KEY_PEDIDOS, []))
  // visita: { cliente, timestamp_entrada, carrito: { [id_producto]: cantidad } } | null
  const [visita, setVisita] = useState(() => leerStorage(KEY_VISITA, null))

  useEffect(() => {
    localStorage.setItem(KEY_PEDIDOS, JSON.stringify(pedidos))
  }, [pedidos])

  useEffect(() => {
    localStorage.setItem(KEY_VISITA, JSON.stringify(visita))
  }, [visita])

  function iniciarVisita(cliente) {
    if (visita) return // ya hay una visita en curso, debe cerrarse primero
    setVisita({
      cliente,
      timestamp_entrada: new Date().toISOString(),
      carrito: {},
    })
  }

  function cancelarVisita() {
    setVisita(null)
  }

  function setCantidad(idProducto, cantidad) {
    if (!visita) return
    const cant = Math.max(0, Math.floor(cantidad) || 0)
    setVisita((prev) => {
      const carrito = { ...prev.carrito }
      if (cant === 0) {
        delete carrito[idProducto]
      } else {
        carrito[idProducto] = cant
      }
      return { ...prev, carrito }
    })
  }

  const itemsCarrito = useMemo(() => {
    if (!visita) return []
    return Object.entries(visita.carrito)
      .map(([idProducto, cantidad]) => {
        const prod = productos.find((p) => p.id_producto === idProducto)
        if (!prod) return null
        return {
          id_producto: idProducto,
          descripcion: prod.descripcion,
          cantidad,
          precio_unitario: prod.precio_unitario,
          peso_kg: prod.peso_kg,
          subtotalMonto: cantidad * prod.precio_unitario,
          subtotalPeso: cantidad * prod.peso_kg,
        }
      })
      .filter(Boolean)
  }, [visita, productos])

  const montoTotal = useMemo(
    () => itemsCarrito.reduce((acc, i) => acc + i.subtotalMonto, 0),
    [itemsCarrito]
  )
  const pesoTotal = useMemo(
    () => itemsCarrito.reduce((acc, i) => acc + i.subtotalPeso, 0),
    [itemsCarrito]
  )

  function confirmarPedido() {
    if (!visita || itemsCarrito.length === 0) return null

    const timestamp_salida = new Date().toISOString()
    const minutos_permanencia = Math.max(
      1,
      Math.round((new Date(timestamp_salida) - new Date(visita.timestamp_entrada)) / 60000)
    )

    const pedido = {
      id_pedido: siguienteIdPedido(pedidos),
      id_vendedor: VENDEDOR_DEMO.id,
      nombre_vendedor: VENDEDOR_DEMO.nombre,
      id_cliente: visita.cliente.id_cliente,
      nombre_comercio: visita.cliente.nombre_comercio,
      items: itemsCarrito,
      monto_total: montoTotal,
      peso_total: pesoTotal,
      timestamp_entrada: visita.timestamp_entrada,
      timestamp_salida,
      minutos_permanencia,
      estado: 'Pendiente', // lo consume el módulo Repartidor el domingo
    }

    setPedidos((prev) => [...prev, pedido])
    setVisita(null)
    return pedido
  }

  function marcarEnCamino(idPedido) {
    setPedidos((prev) =>
      prev.map((p) =>
        p.id_pedido === idPedido && p.estado === 'Pendiente'
          ? { ...p, estado: 'En camino', timestamp_en_camino: new Date().toISOString() }
          : p
      )
    )
  }

  function confirmarEntrega(idPedido, firmaDataUrl) {
    setPedidos((prev) =>
      prev.map((p) =>
        p.id_pedido === idPedido && p.estado === 'En camino'
          ? {
              ...p,
              estado: 'Entregado',
              timestamp_entregado: new Date().toISOString(),
              firma_dataurl: firmaDataUrl,
            }
          : p
      )
    )
  }

  const value = {
    pedidos,
    visita,
    iniciarVisita,
    cancelarVisita,
    setCantidad,
    itemsCarrito,
    montoTotal,
    pesoTotal,
    confirmarPedido,
    marcarEnCamino,
    confirmarEntrega,
  }

  return <VentasContext.Provider value={value}>{children}</VentasContext.Provider>
}

export function useVentas() {
  const ctx = useContext(VentasContext)
  if (!ctx) throw new Error('useVentas debe usarse dentro de <VentasProvider>')
  return ctx
}
