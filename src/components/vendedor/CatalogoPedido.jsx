import { useMemo, useState } from 'react'
import { useCatalog } from '../../context/CatalogContext'
import { useVentas } from '../../context/VentasContext'
import { useElapsedSeconds } from '../../hooks/useElapsedSeconds'
import { ORDEN_CATEGORIAS } from '../../lib/categoria'
import { formatDuracion, formatKg, formatMonto } from '../../lib/format'
import ProductoRow from './ProductoRow'

export default function CatalogoPedido({ onConfirmar }) {
  const { productos } = useCatalog()
  const { visita, itemsCarrito, montoTotal, pesoTotal, setCantidad, confirmarPedido, cancelarVisita } =
    useVentas()
  const [busqueda, setBusqueda] = useState('')

  const segundos = useElapsedSeconds(visita?.timestamp_entrada)
  const cantidadPorProducto = visita?.carrito ?? {}

  const grupos = useMemo(() => {
    const filtrados = productos.filter((p) =>
      p.descripcion.toLowerCase().includes(busqueda.trim().toLowerCase())
    )
    const porCategoria = {}
    filtrados.forEach((p) => {
      porCategoria[p.categoria] = porCategoria[p.categoria] || []
      porCategoria[p.categoria].push(p)
    })
    return ORDEN_CATEGORIAS.filter((cat) => porCategoria[cat]?.length).map((cat) => ({
      categoria: cat,
      productos: porCategoria[cat],
    }))
  }, [productos, busqueda])

  if (!visita) return null

  function handleConfirmar() {
    const pedido = confirmarPedido()
    if (pedido) onConfirmar(pedido)
  }

  return (
    <div className="space-y-4 pb-32">
      {/* Header de visita activa */}
      <div className="surface-grain rounded-2xl border border-(--color-signal-dim) bg-(--color-signal-soft) px-4 py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-(--color-signal)">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-(--color-signal)" />
              Visita en curso
            </p>
            <p className="mt-1 truncate font-display text-base font-semibold text-(--color-text)">
              {visita.cliente.nombre_comercio}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[11px] text-(--color-text-muted)">Tiempo en comercio</p>
            <p className="font-mono text-lg font-semibold text-(--color-text) tabular-nums">
              {formatDuracion(segundos)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={cancelarVisita}
          className="mt-2 text-xs text-(--color-text-faint) underline decoration-dotted hover:text-(--color-danger)"
        >
          Cancelar visita
        </button>
      </div>

      {/* Buscador */}
      <input
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar producto…"
        className="w-full rounded-xl border border-(--color-border) bg-(--color-surface) px-4 py-2.5 text-sm text-(--color-text) placeholder:text-(--color-text-faint) focus:border-(--color-signal-dim)"
      />

      {/* Catálogo agrupado */}
      <div className="space-y-5">
        {grupos.map((grupo) => (
          <section key={grupo.categoria}>
            <h2 className="mb-2 font-display text-xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
              {grupo.categoria}
            </h2>
            <div className="space-y-2">
              {grupo.productos.map((p) => (
                <ProductoRow
                  key={p.id_producto}
                  producto={p}
                  cantidad={cantidadPorProducto[p.id_producto] || 0}
                  onChange={(nueva) => setCantidad(p.id_producto, nueva)}
                />
              ))}
            </div>
          </section>
        ))}
        {grupos.length === 0 && (
          <p className="py-8 text-center text-sm text-(--color-text-faint)">
            Sin resultados para "{busqueda}".
          </p>
        )}
      </div>

      {/* Barra de carrito fija */}
      <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-3">
        <div className="surface-grain w-full max-w-3xl rounded-2xl border border-(--color-border) bg-(--color-surface)/95 p-3.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] backdrop-blur">
          <div className="mb-2.5 flex items-center justify-between text-xs">
            <span className="text-(--color-text-muted)">
              {itemsCarrito.length} {itemsCarrito.length === 1 ? 'artículo' : 'artículos'} · {formatKg(pesoTotal)}
            </span>
            <span className="font-mono text-base font-semibold text-(--color-ok)">
              {formatMonto(montoTotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleConfirmar}
            disabled={itemsCarrito.length === 0}
            className="w-full rounded-xl bg-(--color-signal) py-3 text-center font-display text-sm font-semibold uppercase tracking-wide text-black transition-opacity disabled:opacity-30 hover:not-disabled:opacity-90"
          >
            Confirmar pedido y finalizar visita
          </button>
        </div>
      </div>
    </div>
  )
}
