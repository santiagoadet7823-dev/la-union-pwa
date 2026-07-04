import { useEffect, useState } from 'react'

/** Devuelve segundos transcurridos desde `isoTimestamp`, actualizado cada segundo. */
export function useElapsedSeconds(isoTimestamp) {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    if (!isoTimestamp) {
      setSegundos(0)
      return
    }
    const inicio = new Date(isoTimestamp).getTime()
    const tick = () => setSegundos(Math.max(0, Math.floor((Date.now() - inicio) / 1000)))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [isoTimestamp])

  return segundos
}
