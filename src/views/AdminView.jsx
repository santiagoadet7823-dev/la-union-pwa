export default function AdminView() {
  return (
    <section className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-semibold text-(--color-text)">Panel de control</h1>
        <p className="mt-1 text-sm text-(--color-text-muted)">
          Módulo Administrador — se implementa en el Paso 2 (mapa, línea de tiempo, tabla de tiempos).
        </p>
      </div>
      <div className="surface-grain rounded-2xl border border-dashed border-(--color-border) bg-(--color-surface) p-8 text-center">
        <p className="font-mono text-xs text-(--color-text-faint)">placeholder · administrador</p>
      </div>
    </section>
  )
}
