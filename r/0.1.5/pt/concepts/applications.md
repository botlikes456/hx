# Aplicações recomendadas

## Boa adequação

O HX é voltado para aplicações onde formulários e dados são o produto:

- **Ferramentas internas corporativas e consoles administrativos** — telas de CRUD, fluxos de aprovação, configuração de back-office.
- **Aplicações com muitos formulários** — formulários longos, conjuntos dinâmicos de campos e assistentes de várias etapas em que muitos controles leem e gravam um único modelo.
- **Espaços de trabalho densos em dados** — tabelas, filtros, painéis de detalhes e editores sobre os mesmos objetos; a vinculação evita copiar linhas entre componentes.
- **Coordenação entre componentes** — um seletor em um painel atualizando um resumo em outro, ou uma tabela se atualizando a partir de um modelo de formulário, sem elevar o estado a um pai comum.
- **Bundles sensíveis a dependências** — aplicações que não podem arcar com um runtime de CSS-in-JS ou uma biblioteca de formulários sobre o React.

## Adequação mais fraca

- **Páginas estáticas minúsculas** onde algumas entradas controladas são mais simples do que adotar uma camada de dados.
- **Arquiteturas comprometidas com o estado do React como única fonte de verdade** (por exemplo, um store Redux imutável com requisitos de viagem no tempo). O HX ainda pode renderizar esses dados, mas manter um modelo reativo como segunda fonte de verdade anula o propósito.
