import { formatMonto } from '../../lib/format'

export default function ProductoRow({ producto, cantidad, onChange }) {
  const enCarrito = cantidad > 0

  return (
    <div
      className={[
        'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors',
        enCarrito
          ? 'border-(--color-signal-dim) bg-(--color-signal-soft)'
          : 'border-(--color-border) bg-(--color-surface)',
      ].join(' ')}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-(--color-text)">{producto.descripcion}</p>
        <p className="mt-0.5 font-mono text-xs text-(--color-text-faint)">
          {formatMonto(producto.precio_unitario)} · {producto.peso_kg} kg
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={`Restar unidad de ${producto.descripcion}`}
          onClick={() => onChange(cantidad - 1)}
          disabled={cantidad === 0}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--color-border) bg-(--color-surface-2) text-(--color-text-muted) transition-colors disabled:opacity-30 hover:not-disabled:border-(--color-signal-dim) hover:not-disabled:text-(--color-signal)"
        >
          −
        </button>
        <span className="w-6 text-center font-mono text-sm text-(--color-text) tabular-nums">
          {cantidad}
        </span>
        <button
          type="button"
          aria-label={`Sumar unidad de ${producto.descripcion}`}
          onClick={() => onChange(cantidad + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--color-signal-dim) bg-(--color-signal-soft) text-(--color-signal) transition-transform active:scale-95"
        >
          +
        </button>
      </div>
    </div>
  )
}
