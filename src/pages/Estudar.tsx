import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ASSUNTOS } from '../data/banco'

export default function Estudar() {
  const [busca, setBusca] = useState('')
  const todos = ASSUNTOS.filter((a) => a.toLowerCase().includes(busca.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 text-white rounded-2xl p-6">
        <h1 className="text-2xl font-bold">O próximo passo começa com um assunto.</h1>
        <p className="text-blue-100 text-sm mt-2">Escolha uma matéria, estude no seu ritmo e avance na preparação para o ENEM.</p>
      </div>

      <input value={busca} onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar um assunto, como porcentagem..."
        className="w-full border rounded-lg p-2 bg-white" />

      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="font-semibold">Matemática</h2>
        <p className="text-xs text-slate-500 mb-3">Matemática e suas Tecnologias · {todos.length} assuntos</p>
        <div className="flex flex-wrap gap-2">
          {todos.map((a) => (
            <Link key={a} to={`/questoes/${encodeURIComponent(a)}`}
              className="border rounded-full px-3 py-1 text-sm hover:bg-blue-50">
              {a}
            </Link>
          ))}
          {todos.length === 0 && <p className="text-sm text-slate-500">Nenhum assunto encontrado.</p>}
        </div>
      </div>
    </div>
  )
}