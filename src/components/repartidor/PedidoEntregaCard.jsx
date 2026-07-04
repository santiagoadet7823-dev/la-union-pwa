import { useRef, useState } from 'react'
import SignaturePad from './SignaturePad'
import { formatHora, formatKg, formatMonto } from '../../lib/format'

const ESTILO_ESTADO = {
  Pendiente: 'text-(--color-pending) bg-(--color-pending-soft) border-(--color-pending)/30',
  'En camino': 'text-(--color-signal) bg-(--color-signal-soft) border-(--color-signal-dim)',
  Entregado: 'text-(--color-ok) bg-(--color-ok-soft) border-(--color-ok)/30',
}

export default function PedidoEntregaCard({ pedido, onMarcarEnCamino, onConfirmarEntrega }) {
  const [firmando, setFirmando] = useState(false)
  const [puedeConfirmar, setPuedeConfirmar] = useState(false)
  const padRef = useRef(null)

  function handleConfirmarEntrega() {
    const firma = padRef.current?.obtenerDataUrl()
    onConfirmarEntrega(pedido.id_pedido, firma)
    setFirmando(false)
    setPuedeConfirmar(false)
  }

  function handleCancelarFirma() {
    setFirmando(false)
    setPuedeConfirmar(false)
  }

  return (
    <div className="surface-grain rounded-2xl border border-(--color-border) bg-(--color-surface) p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-(--color-text)">{pedido.nombre_comercio}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-(--color-text-muted)">
            <span className="font-mono text-(--color-text-faint)">{pedido.id_pedido}</span>
            <span aria-hidden="true">·</span>
            <span>{pedido.items.length} artículos</span>
            <span aria-hidden="true">·</span>
            <span>{formatKg(pedido.peso_total)}</span>
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${ESTILO_ESTADO[pedido.estado]}`}
        >
          {pedido.estado}
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-between font-mono text-sm">
        <span className="text-(--color-text-faint)">
          tomado {formatHora(pedido.timestamp_salida)}
          {pedido.timestamp_entregado && ` · entregado ${formatHora(pedido.timestamp_entregado)}`}
        </span>
        <span className="font-semibold text-(--color-text)">{formatMonto(pedido.monto_total)}</span>
      </div>

      {pedido.estado === 'Pendiente' && (
        <button
          type="button"
          onClick={() => onMarcarEnCamino(pedido.id_pedido)}
          className="mt-3 w-full rounded-xl border border-(--color-signal-dim) bg-(--color-signal-soft) py-2.5 font-display text-xs font-semibold uppercase tracking-wide text-(--color-signal) transition-opacity hover:opacity-90"
        >
          Marcar en camino
        </button>
      )}

      {pedido.estado === 'En camino' && !firmando && (
        <button
          type="button"
          onClick={() => setFirmando(true)}
          className="mt-3 w-full rounded-xl bg-(--color-signal) py-2.5 font-display text-xs font-semibold uppercase tracking-wide text-black transition-opacity hover:opacity-90"
        >
          Confirmar entrega
        </button>
      )}

      {pedido.estado === 'En camino' && firmando && (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-(--color-text-muted)">Firma de conformidad del cliente:</p>
          <SignaturePad ref={padRef} onDraw={() => setPuedeConfirmar(true)} />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                padRef.current?.limpiar()
                setPuedeConfirmar(false)
              }}
              className="flex-1 rounded-xl border border-(--color-border) py-2 text-xs text-(--color-text-muted) hover:text-(--color-text)"
            >
              Limpiar
            </button>
            <button
              type="button"
              onClick={handleCancelarFirma}
              className="flex-1 rounded-xl border border-(--color-border) py-2 text-xs text-(--color-text-muted) hover:text-(--color-text)"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleConfirmarEntrega}
              disabled={!puedeConfirmar}
              className="flex-[1.4] rounded-xl bg-(--color-ok) py-2 text-xs font-semibold uppercase tracking-wide text-black disabled:opacity-30"
            >
              Confirmar
            </button>
          </div>
        </div>
      )}

      {pedido.estado === 'Entregado' && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-(--color-ok)/25 bg-(--color-ok-soft) px-3 py-2">
          {pedido.firma_dataurl && (
            <img
              src={pedido.firma_dataurl}
              alt={`Firma de conformidad — ${pedido.nombre_comercio}`}
              className="h-9 w-16 rounded border border-(--color-ok)/30 bg-[#f2efe8] object-contain"
            />
          )}
          <p className="text-xs text-(--color-ok)">Entrega confirmada con firma del cliente.</p>
        </div>
      )}
    </div>
  )
}
