# Minhas finanças

Controle de gastos, cartões, contas fixas e investimentos, em português e sem cadastro. Funciona no computador e no celular, e os dados ficam só no aparelho de quem usa.

![Tela inicial, com o que sobrou no mês e a barra que mostra para onde foi o dinheiro](docs/inicio.png)

**Abrir o site: https://felipedellarosa.github.io/minhas-financas/**

## O que ele faz

- **Mostra pouca coisa por vez.** O Início tem só o que sobrou, a barra e os últimos lançamentos. Gastos e Contas são divididos em abas.
- **Mostra para onde foi o dinheiro.** Uma barra divide o mês por categoria, em vermelho, e deixa a sobra em verde.
- **Organiza os gastos** em 10 categorias, escolhidas por ícone, com limite por categoria se você quiser.
- **Reconhece as marcas mais usadas**, como Spotify, Netflix, iFood e Uber, e mostra o ícone ao lado do gasto.
- **Separa o vale** (VA e VR) do dinheiro do mês, com saldo próprio e o valor que cai todo mês.
- **Leva a sobra para o mês seguinte.** E deixa atualizar quanto você tem na conta sem lançar nada: as faturas que ainda vão vencer continuam descontadas.
- **Separa por cartão.** Você adiciona os seus e vê todos juntos ou cada um por si, com a cor do banco.
- **Respeita o dia que o cartão fecha.** Compra feita no dia do fechamento, ou depois, conta no mês seguinte. O site também mostra o limite disponível, com as parcelas futuras já descontadas.
- **Estorno de compra.** Total ou de uma parte. O valor volta para o limite e abate da fatura do mês em que caiu.
- **Divide o cartão por pessoa.** Se alguém mais usa seu cartão, a compra dela ganha uma cor, sai dos seus gastos e entra no que você tem para receber.
- **Lança as contas fixas sozinho** todo mês, no cartão ou fora dele.
- **Importa extrato e fatura** em PDF, OFX, CSV ou Excel. Você confere a lista antes de salvar, e o que já foi lançado vem desmarcado.
- **Calcula quanto os investimentos rendem.** Cotas vezes rendimento por mês, e contas que rendem todo dia útil pelo CDI.
- **Importa a carteira da B3**, pelas planilhas Movimentação e Posição.
- **Ajuda quando algo dá errado.** Em Configurações, "Resolver um problema" devolve o que foi excluído, acha gasto repetido, acerta a fatura com o banco, troca vários lançamentos de uma vez e confere seus dados.
- **Fica do seu jeito.** Tema, tamanho das letras, tela inicial, cartão que já vem marcado, o que aparece no Início e um botão para esconder os valores.
- **Exporta uma planilha** com todos os lançamentos.
- **Faz backup** em um arquivo, que você restaura em outro aparelho.

| Importar a fatura | Investimentos |
|---|---|
| ![Tela de conferência da fatura importada](docs/importar.png) | ![Tela de investimentos](docs/investimentos.png) |

| Tema claro | No celular | Configurações |
|---|---|---|
| ![Tela inicial no tema claro](docs/claro.png) | <img src="docs/celular.png" alt="Início no celular" width="220"> | <img src="docs/configuracoes.png" alt="Configurações no celular, com cinco grupos" width="220"> |

Os números das imagens são inventados. O site começa vazio.

## Como instalar

Abra o site e clique em **Instalar**, no aviso que aparece no topo. Ele ganha ícone, abre em janela própria e funciona sem internet.

- **iPhone:** no Safari, toque em Compartilhar, depois em **Adicionar à Tela de Início**.
- **Android:** no Chrome, abra o menu e toque em **Instalar app**.
- **Computador:** no Chrome ou no Edge, clique em **Instalar** no topo da tela, ou no ícone de instalar na barra de endereço.

Cada aparelho guarda os próprios dados. Para levar de um para outro, use o backup em **Configurações**, no grupo Meus dados.

## Como abrir sem publicar, no próprio computador

Você precisa do [Node.js](https://nodejs.org).

1. Baixe o projeto (botão **Code**, depois **Download ZIP**) e extraia a pasta.
2. No Windows, abra `local/abrir-site.bat`. Em outros sistemas, rode `npm start`.
3. Acesse http://localhost:5500.

Os dados ficam no navegador. Limpar os dados do navegador apaga tudo, então baixe um backup em **Configurações** de vez em quando.

## Que arquivos ele importa

| Origem | Formato |
|---|---|
| Nubank, conta e fatura | CSV ou OFX |
| Inter, conta e fatura | CSV ou OFX |
| Mercado Pago, conta | CSV |
| Outros bancos | OFX, ou CSV e Excel com data, descrição e valor |
| B3, Movimentação e Posição | Excel (.xlsx) |
| Qualquer banco, quando só há PDF | PDF com texto, com ou sem senha |

O PDF é lido no próprio aparelho, com o [pdf.js](https://mozilla.github.io/pdf.js/) da Mozilla (licença Apache 2.0). Cada banco desenha o PDF de um jeito, então confira a lista antes de lançar. OFX e CSV são mais certeiros.

A importação foi testada com arquivos de exemplo que imitam os formatos de cada banco, e ainda falta conferir com arquivos reais.

## Privacidade

- Os lançamentos e os arquivos importados não saem do aparelho.
- O site acessa dois serviços de fora: o Banco Central, para saber a taxa do CDI, e o Google Fonts, para as letras. Se o leitor de PDF não estiver junto do site, ele é baixado do jsDelivr. Nenhum deles recebe seus dados financeiros.

## Como o projeto é organizado

| Pasta ou arquivo | O que é |
|---|---|
| `index.html` | O aplicativo inteiro: telas, estilos e código. É aqui que se mexe. |
| `local.js`, `backup.js` | Salvam os dados no navegador e fazem o backup. |
| `app/` | Ícones e o que permite instalar e usar sem internet. |
| `montar-site.py` | Gera a pasta `site/`. |
| `site/` | O site pronto. A cada envio para a `main`, o GitHub publica esta pasta. |
| `local/` | Liga o site no próprio computador. |
| `login/` | Versão opcional com contas, usando Supabase. Ainda não foi ligada a um banco real. |
| `testes/` | Um robô que usa o site como uma pessoa, no tamanho de PC e de celular. |

Depois de mudar o `index.html`, rode:

```sh
python3 montar-site.py
```

Para testar (precisa do Google Chrome instalado):

```sh
npm install
npm run testar
```

## Próximos passos

- [ ] Testar a importação com arquivos reais de cada banco
