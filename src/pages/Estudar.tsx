import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MATERIAS } from '../data/banco'

export default function Estudar() {
  const [busca, setBusca] = useState('')
  const b = busca.toLowerCase()
  const materias = MATERIAS.map((m) => ({
    ...m,
    assuntos: m.assuntos.filter((a) => a.toLowerCase().includes(b)),
  })).filter((m) => m.assuntos.length > 0)

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 text-white rounded-2xl p-6">
        <h1 className="text-2xl font-bold">O próximo passo começa com um assunto.</h1>
        <p className="text-blue-100 text-sm mt-2">Escolha uma matéria, estude no seu ritmo e avance na preparação para o ENEM.</p>
      </div>

      <input value={busca} onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar um assunto, como porcentagem..."
        className="w-full border rounded-lg p-2 bg-white" />

      {materias.map((m) => (
        <div key={m.nome} className="bg-white rounded-xl shadow p-4">
          <h2 className="font-semibold">{m.nome}</h2>
          <p className="text-xs text-slate-500 mb-3">{m.subtitulo} · {m.assuntos.length} assuntos</p>
          <div className="flex flex-wrap gap-2">
            {m.assuntos.map((a) => (
              <Link key={a} to={`/questoes/${encodeURIComponent(a)}`}
                className="border rounded-full px-3 py-1 text-sm hover:bg-blue-50">
                {a}
              </Link>
            ))}
          </div>
        </div>
      ))}
      {materias.length === 0 && <p className="text-sm text-slate-500">Nenhum assunto encontrado.</p>}
    </div>
  )
}