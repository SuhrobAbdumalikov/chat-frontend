import {Route, Routes} from 'react-router-dom'
import {HomePage, LoginPage, SignUpPage} from './components/pages'

export const AppRouter = () => (
  <Routes>
    {/* Home page */}
    <Route path="/" element={<HomePage />} />

    {/* Auth Page */}
    <Route path="/sign-up" element={<SignUpPage />} />
    <Route path="/login" element={<LoginPage />} />
  </Routes>
)
