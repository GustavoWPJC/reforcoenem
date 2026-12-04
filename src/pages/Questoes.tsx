import { Link } from 'react-router-dom'
import { MATERIAS, banco } from '../data/banco'
import { IcoChevron, Pagina } from '../components/ui'

export default function Questoes() {
  return (
    <Pagina>
      <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Questões</h1>
      <p className="mt-1 text-muted">Escolha um assunto para resolver o quiz.</p>

      <div className="mt-8 space-y-8">
        {MATERIAS.map((m) => (
          <section key={m.nome}>
            <h2 className="mb-3 font-display text-xl font-bold">{m.nome}</h2>
            <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-sheet">
              {m.assuntos.map((a) => {
                const n = banco.filter((q) => q.assunto === a).length
                return (
                  <Link
                    key={a}
                    to={`/questoes/${encodeURIComponent(a)}`}
                    className="flex items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-brand-soft"
                  >
                    <span>
                      <span className="block font-bold">Quiz de {a}</span>
                      <span className="block text-sm text-muted">
                        {n} questões de treino e as de provas anteriores do ENEM
                      </span>
                    </span>
                    <span className="text-muted">
                      <IcoChevron />
                    </span>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </Pagina>
  )
}