import type { Questao } from '../data/banco'

type Alt = { letter: string; text: string | null; file: string | null; isCorrect: boolean }
type ApiQ = {
  index: number
  year: number
  discipline: string
  context: string | null
  files: unknown[]
  alternativesIntroduction: string | null
  alternatives: Alt[]
}

const ANOS = [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016]

// posição aproximada de cada área na lista da API
const AREAS = [
  { offset: 135, disciplina: 'mat', classificar: classificarMatematica },
  { offset: 45, disciplina: 'human', classificar: classificarHumanas },
]

const temImagem = (t?: string | null) =>
  !!t && (t.includes('![') || t.includes('<img') || t.includes('broken-image'))

function completa(q: ApiQ) {
  const ctx = q.context ?? ''
  const intro = q.alternativesIntroduction ?? ''
  if (q.files?.length) return false
  if (temImagem(ctx) || temImagem(intro)) return false
  if (!q.alternatives.every((a) => !a.file && a.text)) return false
  if (ctx.length < 20 && /figura|tabela|gr[aá]fico|quadro|imagem|abaixo|a seguir/i.test(intro)) return false
  return ctx.length > 40 || intro.length > 120
}

const limpar = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export function classificarMatematica(texto: string): string | null {
  const t = limpar(texto)
  if (/probabilidade|sorteio|sorteada|sorteado|aleatori|chance/.test(t)) return 'Probabilidade'
  if (/(?<!velocidade )\bmedia\b|mediana|\bmoda\b|desvio|frequencia|amostra/.test(t)) return 'Estatística'
  if (/regra de tres|diretamente proporcional|inversamente proporcional|grandezas/.test(t)) return 'Regra de três'
  if (/porcentagem|%|por cento|percentual|desconto|acrescimo|aumento de|reducao de/.test(t)) return 'Porcentagem'
  if (/razao|proporcao|proporcional|escala|densidade|velocidade media/.test(t)) return 'Razão e proporção'
  return null
}

export function classificarHumanas(texto: string): string | null {
  const t = limpar(texto)
  if (/filosof|platao|aristoteles|socrates|descartes|kant|nietzsche|hobbes|locke|rousseau|iluminis|\betica\b/.test(t)) return 'Filosofia'
  if (/sociolog|durkheim|weber|marx|desigualdade|movimento social|cidadania|identidade|preconceito|ideologia|capitalis/.test(t)) return 'Sociologia'
  if (/relevo|clima|bioma|urbaniza|migrac|desmatament|territori|geopolit|globalizac|agricultura|hidrograf|populacao|paisagem|espaco geografico|ambiental/.test(t)) return 'Geografia'
  if (/seculo|imperio|colonia|revolucao|ditadura|guerra|escravi|republica|vargas|independencia|monarquia|idade media|feudal|nazis|fascis/.test(t)) return 'História'
  return null
}

async function buscar(ano: number, area: (typeof AREAS)[number]): Promise<Questao[]> {
  const res = await fetch(`https://api.enem.dev/v1/exams/${ano}/questions?limit=50&offset=${area.offset}`)
  if (!res.ok) throw new Error(`APIENEM ${ano} indisponível`)
  const json: { questions: ApiQ[] } = await res.json()

  return json.questions
    .filter((q) => q.discipline.includes(area.disciplina))
    .filter(completa)
    .flatMap((q) => {
      const enunciado = [q.context, q.alternativesIntroduction].filter(Boolean).join('\n\n')
      const assunto = area.classificar(enunciado)
      if (!assunto) return []
      return [{
        id: `enem${ano}-${q.index}`,
        assunto,
        enunciado,
        alternativas: q.alternatives.map((a) => `${a.letter}) ${a.text}`),
        correta: q.alternatives.findIndex((a) => a.isCorrect),
      }]
    })
}

let cache: Promise<Questao[]> | null = null

export function buscarQuestoesEnem(): Promise<Questao[]> {
  if (!cache) {
    const pedidos = ANOS.flatMap((ano) => AREAS.map((area) => buscar(ano, area)))
    cache = Promise.allSettled(pedidos).then((rs) => {
      const ok = rs.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
      if (ok.length === 0) {
        cache = null
        throw new Error('APIENEM indisponível')
      }
      return ok
    })
  }
  return cache
}