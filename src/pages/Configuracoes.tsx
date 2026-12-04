import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Bolha, Pagina } from '../components/ui'

export default function Configuracoes() {
  const [email, setEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ''))
  }, [])

  return (
    <Pagina>
      <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Configurações</h1>

      <section className="mt-6 rounded-2xl border border-line bg-sheet p-5">
        <h2 className="font-display text-lg font-bold">Conta</h2>
        <div className="mt-3 flex items-center gap-3">
          <Bolha letra={email[0]?.toUpperCase() ?? '?'} estado="cheia" />
          <p className="min-w-0 break-all font-bold">{email}</p>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="mt-5 rounded-xl border-2 border-erro px-4 py-2.5 font-bold text-erro transition-colors hover:bg-erro-soft"
        >
          Sair da conta
        </button>
      </section>

      <section className="mt-5 rounded-2xl border border-line bg-sheet p-5">
        <h2 className="font-display text-lg font-bold">Sobre as questões</h2>
        <p className="mt-2 max-w-[60ch] text-muted">
          As questões de provas anteriores vêm da APIENEM. Seu histórico de acertos e erros fica salvo na sua conta.
        </p>
      </section>
    </Pagina>
  )
}