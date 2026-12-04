export type Questao = {
  id: string
  assunto: string
  enunciado: string
  alternativas: string[]
  correta: number // índice da alternativa certa
}

export const MATERIAS = [
  {
    nome: 'Matemática',
    subtitulo: 'Matemática e suas Tecnologias',
    assuntos: ['Porcentagem', 'Razão e proporção', 'Regra de três', 'Estatística', 'Probabilidade'],
  },
  {
    nome: 'Ciências Humanas',
    subtitulo: 'Ciências Humanas e suas Tecnologias',
    assuntos: ['História', 'Geografia', 'Filosofia', 'Sociologia'],
  },
]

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
  { id: 'hu-h1', assunto: 'História', enunciado: 'Em que ano foi proclamada a República no Brasil?', alternativas: ['1822', '1888', '1889', '1930'], correta: 2 },
  { id: 'hu-h2', assunto: 'História', enunciado: 'A Lei Áurea, que aboliu a escravidão no Brasil, foi assinada em:', alternativas: ['1871', '1885', '1888', '1889'], correta: 2 },
  { id: 'hu-g1', assunto: 'Geografia', enunciado: 'Qual bioma brasileiro é marcado por árvores de troncos retorcidos, solos ácidos e duas estações bem definidas (seca e chuvosa)?', alternativas: ['Caatinga', 'Cerrado', 'Pampa', 'Mata Atlântica'], correta: 1 },
  { id: 'hu-g2', assunto: 'Geografia', enunciado: 'O aumento da proporção de pessoas que vivem nas cidades em relação ao campo é chamado de:', alternativas: ['Urbanização', 'Industrialização', 'Globalização', 'Desertificação'], correta: 0 },
  { id: 'hu-f1', assunto: 'Filosofia', enunciado: 'Quem é o autor da célebre frase "Penso, logo existo"?', alternativas: ['Platão', 'Descartes', 'Kant', 'Nietzsche'], correta: 1 },
  { id: 'hu-f2', assunto: 'Filosofia', enunciado: 'Qual filósofo grego, mestre de Aristóteles, escreveu "A República"?', alternativas: ['Sócrates', 'Platão', 'Heráclito', 'Epicuro'], correta: 1 },
  { id: 'hu-s1', assunto: 'Sociologia', enunciado: 'Qual sociólogo desenvolveu o conceito de "fato social"?', alternativas: ['Émile Durkheim', 'Karl Marx', 'Max Weber', 'Auguste Comte'], correta: 0 },
  { id: 'hu-s2', assunto: 'Sociologia', enunciado: 'Para Karl Marx, o conflito central da sociedade capitalista ocorre entre:', alternativas: ['Clero e nobreza', 'Burguesia e proletariado', 'Campo e cidade', 'Jovens e idosos'], correta: 1 },
]