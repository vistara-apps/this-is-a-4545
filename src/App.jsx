import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import FormBuilder from './pages/FormBuilder'
import Analytics from './pages/Analytics'
import { FormProvider } from './context/FormContext'

function App() {
  return (
    <FormProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/builder" element={<FormBuilder />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
    </FormProvider>
  )
}

export default App