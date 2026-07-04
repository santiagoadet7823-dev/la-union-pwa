import { createContext, useContext, useEffect, useState } from 'react'

export const ROLES = {
  admin: { id: 'admin', label: 'Administrador', short: 'ADM' },
  vendedor: { id: 'vendedor', label: 'Vendedor', short: 'VEN' },
  repartidor: { id: 'repartidor', label: 'Repartidor', short: 'REP' },
}

const STORAGE_KEY = 'launion:currentRole'
const RoleContext = createContext(null)

export function RoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved && ROLES[saved] ? saved : 'vendedor'
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, currentRole)
  }, [currentRole])

  return (
    <RoleContext.Provider value={{ currentRole, setCurrentRole, roles: ROLES }}>
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole debe usarse dentro de <RoleProvider>')
  return ctx
}
