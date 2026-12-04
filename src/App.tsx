import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { Marca, IcoDashboard, IcoQuestoes, IcoEstudar, IcoConfig } from './components/ui'
import Login from './pages/Login'
import Estudar from './pages/Estudar'
import Questoes from './pages/Questoes'
import Quiz from './pages/Quiz'
import Dashboard from './pages/Dashboard'
import Configuracoes from './pages/Configuracoes'

const ITENS = [
  { to: '/dashboard', rotulo: 'Dashboard', Icone: IcoDashboard },
  { to: '/questoes', rotulo: 'Questões', Icone: IcoQuestoes },
  { to: '/estudar', rotulo: 'Estudar', Icone: IcoEstudar },
  { to: '/configuracoes', rotulo: 'Configurações', Icone: IcoConfig },
]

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

  if (carregando) {
    return <div className="grid min-h-screen place-items-center text-muted">Carregando…</div>
  }
  if (!session) return <Login />

  return (
    <div className="min-h-screen md:flex">
      <header className="border-b border-line bg-sheet px-4 py-3 md:hidden">
        <Marca />
      </header>

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-8 border-r border-line bg-sheet p-5 md:flex">
        <Marca />
        <nav aria-label="Principal" className="flex flex-col gap-1">
          {ITENS.map(({ to, rotulo, Icone }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 font-bold transition-colors ${
                  isActive ? 'bg-marker text-ink' : 'text-muted hover:bg-brand-soft hover:text-ink'
                }`
              }
            >
              <Icone />
              {rotulo}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 pb-28 md:pb-0">
        <Routes>
          <Route path="/" element={<Navigate to="/estudar" replace />} />
          <Route path="/estudar" element={<Estudar />} />
          <Route path="/questoes" element={<Questoes />} />
          <Route path="/questoes/:assunto" element={<Quiz />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="*" element={<Navigate to="/estudar" replace />} />
        </Routes>
      </main>

      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-sheet pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {ITENS.map(({ to, rotulo, Icone }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2 text-[11px] font-bold ${isActive ? 'text-ink' : 'text-muted'}`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`rounded-full px-4 py-1 transition-colors ${isActive ? 'bg-marker' : ''}`}>
                  <Icone />
                </span>
                {rotulo}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}