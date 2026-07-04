import { useRole, ROLES } from '../context/RoleContext'

const ORDER = ['vendedor', 'repartidor', 'admin']

export default function RoleSwitcher() {
  const { currentRole, setCurrentRole } = useRole()

  return (
    <nav
      aria-label="Selector de rol activo"
      className="fixed bottom-0 inset-x-0 z-50 flex justify-center pb-[env(safe-area-inset-bottom)] px-3 pointer-events-none"
    >
      <div
        className="surface-grain pointer-events-auto mb-3 flex items-center gap-1 rounded-2xl border border-(--color-border) bg-(--color-surface)/95 backdrop-blur px-1.5 py-1.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]"
      >
        {ORDER.map((id) => {
          const role = ROLES[id]
          const active = currentRole === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setCurrentRole(id)}
              aria-pressed={active}
              className={[
                'relative flex flex-col items-center justify-center gap-0.5',
                'w-20 sm:w-24 rounded-xl px-2 py-2 transition-all duration-150',
                'font-display text-[11px] tracking-wide uppercase',
                active
                  ? 'bg-(--color-signal-soft) text-(--color-signal) shadow-[inset_0_0_0_1px_var(--color-signal-dim)]'
                  : 'text-(--color-text-muted) hover:text-(--color-text) hover:bg-(--color-surface-2)',
              ].join(' ')}
            >
              {/* Indicador tipo LED de tablero de camión */}
              <span
                className={[
                  'h-1.5 w-1.5 rounded-full transition-all duration-150',
                  active
                    ? 'bg-(--color-signal) shadow-[0_0_6px_2px_var(--color-signal)]'
                    : 'bg-(--color-text-faint)',
                ].join(' ')}
              />
              <span>{role.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
