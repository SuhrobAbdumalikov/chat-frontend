import {Navigate, useLocation} from 'react-router-dom'
import {RouteLinks} from './constants'
import {AppRouter} from './router'
import {Layout} from './components/layouts'

const App = () => {
  const isLogged = false
  const location = useLocation()
  const routeLinks = Object.values(RouteLinks)

  if (!routeLinks.includes(location.pathname as RouteLinks)) {
    return <Navigate to={RouteLinks.HOME} />
  }

  if (!isLogged && location.pathname === RouteLinks.HOME) {
    return <Navigate to={RouteLinks.LOGIN} />
  }

  if (isLogged && (location.pathname === RouteLinks.LOGIN || location.pathname === RouteLinks.SIGN_UP)) {
    return <Navigate to={RouteLinks.HOME} />
  }

  return isLogged ? (
    <Layout>
      <AppRouter />
    </Layout>
  ) : (
    <AppRouter />
  )
}

export default App
