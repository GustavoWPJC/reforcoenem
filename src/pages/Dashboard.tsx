import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type Resposta = { assunto: string; correta: boolean }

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

  if (loading) return <p>Carregando...</p>
  if (erro) return <p className="text-red-600">{erro}</p>

  const total = dados.length
  const acertos = dados.filter((d) => d.correta).length
  const taxa = total ? Math.round((acertos / total) * 100) : 0

  const porAssunto = Object.entries(
    dados.reduce<Record<string, { total: number; acertos: number }>>((acc, d) => {
      acc[d.assunto] ??= { total: 0, acertos: 0 }
      acc[d.assunto].total++
      if (d.correta) acc[d.assunto].acertos++
      return acc
    }, {})
  )

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Seu desempenho</h1>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-2xl font-bold">{total}</p>
          <p className="text-xs text-slate-500">Respondidas</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{acertos}</p>
          <p className="text-xs text-slate-500">Acertos</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{taxa}%</p>
          <p className="text-xs text-slate-500">Taxa de acerto</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-4 space-y-3">
        <h2 className="font-semibold">Por assunto</h2>
        {porAssunto.length === 0 && (
          <p className="text-sm text-slate-500">Responda algumas questões para ver sua evolução.</p>
        )}
        {porAssunto.map(([assunto, v]) => {
          const pct = Math.round((v.acertos / v.total) * 100)
          return (
            <div key={assunto}>
              <div className="flex justify-between text-sm">
                <span>{assunto}</span>
                <span className="text-slate-500">{v.acertos}/{v.total} ({pct}%)</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full mt-1">
                <div className="h-2 bg-blue-600 rounded-full" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}