import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { MATERIAS } from '../data/banco'
import { Pagina } from '../components/ui'

type Resposta = { assunto: string; correta: boolean }
type Stat = { assunto: string; total: number; acertos: number }

const materiaDe = (a: string) => MATERIAS.find((m) => m.assuntos.includes(a))?.nome ?? 'Outros'

export default function Dashboard() {
  const [dados, setDados] = useState<Resposta[]>([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    supabase
      .from('respostas')
      .select('assunto, correta')
      .then(({ data, error }) => {
        if (error) setErro(error.message)
        else setDados(data ?? [])
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <Pagina>
        <p className="animate-pulse text-muted">Carregando seu desempenho…</p>
      </Pagina>
    )
  }
  if (erro) {
    return (
      <Pagina>
        <p role="alert" className="rounded-xl bg-erro-soft px-4 py-3 font-bold text-erro">
          Não foi possível carregar seus dados: {erro}
        </p>
      </Pagina>
    )
  }

  const total = dados.length
  const acertos = dados.filter((d) => d.correta).length
  const taxa = total ? Math.round((acertos / total) * 100) : 0

  const porAssunto: Stat[] = Object.values(
    dados.reduce<Record<string, Stat>>((acc, d) => {
      acc[d.assunto] ??= { assunto: d.assunto, total: 0, acertos: 0 }
      acc[d.assunto].total++
      if (d.correta) acc[d.assunto].acertos++
      return acc
    }, {})
  )

  const grupos = [...MATERIAS.map((m) => m.nome), 'Outros']
    .map((nome) => ({
      nome,
      itens: porAssunto.filter((s) => materiaDe(s.assunto) === nome).sort((a, b) => b.total - a.total),
    }))
    .filter((g) => g.itens.length > 0)

  const fraco = porAssunto
    .filter((s) => s.total >= 2)
    .sort((a, b) => a.acertos / a.total - b.acertos / b.total)[0]
  const fracoPct = fraco ? Math.round((fraco.acertos / fraco.total) * 100) : 100

  return (
    <Pagina>
      <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Seu desempenho</h1>

      {total === 0 ? (
        <div className="mt-6 rounded-2xl border border-line bg-sheet p-6">
          <p className="text-lg font-bold">Você ainda não respondeu nenhuma questão.</p>
          <p className="mt-1 text-muted">Resolva um quiz e o resultado aparece aqui.</p>
          <Link to="/estudar" className="mt-4 inline-block rounded-xl bg-brand px-4 py-2.5 font-bold text-white hover:bg-ink">
            Começar a praticar
          </Link>
        </div>
      ) : (
        <>
          <section className="mt-6 rounded-2xl border border-line bg-sheet p-6">
            <p className="text-xl leading-relaxed">
              Você respondeu <mark className="rounded bg-marker px-1.5 font-bold text-ink">{total}</mark>{' '}
              {total === 1 ? 'questão' : 'questões'} e acertou{' '}
              <mark className="rounded bg-marker px-1.5 font-bold text-ink">{acertos}</mark>.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-brand" style={{ width: `${taxa}%` }} />
              </div>
              <span className="font-display text-lg font-extrabold">{taxa}%</span>
            </div>
          </section>

          {fraco && fracoPct < 70 && (
            <section className="mt-5 rounded-2xl border-2 border-marker bg-marker/20 p-5">
              <h2 className="font-display text-lg font-bold">Vale reforçar {fraco.assunto}</h2>
              <p className="mt-1">
                Você acertou {fracoPct}% das questões desse assunto ({fraco.acertos} de {fraco.total}).
              </p>
              <Link
                to={`/questoes/${encodeURIComponent(fraco.assunto)}`}
                className="mt-3 inline-block rounded-xl bg-ink px-4 py-2.5 font-bold text-white"
              >
                Praticar {fraco.assunto}
              </Link>
            </section>
          )}

          <div className="mt-8 space-y-8">
            {grupos.map((g) => (
              <section key={g.nome}>
                <h2 className="mb-3 font-display text-xl font-bold">{g.nome}</h2>
                <ul className="space-y-4 rounded-2xl border border-line bg-sheet p-5">
                  {g.itens.map((s) => {
                    const pct = Math.round((s.acertos / s.total) * 100)
                    return (
                      <li key={s.assunto}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-bold">{s.assunto}</span>
                          <span className="text-sm text-muted">
                            {s.acertos} de {s.total} ({pct}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-line">
                          <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
    </Pagina>
  )
}