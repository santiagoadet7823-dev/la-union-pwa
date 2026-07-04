import { useRole, ROLES } from '../context/RoleContext'
import RoleSwitcher from './RoleSwitcher'

export default function Layout({ children }) {
  const { currentRole } = useRole()
  const role = ROLES[currentRole]

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-(--color-border) bg-(--color-base)/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[15px] font-semibold tracking-tight text-(--color-text)">
              LA UNIÓN
            </span>
            <span className="font-mono text-[10px] text-(--color-text-faint)">demo</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-(--color-border) bg-(--color-surface) px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-(--color-signal)" />
            <span className="font-mono text-[11px] text-(--color-text-muted)">
              {role.short} · {role.label}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-5">
        {children}
      </main>

      <RoleSwitcher />
    </div>
  )
}
