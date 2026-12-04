import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MATERIAS } from '../data/banco'
import { Bolha, IcoBusca, IcoLeitura, IcoPlay, Pagina } from '../components/ui'

const LETRAS = ['A', 'B', 'C', 'D', 'E']

const youtube = (assunto: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${assunto} ENEM aula`)}`
const google = (assunto: string) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${assunto} ENEM resumo`)}`

const linkExterno =
  'inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-bold transition-colors hover:border-brand hover:bg-brand-soft [&_svg]:h-[18px] [&_svg]:w-[18px]'

export default function Estudar() {
  const [busca, setBusca] = useState('')
  const b = busca.trim().toLowerCase()
  const materias = MATERIAS.map((m) => ({
    ...m,
    assuntos: m.assuntos.filter((a) => a.toLowerCase().includes(b)),
  })).filter((m) => m.assuntos.length > 0)

  return (
    <Pagina>
      <section className="rounded-3xl bg-ink p-6 text-white md:p-10">
        <h1 className="max-w-lg font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
          Escolha um assunto e comece a estudar.
        </h1>
        <p className="mt-3 max-w-md text-white/80">
          Veja uma aula, leia um resumo e depois pratique. Cada questão respondida entra no seu desempenho.
        </p>
        <div aria-hidden="true" className="mt-6 flex gap-2">
          {LETRAS.map((l, i) => (
            <Bolha key={l} letra={l} estado={i === 2 ? 'marca' : 'escura'} />
          ))}
        </div>
      </section>

      <div className="relative mt-6">
        <label htmlFor="busca" className="sr-only">
          Buscar assunto
        </label>
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
          <IcoBusca />
        </span>
        <input
          id="busca"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar um assunto, como porcentagem"
          className="w-full rounded-xl border-2 border-line bg-sheet py-3 pl-12 pr-4 text-base focus:border-brand"
        />
      </div>

      <div className="mt-8 space-y-10">
        {materias.map((m) => (
          <section key={m.nome}>
            <h2 className="font-display text-2xl font-extrabold tracking-tight">{m.nome}</h2>
            <p className="text-sm text-muted">{m.subtitulo}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {m.assuntos.map((a) => (
                <div key={a} className="rounded-xl border-2 border-line bg-sheet p-4">
                  <Link
                    to={`/questoes/${encodeURIComponent(a)}`}
                    className="group flex items-center gap-3 font-bold"
                  >
                    <span className="h-5 w-5 shrink-0 rounded-full border-2 border-ink transition-colors group-hover:bg-ink" />
                    {a}
                    <span className="ml-auto text-sm text-brand group-hover:underline">Praticar</span>
                  </Link>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={youtube(a)} target="_blank" rel="noopener noreferrer" className={linkExterno}>
                      <IcoPlay />
                      Assistir aula
                      <span className="sr-only"> (abre o YouTube em nova aba)</span>
                    </a>
                    <a href={google(a)} target="_blank" rel="noopener noreferrer" className={linkExterno}>
                      <IcoLeitura />
                      Ler resumo
                      <span className="sr-only"> (abre o Google em nova aba)</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        {materias.length === 0 && (
          <p className="text-muted">Nenhum assunto encontrado. Tente outra palavra.</p>
        )}
      </div>
    </Pagina>
  )
}