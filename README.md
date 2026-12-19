# Testes automatizados com Playwright - FlightRadar24

## 1. Sobre a atividade

Esta atividade foi realizada durante o curso de Testes de Software e teve como objetivo conhecer e comparar diferentes formas de executar testes automatizados utilizando o Playwright.

Para colocar isso em prática, escolhi o site FlightRadar24, utilizando especificamente a funcionalidade de busca de voos.

A ideia foi executar os mesmos testes em três situações: Headed, Headless e Paralelo, observando o comportamento, o tempo de execução e as diferenças entre cada uma.

## 2. Ferramentas utilizadas

- Node.js
- Playwright
- TypeScript
- Chromium
- Visual Studio Code
- FlightRadar24

Site utilizado: https://www.flightradar24.com/Data

## 3. Testes realizados

Foram desenvolvidos quatro testes automatizados, todos relacionados à busca de voos:

1. **Acessar a página de busca:** verifica se a página do FlightRadar24 é aberta corretamente.
2. **Exibir o campo de pesquisa:** verifica se o campo destinado à busca de voos está visível.
3. **Preencher o número do voo:** verifica se é possível inserir um número de voo no campo de pesquisa.
4. **Pesquisar um voo:** preenche o campo com o número G31234, pressiona Enter e verifica se ocorre o redirecionamento para a página correspondente ao voo.

Também foi criada uma função para lidar com o aviso de cookies. Como o site apresenta uma solicitação de consentimento, o Playwright procura o botão de aceitação pelo seu identificador HTML e tenta clicar nele quando está disponível.

## 4. Modos de execução

### 4.1. Headed

No modo Headed, o navegador fica aberto durante a execução dos testes. Dessa forma, é possível acompanhar as ações realizadas pelo Playwright e observar o comportamento da página.

**Comando utilizado:**

```bash
npx playwright test tests/busca-voos.spec.ts --headed --workers=1
```

**O que foi observado:**

- O navegador Chromium abre normalmente.
- É possível acompanhar visualmente as ações dos testes.
- Fica mais fácil perceber problemas na interface ou durante a navegação.
- A execução acontece com apenas um worker, ou seja, um teste por vez.

**Resultado da execução:**

- Testes aprovados: 4
- Testes reprovados: 0
- Tempo: 22,3 segundos.

Durante essa execução, apareceu a mensagem de que o aviso de cookies não foi encontrado. Mesmo assim, os quatro testes foram concluídos com sucesso.

### 4.2. Headless

No modo Headless, os testes são executados sem abrir visualmente o navegador. Mesmo sem a janela aparecer, o Playwright continua realizando as ações normalmente.

**Comando utilizado:**

```bash
npx playwright test tests/busca-voos.spec.ts --workers=1
```

**O que foi observado:**

- O navegador não aparece na tela.
- Os resultados são apresentados diretamente no terminal.
- Não é possível acompanhar visualmente as ações durante a execução.
- Os testes são executados um de cada vez.

**Resultado da execução:**

- Testes aprovados: 4
- Testes reprovados: 0
- Tempo: 26,9 segundos.

### 4.3. Paralelo

Na execução paralela, o Playwright distribui os testes entre diferentes workers, permitindo que mais de um teste seja executado ao mesmo tempo.

Para essa etapa, foi utilizada a configuração de quatro workers.

**Comando utilizado:**

```bash
npx playwright test tests/busca-voos.spec.ts --workers=4
```

**O que foi observado:**

- Os testes podem ser executados simultaneamente.
- A ordem de execução pode mudar.
- O computador pode utilizar mais memória e processamento.
- O tempo total pode diminuir em comparação com a execução sequencial.

**Resultado da execução:**

- Testes aprovados: 4
- Testes reprovados: 0
- Tempo: 9,2 segundos.

## 5. Diferenças observadas

Durante a atividade, foi possível perceber que cada configuração tem uma finalidade diferente.

| Característica        | Headed     | Headless   | Paralelo                |
| --------------------- | ---------- | ---------- | ----------------------- |
| Navegador visível     | Sim        | Não        | Não, nesta configuração |
| Workers               | 1          | 1          | 4                       |
| Execução simultânea   | Não        | Não        | Sim                     |
| Acompanhamento visual | Sim        | Não        | Não                     |
| Ordem dos testes      | Sequencial | Sequencial | Pode variar             |

Uma diferença importante é que Headed e Headless mudam a forma como o navegador é executado, enquanto o paralelismo muda a maneira como os testes são distribuídos.

Por isso, também é possível executar testes em paralelo com o navegador visível.

## 6. Comparação dos resultados

| Execução | Workers | Aprovados | Reprovados |  Tempo |
| -------- | ------: | --------: | ---------: | -----: |
| Headed   |       1 |         4 |          0 | 22,3 s |
| Headless |       1 |         4 |          0 | 26,9 s |
| Paralelo |       4 |         4 |          0 |  9,2 s |


## 7. Dificuldades encontradas

Durante o desenvolvimento dos testes, algumas situações precisaram ser ajustadas.

Uma delas foi o aviso de cookies do FlightRadar24. Inicialmente, era necessário aceitar os cookies manualmente, então foi criada uma função para procurar o botão de aceitação e clicar nele automaticamente.

Outra situação aconteceu no teste de pesquisa. A primeira validação esperava que o endereço continuasse na página de busca, mas, depois de pesquisar um voo, o site redireciona para uma página específica daquele voo. Por isso, foi necessário ajustar a validação da URL.

Também ocorreram problemas de tempo de carregamento em algumas execuções e dificuldades para iniciar o WebKit devido à ausência de algumas bibliotecas no ambiente.

Para deixar a comparação mais organizada, foi decidido utilizar somente o Chromium nas três modalidades, evitando misturar diferenças entre navegadores com diferenças entre os modos de execução.

## 8. Conclusão

O Headed foi interessante para acompanhar o que estava acontecendo no navegador e observar as ações dos testes. Já o Headless permite executar tudo sem precisar abrir uma janela, o que pode ser útil em processos automatizados.

Na execução paralela, a principal diferença é a possibilidade de distribuir os testes entre vários workers, permitindo que mais de um seja executado ao mesmo tempo.
