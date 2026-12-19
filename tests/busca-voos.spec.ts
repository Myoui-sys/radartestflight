
import { test, expect, Page } from '@playwright/test';

// Aceitar cookies do FlightRadar24
async function aceitarCookies(page: Page) {
  for (const frame of page.frames()) {
    const botao = frame.locator(
      '#gravitoTCFCMP-layer1-accept-all'
    );

    try {
      await botao.waitFor({
        state: 'visible',
        timeout: 1500
      });

      await botao.click();

      console.log('Cookies aceitos com sucesso!');
      return;

    } catch {
      // Continua procurando nos outros frames.
    }
  }

  console.log('Aviso de cookies não encontrado.');
}

test.describe('Busca de voos - FlightRadar24', () => {

  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);

    await page.goto('https://www.flightradar24.com/Data', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await aceitarCookies(page);
  });

  // Teste 1: Acessar a página de busca
  test('Deve acessar a página de busca de voos', async ({ page }) => {
    await expect(page).toHaveURL(
      /flightradar24\.com\/Data/i
    );
  });

  // Teste 2: Verificar o campo de pesquisa
  test('Deve exibir o campo de pesquisa de voos', async ({ page }) => {
    const campoBusca = page.getByPlaceholder('Flight number');

    await expect(campoBusca).toBeVisible();
  });

  // Teste 3: Preencher o número do voo
  test('Deve permitir preencher o número do voo', async ({ page }) => {
    const campoBusca = page.getByPlaceholder('Flight number');

    await campoBusca.fill('G31234');

    await expect(campoBusca).toHaveValue('G31234');
  });

  // Teste 4: Pesquisar um voo
  test('Deve permitir pesquisar um voo', async ({ page }) => {
    const campoBusca = page.getByPlaceholder('Flight number');

    await campoBusca.fill('G31234');
    await campoBusca.press('Enter');

    await expect(page).toHaveURL(
      /flightradar24\.com\/data\/flights\/g31234/i,
      { timeout: 20000 }
    );
  });

});
