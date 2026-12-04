import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Estudar from './pages/Estudar'
import Quiz from './pages/Quiz'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setCarregando(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (carregando) return <p className="p-6">Carregando...</p>
  if (!session) return <Login />

  const link = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'font-semibold text-blue-700' : 'text-slate-600'

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm p-4 flex items-center gap-4">
        <span className="font-bold text-blue-700">ReforçoENEM</span>
        <NavLink to="/estudar" className={link}>Estudar</NavLink>
        <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
        <button onClick={() => supabase.auth.signOut()} className="ml-auto text-sm text-slate-500">
          Sair
        </button>
      </header>
      <main className="p-4 max-w-3xl mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/estudar" replace />} />
          <Route path="/estudar" element={<Estudar />} />
          <Route path="/questoes/:assunto" element={<Quiz />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  )
}