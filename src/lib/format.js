const currencyFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export function formatMonto(valor) {
  return currencyFormatter.format(valor || 0)
}

export function formatKg(valor) {
  return `${(valor || 0).toFixed(1)} kg`
}

/** hh:mm en horario local, a partir de un timestamp ISO */
export function formatHora(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
}

/** mm:ss o hh:mm:ss para un total de segundos */
export function formatDuracion(segundosTotales) {
  const s = Math.max(0, Math.floor(segundosTotales))
  const hh = Math.floor(s / 3600)
  const mm = Math.floor((s % 3600) / 60)
  const ss = s % 60
  const pad = (n) => String(n).padStart(2, '0')
  return hh > 0 ? `${pad(hh)}:${pad(mm)}:${pad(ss)}` : `${pad(mm)}:${pad(ss)}`
}
