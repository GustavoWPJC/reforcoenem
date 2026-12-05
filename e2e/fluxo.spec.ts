import { test, expect } from '@playwright/test'

const email = process.env.TEST_EMAIL ?? ''
const senha = process.env.TEST_PASSWORD ?? ''

test.describe('Acesso', () => {
  test('CT08 rota protegida mostra a tela de login sem sessão', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible()
  })

  test('CT09 login com credenciais inválidas mostra erro', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('E-mail').fill('nao-existe@gmail.com')
    await page.getByLabel('Senha').fill('senhaerrada123')
    await page.getByRole('button', { name: 'Entrar', exact: true }).click()
    await expect(page.getByRole('alert')).toContainText('incorretos')
  })
})

test.describe('Fluxo do aluno', () => {
  test.skip(!email || !senha, 'Defina TEST_EMAIL e TEST_PASSWORD')

  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('E-mail').fill(email)
    await page.getByLabel('Senha').fill(senha)
    await page.getByRole('button', { name: 'Entrar', exact: true }).click()
    await expect(page.getByRole('heading', { name: /Escolha um assunto/ })).toBeVisible()
  })

  test('CT10 Estudar mostra as matérias e os links de estudo', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Matemática' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Ciências Humanas' })).toBeVisible()
    await expect(page.getByRole('link', { name: /Assistir aula/ }).first()).toHaveAttribute(
      'href',
      /youtube\.com\/results/
    )
    await expect(page.getByRole('link', { name: /Ler resumo/ }).first()).toHaveAttribute(
      'href',
      /google\.com\/search/
    )
  })

  test('CT11 busca filtra os assuntos', async ({ page }) => {
    await page.getByLabel('Buscar assunto').fill('porcent')
    await expect(page.getByRole('link', { name: /Porcentagem/ })).toBeVisible()
    await expect(page.getByRole('link', { name: /Geografia/ })).toHaveCount(0)
  })

    test('CT12 responder quiz (acerto e erro) e ver no Dashboard', async ({ page }) => {
    await page.getByRole('link', { name: /Porcentagem/ }).click()

    const salvou = () =>
      page.waitForResponse(
        (r) => r.url().includes('/rest/v1/respostas') && r.request().method() === 'POST'
      )

    const q1 = page.getByRole('group', { name: 'Alternativas da questão 1' })
    const salvou1 = salvou()
    await q1.getByRole('button', { name: 'R$ 102,00', exact: true }).click()
    await salvou1
    await expect(page.getByText('Você acertou.').first()).toBeVisible()

    const q2 = page.getByRole('group', { name: 'Alternativas da questão 2' })
    const salvou2 = salvou()
    await q2.getByRole('button', { name: 'R$ 90,00', exact: true }).click()
    await salvou2
    await expect(page.getByText(/Não foi dessa vez/).first()).toBeVisible()

    await page.getByRole('link', { name: 'Dashboard' }).click()
    await expect(page.getByText(/Você respondeu/)).toBeVisible()
  })

  test('CT13 sair da conta volta para o login', async ({ page }) => {
    await page.getByRole('link', { name: 'Configurações' }).click()
    await page.getByRole('button', { name: 'Sair da conta' }).click()
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible()
  })
})