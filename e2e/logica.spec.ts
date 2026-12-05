import { test, expect } from '@playwright/test'
import { banco, MATERIAS } from '../src/data/banco'
import { classificarMatematica, classificarHumanas } from '../src/lib/apienem'

const assuntos = MATERIAS.flatMap((m) => m.assuntos)

test.describe('Lógica do sistema', () => {
  test('CT01 ids das questões do banco são únicos', () => {
    const ids = banco.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('CT02 toda questão pertence a um assunto cadastrado', () => {
    for (const q of banco) expect(assuntos).toContain(q.assunto)
  })

  test('CT03 a alternativa correta existe em cada questão', () => {
    for (const q of banco) {
      expect(q.alternativas.length).toBeGreaterThanOrEqual(2)
      expect(q.correta).toBeGreaterThanOrEqual(0)
      expect(q.correta).toBeLessThan(q.alternativas.length)
    }
  })

  test('CT04 todo assunto tem ao menos uma questão no banco', () => {
    for (const a of assuntos) expect(banco.some((q) => q.assunto === a)).toBe(true)
  })

  test('CT05 gabarito da questão de porcentagem está correto', () => {
    const q = banco.find((x) => x.id === 'p1')!
    expect(q.alternativas[q.correta]).toBe('R$ 102,00')
  })

  test('CT06 classificação de Matemática por palavra-chave', () => {
    expect(classificarMatematica('a concentração corresponde a 90% da quantidade')).toBe('Porcentagem')
    expect(classificarMatematica('Qual a probabilidade de sortear uma bola?')).toBe('Probabilidade')
    expect(classificarMatematica('Calcule a média e a mediana das notas')).toBe('Estatística')
    expect(classificarMatematica('A escala do mapa é 1:100.000')).toBe('Razão e proporção')
    expect(classificarMatematica('grandezas diretamente proporcionais')).toBe('Regra de três')
    expect(classificarMatematica('Resolva a equação do segundo grau')).toBeNull()
  })

  test('CT07 classificação de Ciências Humanas por palavra-chave', () => {
    expect(classificarHumanas('Platão defendia a filosofia política')).toBe('Filosofia')
    expect(classificarHumanas('Durkheim analisou os fatos sociais')).toBe('Sociologia')
    expect(classificarHumanas('O desmatamento da Amazônia afeta o clima')).toBe('Geografia')
    expect(classificarHumanas('A Proclamação da República encerrou o Império no século XIX')).toBe('História')
    expect(classificarHumanas('Calcule a área do triângulo')).toBeNull()
  })
})