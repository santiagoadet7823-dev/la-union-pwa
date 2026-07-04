import { RoleProvider, useRole } from './context/RoleContext'
import { CatalogProvider } from './context/CatalogContext'
import { VentasProvider } from './context/VentasContext'
import Layout from './components/Layout'
import VendedorView from './views/VendedorView'
import RepartidorView from './views/RepartidorView'
import AdminView from './views/AdminView'

function RoleRouter() {
  const { currentRole } = useRole()
  switch (currentRole) {
    case 'admin':
      return <AdminView />
    case 'repartidor':
      return <RepartidorView />
    case 'vendedor':
    default:
      return <VendedorView />
  }
}

export default function App() {
  return (
    <RoleProvider>
      <CatalogProvider>
        <VentasProvider>
          <Layout>
            <RoleRouter />
          </Layout>
        </VentasProvider>
      </CatalogProvider>
    </RoleProvider>
  )
}
