import { useMemo } from 'react'
import { useVentas } from '../context/VentasContext'
import PedidoEntregaCard from '../components/repartidor/PedidoEntregaCard'

const PRIORIDAD_ESTADO = { Pendiente: 0, 'En camino': 1, Entregado: 2 }

export default function RepartidorView() {
  const { pedidos, marcarEnCamino, confirmarEntrega } = useVentas()

  const pedidosOrdenados = useMemo(
    () =>
      [...pedidos].sort((a, b) => {
        const diffEstado = PRIORIDAD_ESTADO[a.estado] - PRIORIDAD_ESTADO[b.estado]
        if (diffEstado !== 0) return diffEstado
        return new Date(a.timestamp_salida) - new Date(b.timestamp_salida)
      }),
    [pedidos]
  )

  const pendientes = pedidos.filter((p) => p.estado !== 'Entregado').length

  return (
    <section className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-semibold text-(--color-text)">Hoja de ruta</h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">
          {pedidos.length === 0
            ? 'Todavía no hay pedidos cargados por el Vendedor.'
            : `${pendientes} de ${pedidos.length} pedidos por entregar.`}
        </p>
      </div>

      {pedidos.length === 0 ? (
        <div className="surface-grain rounded-2xl border border-dashed border-(--color-border) bg-(--color-surface) p-8 text-center">
          <p className="text-sm text-(--color-text-muted)">
            Cambiá al rol <span className="text-(--color-text)">Vendedor</span>, hacé check-in en un
            cliente y confirmá un pedido — va a aparecer acá al instante.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pedidosOrdenados.map((pedido) => (
            <PedidoEntregaCard
              key={pedido.id_pedido}
              pedido={pedido}
              onMarcarEnCamino={marcarEnCamino}
              onConfirmarEntrega={confirmarEntrega}
            />
          ))}
        </div>
      )}
    </section>
  )
}
