import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { banco } from '../data/banco'
import type { Questao } from '../data/banco'
import { buscarQuestoesEnem } from '../lib/apienem'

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

  const acertos = questoes.filter((q) => respostas[q.id] === q.correta).length
  const respondidas = Object.keys(respostas).length

  return (
    <div className="space-y-4">
      <Link to="/estudar" className="text-sm text-blue-600">← Voltar</Link>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Questões: {assunto}</h1>
        <span className="text-xs bg-blue-100 text-blue-700 rounded-full px-3 py-1">
          {questoes.length} exercícios
        </span>
      </div>
      {respondidas > 0 && (
        <p className="text-sm text-slate-600">Acertos: {acertos} de {respondidas} respondidas</p>
      )}
      {buscando && <p className="text-sm text-slate-500">Buscando mais questões do ENEM...</p>}

      {questoes.map((q, n) => {
        const marcada = respostas[q.id]
        return (
          <div key={q.id} className="bg-white rounded-xl shadow p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Questão {n + 1}</p>
              {q.id.startsWith('enem') && (
                <span className="text-xs bg-amber-100 text-amber-700 rounded-full px-2 py-0.5">
                    ENEM {q.id.split('-')[0].replace('enem', '')}
                </span>
              )}
            </div>
            <p className="text-sm whitespace-pre-line">{q.enunciado}</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.alternativas.map((alt, i) => {
                let cor = 'border hover:bg-slate-50'
                if (marcada !== undefined) {
                  if (i === q.correta) cor = 'border bg-green-100 border-green-500'
                  else if (i === marcada) cor = 'border bg-red-100 border-red-500'
                  else cor = 'border opacity-60'
                }
                return (
                  <button key={i} onClick={() => responder(q, i)}
                    className={`text-left text-sm rounded-lg p-2 ${cor}`}>
                    {alt}
                  </button>
                )
              })}
            </div>
            {marcada !== undefined && (
              <p className={`text-sm font-medium ${marcada === q.correta ? 'text-green-700' : 'text-red-700'}`}>
                {marcada === q.correta ? 'Acertou!' : 'Errou. A alternativa correta está em verde.'}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}