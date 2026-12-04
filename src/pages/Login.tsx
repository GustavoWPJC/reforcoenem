import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modo, setModo] = useState<'login' | 'cadastro'>('login')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setLoading(true)
    const { error } =
      modo === 'login'
        ? await supabase.auth.signInWithPassword({ email, password: senha })
        : await supabase.auth.signUp({ email, password: senha })
    if (error) setErro(error.message)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <form onSubmit={enviar} className="bg-white w-full max-w-sm p-6 rounded-xl shadow space-y-4">
        <h1 className="text-2xl font-bold text-blue-700">Reforço<span className="italic">ENEM</span></h1>
        <p className="text-sm text-slate-500">{modo === 'login' ? 'Entre na sua conta' : 'Crie sua conta gratuita'}</p>
        <input type="email" required placeholder="E-mail" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg p-2" />
        <input type="password" required minLength={6} placeholder="Senha (mín. 6 caracteres)" value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="w-full border rounded-lg p-2" />
        {erro && <p className="text-sm text-red-600">{erro}</p>}
        <button disabled={loading}
          className="w-full bg-blue-600 text-white rounded-lg p-2 font-medium disabled:opacity-50">
          {loading ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Cadastrar'}
        </button>
        <button type="button" onClick={() => setModo(modo === 'login' ? 'cadastro' : 'login')}
          className="w-full text-sm text-blue-600">
          {modo === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entrar'}
        </button>
      </form>
    </div>
  )
}