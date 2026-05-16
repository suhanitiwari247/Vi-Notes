import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import NavbarComponent from './components/NavbarComponent'

function App() {
  return (
    <BrowserRouter>
      <NavbarComponent />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/reports' element={<Reports />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App