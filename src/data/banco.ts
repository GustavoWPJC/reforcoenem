export type Questao = {
  id: string
  assunto: string
  enunciado: string
  alternativas: string[]
  correta: number // índice da alternativa certa
}

export const ASSUNTOS = ['Porcentagem', 'Razão e proporção', 'Regra de três', 'Estatística', 'Probabilidade']

export const banco: Questao[] = [
  { id: 'p1', assunto: 'Porcentagem', enunciado: 'Um produto custa R$ 120,00 e recebe 15% de desconto. Qual é o preço final?', alternativas: ['R$ 100,00', 'R$ 102,00', 'R$ 108,00', 'R$ 110,00'], correta: 1 },
  { id: 'p2', assunto: 'Porcentagem', enunciado: 'Uma camiseta custava R$ 80,00 e teve um aumento de 25%. Qual passa a ser o novo preço?', alternativas: ['R$ 90,00', 'R$ 95,00', 'R$ 100,00', 'R$ 105,00'], correta: 2 },
  { id: 'p3', assunto: 'Porcentagem', enunciado: 'Em uma turma de 40 alunos, 30% faltaram. Quantos alunos estavam presentes?', alternativas: ['12', '28', '30', '32'], correta: 1 },
  { id: 'p4', assunto: 'Porcentagem', enunciado: 'Um salário de R$ 2.000,00 teve aumento de 10%. Qual o novo salário?', alternativas: ['R$ 2.100,00', 'R$ 2.200,00', 'R$ 2.020,00', 'R$ 2.400,00'], correta: 1 },
  { id: 'r1', assunto: 'Razão e proporção', enunciado: 'Dois números estão na razão 3:5 e somam 40. Qual é o maior?', alternativas: ['15', '20', '25', '30'], correta: 2 },
  { id: 'r2', assunto: 'Razão e proporção', enunciado: 'Em um mapa de escala 1:100.000, 2 cm representam quantos quilômetros reais?', alternativas: ['0,2 km', '2 km', '20 km', '200 km'], correta: 1 },
  { id: 'g1', assunto: 'Regra de três', enunciado: '3 kg de arroz custam R$ 18,00. Quanto custam 5 kg?', alternativas: ['R$ 24,00', 'R$ 27,00', 'R$ 30,00', 'R$ 36,00'], correta: 2 },
  { id: 'g2', assunto: 'Regra de três', enunciado: '4 pedreiros constroem um muro em 6 dias. Em quantos dias 8 pedreiros constroem o mesmo muro?', alternativas: ['2 dias', '3 dias', '4 dias', '12 dias'], correta: 1 },
  { id: 'e1', assunto: 'Estatística', enunciado: 'Qual é a média dos números 4, 6, 8, 10 e 12?', alternativas: ['6', '7', '8', '9'], correta: 2 },
  { id: 'e2', assunto: 'Estatística', enunciado: 'Qual é a mediana do conjunto 3, 9, 5, 7, 1?', alternativas: ['3', '5', '7', '9'], correta: 1 },
  { id: 'pr1', assunto: 'Probabilidade', enunciado: 'Ao lançar um dado comum, qual a probabilidade de sair um número par?', alternativas: ['1/6', '1/3', '1/2', '2/3'], correta: 2 },
  { id: 'pr2', assunto: 'Probabilidade', enunciado: 'Uma urna tem 3 bolas vermelhas e 7 azuis. Qual a probabilidade de sortear uma vermelha?', alternativas: ['3/7', '3/10', '7/10', '1/3'], correta: 1 },
]