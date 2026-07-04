import { useState } from 'react'
import { useVentas } from '../context/VentasContext'
import ClienteListado from '../components/vendedor/ClienteListado'
import CatalogoPedido from '../components/vendedor/CatalogoPedido'
import { formatMonto } from '../lib/format'

export default function VendedorView() {
  const { visita } = useVentas()
  const [mensajeExito, setMensajeExito] = useState(null)

  function handleConfirmar(pedido) {
    setMensajeExito(
      `Pedido ${pedido.id_pedido} registrado en ${pedido.nombre_comercio} — ${formatMonto(pedido.monto_total)} (${pedido.minutos_permanencia} min en el comercio).`
    )
    setTimeout(() => setMensajeExito(null), 6000)
  }

  if (visita) {
    return <CatalogoPedido onConfirmar={handleConfirmar} />
  }

  return <ClienteListado mensajeExito={mensajeExito} />
}
