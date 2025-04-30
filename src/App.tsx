import {Navigate, useLocation} from 'react-router-dom'
import {RouteLinks} from './constants'
import {Layout} from './components/layouts'
import {useEffect} from 'react'

const App = () => {
  const location = useLocation()
  const routeLinks = Object.values(RouteLinks)

  if (!routeLinks.includes(location.pathname as RouteLinks)) {
    return <Navigate to={RouteLinks.HOME} />
  }

  useEffect(() => {
    const storedToken = localStorage.getItem('access')

    if (!storedToken) {
      const token = prompt('Please enter your token:')
      if (token) {
        localStorage.setItem('access', token)
      }
    }
  }, [])

  return <Layout />
}

export default App
