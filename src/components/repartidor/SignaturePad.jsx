import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

/**
 * Pad de firma digital sobre canvas. Superficie clara tipo "remito de papel",
 * a propósito distinta del resto de la UI oscura — evoca la firma física
 * que reemplaza.
 */
const SignaturePad = forwardRef(function SignaturePad({ onDraw }, ref) {
  const canvasRef = useRef(null)
  const dibujando = useRef(false)
  const huboTrazo = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#1c1d1f'
  }, [])

  function posicion(e) {
    const rect = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function handlePointerDown(e) {
    e.preventDefault()
    canvasRef.current.setPointerCapture(e.pointerId)
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = posicion(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
    dibujando.current = true
  }

  function handlePointerMove(e) {
    if (!dibujando.current) return
    e.preventDefault()
    const ctx = canvasRef.current.getContext('2d')
    const { x, y } = posicion(e)
    ctx.lineTo(x, y)
    ctx.stroke()
    if (!huboTrazo.current) {
      huboTrazo.current = true
      onDraw?.()
    }
  }

  function handlePointerUp() {
    dibujando.current = false
  }

  useImperativeHandle(ref, () => ({
    limpiar() {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      const dpr = window.devicePixelRatio || 1
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr)
      huboTrazo.current = false
    },
    obtenerDataUrl() {
      return canvasRef.current.toDataURL('image/png')
    },
  }))

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="h-36 w-full touch-none rounded-lg bg-[#f2efe8]"
      aria-label="Área para firmar con el dedo o mouse"
    />
  )
})

export default SignaturePad
