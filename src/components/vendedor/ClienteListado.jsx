import { useCatalog } from '../../context/CatalogContext'
import { useVentas } from '../../context/VentasContext'
import { formatMonto } from '../../lib/format'

export default function ClienteListado({ mensajeExito }) {
  const { clientes, loading } = useCatalog()
  const { iniciarVisita, pedidos } = useVentas()

  const pedidosHoy = pedidos.length
  const montoHoy = pedidos.reduce((acc, p) => acc + p.monto_total, 0)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-semibold text-(--color-text)">Cartera de clientes</h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">
          Elegí un comercio para registrar el ingreso y tomar el pedido.
        </p>
      </div>

      {mensajeExito && (
        <div className="rounded-xl border border-(--color-ok)/30 bg-(--color-ok-soft) px-4 py-3 text-sm text-(--color-ok)">
          {mensajeExito}
        </div>
      )}

      {loading && (
        <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 text-center text-sm text-(--color-text-muted)">
          Cargando cartera de clientes…
        </div>
      )}

      <div className="space-y-2.5">
        {clientes.map((c) => (
          <button
            key={c.id_cliente}
            onClick={() => iniciarVisita(c)}
            className="surface-grain group flex w-full items-center justify-between rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3.5 text-left transition-colors hover:border-(--color-signal-dim)"
          >
            <div className="min-w-0">
              <p className="truncate font-medium text-(--color-text)">{c.nombre_comercio}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-(--color-text-muted)">
                <span className="font-mono text-(--color-text-faint)">{c.id_cliente}</span>
                <span aria-hidden="true">·</span>
                <span>{c.localidad}</span>
              </p>
            </div>
            <span className="ml-3 shrink-0 rounded-lg border border-(--color-signal-dim) bg-(--color-signal-soft) px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wide text-(--color-signal) transition-transform group-hover:scale-[1.03]">
              Check-in
            </span>
          </button>
        ))}
      </div>

      <div className="surface-grain flex items-center justify-between rounded-2xl border border-dashed border-(--color-border) bg-(--color-surface) px-4 py-3.5">
        <div>
          <p className="text-xs uppercase tracking-wide text-(--color-text-faint)">Resumen de hoy</p>
          <p className="mt-0.5 font-mono text-sm text-(--color-text)">
            {pedidosHoy} {pedidosHoy === 1 ? 'pedido' : 'pedidos'} registrados
          </p>
        </div>
        <p className="font-mono text-sm font-semibold text-(--color-ok)">{formatMonto(montoHoy)}</p>
      </div>
    </div>
  )
}
