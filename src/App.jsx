import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { Dashboard } from './pages/Dashboard.jsx'
import { Clients } from './pages/Clients.jsx'
import { Jobs } from './pages/Jobs.jsx'
import { Layout } from './components/UI/Layout.jsx'
import { Quotes } from './pages/Quotes.jsx'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="clients" element={<Clients />} />
          <Route path="quotes" element={<Quotes />} />
          <Route path="jobs" element={<Jobs />} />
        </Route>
      </Routes>

    </BrowserRouter>
  )
}

export default App
