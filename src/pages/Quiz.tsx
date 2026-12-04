import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { banco } from '../data/banco'
import type { Questao } from '../data/banco'
import { buscarQuestoesEnem } from '../lib/apienem'
import { Bolha, IcoVoltar, Pagina } from '../components/ui'
import type { Estado } from '../components/ui'

const LETRAS = ['A', 'B', 'C', 'D', 'E']
const semLetra = (t: string) => t.replace(/^[A-E]\)\s*/, '')
const limpar = (t: string) => t.replace(/\*\*/g, '').replace(/^#+\s*/gm, '')

export default function Quiz() {
  const { assunto = '' } = useParams()
  const [questoes, setQuestoes] = useState<Questao[]>([])
  const [respostas, setRespostas] = useState<Record<string, number>>({})
  const [buscando, setBuscando] = useState(true)

  useEffect(() => {
    let ativo = true
    const locais = banco.filter((q) => q.assunto === assunto)
    setQuestoes(locais)
    setRespostas({})
    setBuscando(true)

    buscarQuestoesEnem()
      .then((api) => {
        if (ativo) setQuestoes([...locais, ...api.filter((q) => q.assunto === assunto)])
      })
      .catch(() => {})
      .finally(() => {
        if (ativo) setBuscando(false)
      })

    return () => {
      ativo = false
    }
  }, [assunto])

  async function responder(q: Questao, i: number) {
    if (respostas[q.id] !== undefined) return
    setRespostas((r) => ({ ...r, [q.id]: i }))
    const { error } = await supabase
      .from('respostas')
      .insert({ assunto, question_id: q.id, correta: i === q.correta })
    if (error) console.error(error.message)
  }

  const total = questoes.length
  const respondidas = Object.keys(respostas).length
  const acertos = questoes.filter((q) => respostas[q.id] === q.correta).length
  const pct = total ? Math.round((respondidas / total) * 100) : 0
  const terminou = total > 0 && respondidas === total && !buscando

  return (
    <Pagina>
      <Link to="/questoes" className="inline-flex items-center gap-1 text-sm font-bold text-brand">
        <IcoVoltar />
        Voltar
      </Link>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{assunto}</h1>
      <p className="mt-1 text-muted">
        Responda e veja na hora se acertou. Seu histórico vai para o Dashboard.
      </p>

      {total > 0 && (
        <div className="sticky top-0 z-10 mt-4 bg-paper/95 py-3 backdrop-blur">
          <div className="mb-2 flex items-baseline justify-between text-sm font-bold">
            <span>
              {respondidas} de {total} respondidas
            </span>
            <span className="text-acerto">
              {acertos} {acertos === 1 ? 'acerto' : 'acertos'}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}

      {buscando && (
        <p className="mt-6 animate-pulse text-sm text-muted">Buscando mais questões das provas do ENEM…</p>
      )}
      {!buscando && total === 0 && <p className="mt-6 text-muted">Ainda não há questões neste assunto.</p>}

      <ol className="mt-4 space-y-5">
        {questoes.map((q, n) => {
          const marcada = respostas[q.id]
          const respondida = marcada !== undefined
          const ano = q.id.startsWith('enem') ? q.id.split('-')[0].replace('enem', '') : null

          return (
            <li key={q.id} className="rounded-2xl border border-line bg-sheet p-5 md:p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold">Questão {n + 1}</h2>
                {ano && (
                  <span className="rounded-full border border-ink px-2.5 py-0.5 text-xs font-bold">
                    ENEM {ano}
                  </span>
                )}
              </div>

              <p className="max-w-[68ch] whitespace-pre-line text-[17px] leading-relaxed">
                {limpar(q.enunciado)}
              </p>

              <div className="mt-5 space-y-2" role="group" aria-label={`Alternativas da questão ${n + 1}`}>
                {q.alternativas.map((alt, i) => {
                  let caixa = 'border-line bg-sheet hover:border-brand hover:bg-brand-soft'
                  let bolha: Estado = 'vazia'
                  let rotulo = ''
                  if (respondida) {
                    if (i === q.correta) {
                      caixa = 'border-acerto bg-acerto-soft'
                      bolha = 'certa'
                      rotulo = 'Correta'
                    } else if (i === marcada) {
                      caixa = 'border-erro bg-erro-soft'
                      bolha = 'errada'
                      rotulo = 'Sua resposta'
                    } else {
                      caixa = 'border-line bg-sheet opacity-60'
                    }
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => responder(q, i)}
                      className={`flex w-full items-start gap-3 rounded-xl border-2 p-3 text-left transition-colors ${caixa} ${
                        respondida ? 'cursor-default' : ''
                      }`}
                    >
                      <Bolha letra={LETRAS[i]} estado={bolha} />
                      <span className="pt-1.5 leading-snug">{semLetra(alt)}</span>
                      {rotulo && (
                        <span
                          className={`ml-auto shrink-0 pt-2 text-xs font-bold ${
                            bolha === 'certa' ? 'text-acerto' : 'text-erro'
                          }`}
                        >
                          {rotulo}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {respondida && (
                <p
                  role="status"
                  className={`mt-4 font-bold ${marcada === q.correta ? 'text-acerto' : 'text-erro'}`}
                >
                  {marcada === q.correta
                    ? 'Você acertou.'
                    : `Não foi dessa vez. A resposta certa é a alternativa ${LETRAS[q.correta]}.`}
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {terminou && (
        <div className="mt-6 rounded-2xl bg-ink p-6 text-white">
          <p className="font-display text-2xl font-extrabold">
            Você acertou {acertos} de {total} questões.
          </p>
          <p className="mt-1 text-white/80">
            {Math.round((acertos / total) * 100)}% de acerto neste assunto.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/questoes" className="rounded-xl bg-marker px-4 py-2.5 font-bold text-ink">
              Escolher outro assunto
            </Link>
            <Link to="/dashboard" className="rounded-xl border-2 border-white/40 px-4 py-2.5 font-bold">
              Ver desempenho
            </Link>
          </div>
        </div>
      )}
    </Pagina>
  )
}