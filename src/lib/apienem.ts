import type { Questao } from '../data/banco'

type Alt = { letter: string; text: string | null; file: string | null; isCorrect: boolean }
type ApiQ = {
  index: number
  discipline: string
  context: string | null
  files: unknown[]
  alternativesIntroduction: string | null
  alternatives: Alt[]
}

const temImagem = (t?: string | null) =>
  !!t && (t.includes('![') || t.includes('<img') || t.includes('broken-image'))

function completa(q: ApiQ) {
  const ctx = q.context ?? ''
  const intro = q.alternativesIntroduction ?? ''
  if (q.files?.length) return false
  if (temImagem(ctx) || temImagem(intro)) return false
  if (!q.alternatives.every((a) => !a.file && a.text)) return false
  return ctx.length > 40 || intro.length > 250
}

function classificar(texto: string): string | null {
  const t = texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  if (/probabilidade|sorteio|sorteada|sorteado|chance/.test(t)) return 'Probabilidade'
  if (/\bmedia\b|\bmediana\b|\bmoda\b|desvio padrao|frequencia|amostra/.test(t)) return 'Estatística'
  if (/regra de tres|diretamente proporcional|inversamente proporcional|grandezas/.test(t)) return 'Regra de três'
  if (/porcentagem|%|por cento|percentual|desconto|acrescimo/.test(t)) return 'Porcentagem'
  if (/razao|proporcao|proporcional|escala/.test(t)) return 'Razão e proporção'
  return null
}

let cache: Promise<Questao[]> | null = null

export function buscarMatematicaEnem(): Promise<Questao[]> {
  if (!cache) {
    cache = fetch('https://api.enem.dev/v1/exams/2023/questions?limit=50&offset=135')
      .then((res) => {
        if (!res.ok) throw new Error('APIENEM indisponível')
        return res.json() as Promise<{ questions: ApiQ[] }>
      })
      .then((json) =>
        json.questions
          .filter((q) => q.discipline.includes('mat'))
          .filter(completa)
          .flatMap((q) => {
            const enunciado = [q.context, q.alternativesIntroduction].filter(Boolean).join('\n\n')
            const assunto = classificar(enunciado)
            if (!assunto) return []
            return [{
              id: `enem2023-${q.index}`,
              assunto,
              enunciado,
              alternativas: q.alternatives.map((a) => `${a.letter}) ${a.text}`),
              correta: q.alternatives.findIndex((a) => a.isCorrect),
            }]
          })
      )
      .catch((e) => {
        cache = null
        throw e
      })
  }
  return cache
}