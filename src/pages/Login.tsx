import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Bolha, Marca } from '../components/ui'

const LETRAS = ['A', 'B', 'C', 'D', 'E']
const GRADE = [2, 0, 4, 1] // alternativa marcada em cada linha do cartão decorativo

function traduzir(msg: string) {
  const m = msg.toLowerCase()
  if (m.includes('invalid login')) return 'E-mail ou senha incorretos.'
  if (m.includes('already registered')) return 'Este e-mail já tem cadastro. Entre com a sua senha.'
  if (m.includes('at least 6')) return 'A senha precisa ter pelo menos 6 caracteres.'
  if (m.includes('rate limit')) return 'Muitas tentativas. Espere um pouco e tente de novo.'
  if (m.includes('not confirmed')) return 'E-mail ainda não confirmado. Confira sua caixa de entrada.'
  if (m.includes('fetch') || m.includes('network')) return 'Sem conexão com o servidor. Verifique a internet e tente de novo.'
  return `Não foi possível continuar (${msg}).`
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [modo, setModo] = useState<'entrar' | 'criar'>('entrar')
  const [erro, setErro] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setInfo('')
    setLoading(true)
    const { data, error } =
      modo === 'entrar'
        ? await supabase.auth.signInWithPassword({ email, password: senha })
        : await supabase.auth.signUp({ email, password: senha })
    if (error) setErro(traduzir(error.message))
    else if (!data.session) setInfo('Cadastro criado. Confira seu e-mail para confirmar a conta.')
    setLoading(false)
  }

  const entrando = modo === 'entrar'
  const campo =
    'w-full rounded-xl border-2 border-line bg-sheet px-4 py-3 text-base focus:border-brand'

  return (
    <div className="min-h-screen md:grid md:grid-cols-2">
      <section className="hidden flex-col justify-between bg-ink p-12 text-white md:flex">
        <Marca claro />
        <div>
          <h1 className="max-w-md font-display text-4xl font-extrabold leading-tight tracking-tight">
            Estude para o ENEM no seu ritmo, de graça e pelo celular.
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Questões de provas anteriores, correção na hora e um painel que mostra onde reforçar.
          </p>
        </div>
        <div aria-hidden="true" className="space-y-3">
          {GRADE.map((marcada, linha) => (
            <div key={linha} className="flex gap-3">
              {LETRAS.map((letra, i) => (
                <Bolha key={letra} letra={letra} estado={i === marcada ? 'marca' : 'escura'} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center p-6 md:min-h-0">
        <form onSubmit={enviar} className="w-full max-w-sm">
          <div className="mb-8 md:hidden">
            <Marca />
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">
            {entrando ? 'Entrar' : 'Criar conta'}
          </h2>
          <p className="mt-1 text-muted">
            {entrando ? 'Use seu e-mail para continuar de onde parou.' : 'É grátis e leva menos de um minuto.'}
          </p>

          <label htmlFor="email" className="mt-6 block text-sm font-bold">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${campo} mt-1`}
          />

          <label htmlFor="senha" className="mt-4 block text-sm font-bold">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            required
            minLength={6}
            autoComplete={entrando ? 'current-password' : 'new-password'}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className={`${campo} mt-1`}
          />
          {!entrando && <p className="mt-1 text-sm text-muted">Mínimo de 6 caracteres.</p>}

          {erro && (
            <p role="alert" className="mt-4 rounded-xl bg-erro-soft px-4 py-3 text-sm font-bold text-erro">
              {erro}
            </p>
          )}
          {info && (
            <p role="status" className="mt-4 rounded-xl bg-brand-soft px-4 py-3 text-sm font-bold text-brand">
              {info}
            </p>
          )}

          <button
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-brand px-4 py-3 text-base font-bold text-white transition-colors hover:bg-ink disabled:opacity-60"
          >
            {loading ? 'Aguarde…' : entrando ? 'Entrar' : 'Criar conta'}
          </button>

          <button
            type="button"
            onClick={() => {
              setModo(entrando ? 'criar' : 'entrar')
              setErro('')
              setInfo('')
            }}
            className="mt-4 w-full text-sm font-bold text-brand underline underline-offset-4"
          >
            {entrando ? 'Ainda não tem conta? Criar conta' : 'Já tem conta? Entrar'}
          </button>
        </form>
      </section>
    </div>
  )
}