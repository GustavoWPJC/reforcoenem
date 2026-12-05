# ReforçoENEM

Plataforma web gratuita para estudantes de escolas públicas praticarem questões do ENEM, com correção imediata e acompanhamento do próprio desempenho.

Projeto do Estágio Supervisionado Fábrica de Software I (ICEV).

**Site publicado:** https://reforcoenem.vercel.app/

## Funcionalidades

- Cadastro e login (Supabase Auth)
- Estudar: matérias, assuntos, busca e links de aula (YouTube) e resumo (Google) para cada assunto
- Questões: quiz com feedback imediato, com questões de treino e de provas anteriores do ENEM (APIENEM)
- Histórico de acertos e erros salvo no Supabase
- Dashboard com taxa de acerto, desempenho por assunto e sugestão de reforço
- Interface responsiva, com menu lateral no computador e menu inferior no celular

Áreas disponíveis: Matemática (Porcentagem, Razão e proporção, Regra de três, Estatística, Probabilidade) e Ciências Humanas (História, Geografia, Filosofia, Sociologia).

## Tecnologias

React, Vite, TypeScript, Tailwind CSS, React Router, Supabase (Auth e PostgreSQL), APIENEM, Vercel e Playwright (testes).

## Como rodar localmente

Requisitos: Node.js e Git.

```bash
git clone https://github.com/GustavoWPJC/reforcoenem.git
cd reforcoenem
npm install
```

1. Crie um projeto no [Supabase](https://supabase.com).
2. Em **Authentication > Sign In / Providers > Email**, desative **Confirm email**.
3. No **SQL Editor**, crie a tabela de respostas:

```sql
create table respostas (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id),
  assunto text not null,
  question_id text not null,
  correta boolean not null,
  created_at timestamptz default now()
);
alter table respostas enable row level security;
create policy "own rows" on respostas
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

4. Copie `.env.example` para `.env.local` e preencha com a URL e a chave pública (anon/publishable) do seu projeto:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

5. Rode o projeto:

```bash
npm run dev
```

Acesse http://localhost:5173.

## Testes automatizados

Os testes usam o Playwright e ficam na pasta `e2e/`.

```bash
npx playwright install chromium
```

Testes de lógica (não precisam de login):

```bash
npx playwright test --project=logica
```

Testes de fluxo de ponta a ponta, em computador e celular, contra o site publicado ou local (a conta de teste precisa existir no app):

```bash
TEST_EMAIL="email@conta.teste" TEST_PASSWORD="senha" BASE_URL="https://reforcoenem.vercel.app/" npx playwright test --project=desktop --project=celular
```

Para abrir o relatório com as capturas de tela:

```bash
npx playwright show-report
```

## Estrutura

```
src/
  pages/        telas (Login, Estudar, Questoes, Quiz, Dashboard, Configuracoes)
  components/   componentes e ícones compartilhados
  data/         matérias, assuntos e banco local de questões
  lib/          cliente do Supabase e integração com a APIENEM
e2e/            testes automatizados (Playwright)
```

## Documentação

O repositório acompanha os documentos de entrega: Plano e Relatório de Testes, Manual do Usuário Simplificado e Documentação Técnica.

## Equipe

Gustavo Wilson, Vinícius de Carvalho, Eike e Bruno