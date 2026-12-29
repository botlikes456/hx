# Comparação

O HX não é um substituto direto de uma biblioteca de componentes controlados. A diferença é mais fácil de ver em três camadas: em relação a bibliotecas de componentes em geral, em relação a bibliotecas React especificamente, e em relação a bibliotecas Vue/Angular cujos frameworks já trazem reatividade.

## Diferenças em relação a bibliotecas de componentes em geral

A maioria das bibliotecas de componentes são coleções de widgets: cada componente recebe props e emite eventos, e a aplicação decide onde o estado vive e como ele se move entre componentes. O HX toma uma posição sobre essa questão — ele fornece uma camada de dados junto com os componentes e torna a vinculação parte da API do componente.

| Preocupação | Bibliotecas de componentes em geral | HX |
|---------|-------------------------------|----|
| Propriedade do estado | Preocupação da aplicação; os componentes são em sua maioria sem estado | `@hxbl/data` faz parte da mesma família de pacotes dos componentes |
| Vinculação de dados | Props e eventos; a vinculação bidirecional fica com o app ou uma biblioteca de formulários | `$model` + `$field` no próprio componente |
| Sincronia entre componentes | O app passa dados para baixo ou introduz um store compartilhado | O modelo emite eventos de alteração no nível do caminho; todo componente inscrito naquele caminho atualiza |
| Estilização | Varia: CSS/SCSS, nomes de classe, CSS-in-JS | Atributos `data-hx-*` e propriedades personalizadas CSS em uma camada de cascata |
| Runtime extra | Frequentemente um runtime de estilização e/ou uma biblioteca de formulários | Sem runtime de CSS-in-JS, sem biblioteca de formulários |
| Opinionação | Geralmente deixa você escolher o gerenciamento de estado | Prescreve o modelo e o estilo de vinculação |

A sincronia entre componentes não é um recurso separado em cima da vinculação; ela decorre do sistema de eventos do modelo. Uma escrita pelo proxy emite um evento de alteração carregando o caminho, o valor antigo e o valor novo. Todo componente inscrito naquele caminho — ou em um caminho curinga correspondente — recebe o evento e se atualiza, onde quer que esteja na árvore React:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

Nenhum contexto compartilhado, barramento de eventos ou re-renderização do pai está envolvido. Essa é a peça que uma biblioteca de componentes geral deixa para a aplicação: ela define onde um valor é armazenado, mas não como o resto da interface fica sabendo da alteração.

A consequência é uma biblioteca mais estreita e mais opinativa. Controles, rótulos, tabelas e seletores permanecem consistentes de graça, mas a aplicação adota o sistema de modelo em vez de plugar o HX em um contêiner de estado arbitrário.

## Diferenças em relação a bibliotecas de componentes React

Bibliotecas de componentes React normalmente seguem a convenção de componente controlado: um componente recebe `value` e chama `onChange`, e a aplicação armazena o valor no estado React ou em um store. O HX substitui esse contrato por um modelo proxy mutável.

| Preocupação | Bibliotecas de componentes React típicas | HX |
|---------|-----------------------------------|----|
| Valor de campo | `value` + `onChange` por campo | `$model` + `$field`; o componente lê e grava o modelo |
| Propriedade do estado | Elevado ao estado React, frequentemente duplicado em uma biblioteca de formulários e um cache do servidor | Um objeto reativo; todo componente vinculado o compartilha |
| Atualizações | Uma escrita de estado re-renderiza a subárvore do componente dono | Assinaturas no nível do caminho; apenas os componentes vinculados ao caminho alterado atualizam |
| Campos relacionados | Handlers leem e atualizam outras fatias de estado | Qualquer componente pode ler qualquer caminho a qualquer momento |
| Formulários | Formik, React Hook Form ou handlers escritos à mão são comumente adicionados | `HxWithCheck` e as APIs de contexto de formulário são integrados |
| Estilização | CSS-in-JS ou nomes de classe gerados são comuns | Atributos `data-hx-*` e propriedades personalizadas CSS |
| Acoplamento | O pacote de interface é independente de qualquer biblioteca de estado | Os componentes são projetados em torno de `@hxbl/data` |

O modelo de renderização do React não muda: o modelo não é estado React, e o React não o rastreia automaticamente. Os componentes se inscrevem nos caminhos que usam com `ERO.on` e se atualizam quando esses caminhos mudam. O modelo mental React mais próximo é o store mutável de uma biblioteca de formulários — mas o mesmo modelo também sustenta tabelas, seletores, painéis e rótulos simples, não apenas o envio de formulários.

## Diferenças em relação a bibliotecas Vue e Angular

Vue e Angular já fornecem reatividade no nível do framework, e suas bibliotecas de componentes são construídas sobre ela. O HX traz uma ideia comparável ao React, mas como um modelo explícito e endereçado por caminho, em vez de uma parte implícita do sistema de renderização.

| Preocupação | Bibliotecas de componentes Vue / Angular | HX |
|---------|-----------------------------------|----|
| Fonte de reatividade | Vue: `reactive()` / `ref()`; Angular: observables RxJS, controles de formulário e signals | Um modelo proxy de `@hxbl/data` com eventos de alteração baseados em caminho |
| Sintaxe de vinculação | Vue: `v-model`; Angular: `[(ngModel)]` ou `formControlName` | `$model` + `$field` com um caminho em string |
| Rastreamento de atualizações | O Vue rastreia dependências durante a renderização; o Angular usa detecção de alterações, observables ou signals | Os componentes se inscrevem explicitamente em caminhos com `ERO.on`; estado React não está envolvido |
| Validação | Módulos de formulário do framework ou validadores de terceiros | `HxWithCheck` e APIs de contexto de formulário, separados do modelo |
| Acoplamento ao framework | Atrelado ao runtime do framework (compilador de templates, DI, detecção de alterações) | A camada de dados é agnóstica de framework; os componentes são apenas React |

Um desenvolvedor Vue reconhecerá o modelo baseado em proxy, mas o HX não rastreia dependências automaticamente durante a renderização: um componente deve se inscrever nos caminhos que exibe. Um desenvolvedor Angular vindo de Reactive Forms reconhecerá os caminhos explícitos e a separação entre modelo e validação, mas não há objeto `FormGroup`, pipeline de observables ou injeção de dependência para aprender.

O fio comum: Vue e Angular tornam a reatividade uma primitiva do framework; o HX a empacota como uma camada de dados explícita à qual os componentes React optam por participar, um caminho de cada vez.
