# Vinculação de modelo

O modelo vem de [`@hxbl/data`](/data/overview); os componentes se vinculam a ele por duas props, `$model` e `$field`. Esta página cobre o que é o modelo e as regras de vinculação compartilhadas por todos os componentes.

## O que é um modelo reativo

`reactive()` envolve um objeto simples em um `Proxy`. Leituras e escritas são interceptadas, objetos aninhados são envolvidos no acesso, e cada alteração emite um evento carregando o valor antigo, o valor novo e o caminho a partir da raiz:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

O objeto raiz deve ser um objeto; arrays são suportados como propriedades aninhadas, não como raiz. Os caminhos endereçam a árvore com notação de ponto (`user.name`, `items.[0].name`) e conduzem tanto o acesso a valores (`ERO.getValue` / `ERO.setValue`) quanto as assinaturas (`ERO.on`). Veja a [visão geral de `@hxbl/data`](/data/overview) para a API completa da camada de dados.

## Como os componentes usam dados reativos

### O padrão `$model` / `$field`

Todo componente capaz de formulário aceita:

- `$model` — um objeto reativo (`HxObject<T>`).
- `$field` — um caminho nesse objeto (`ModelPath<T> | HxDataPath`).

O componente lê com `ERO.getValue(model, field)` e grava com `ERO.setValue(model, field, value)`, ou com `ERO.setValueSilent()` quando a escrita não deve emitir eventos de alteração (por exemplo, debounce de entrada).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Propagação automática do modelo

`$model` é propagado aos descendentes por `DOMUtils.interposeToChildren()`. Declare-o uma vez em um contêiner e seus filhos podem se vincular apenas com `$field`:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Se nenhum ancestral fornecer `$model`, um filho vinculado recebe `undefined` e lança exceção ao ler o campo. Isso é intencional: um controle com `$field` mas sem modelo não tem valor para exibir ou gravar, então a configuração incorreta aparece imediatamente em vez de renderizar uma entrada vazia. Um `$field` que resolve para `null` é diferente — o contêiner materializa `{}` nesse slot e o filho permanece vinculado.

### Formas de caminho de campo

`$field` usa a mesma notação de `@hxbl/data`, resolvida contra o `$model` do componente:

| Forma | Exemplo | Significado |
|------|---------|---------|
| Caminho com pontos | `user.name` | Relativo a `$model` |
| Relativo com pontos | `./name`, `../name` | Desce de / sobe a partir de `$model` |
| Absoluto | `/user.name` | A partir da raiz reativa; os segmentos ainda usam `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Todas as três vinculam o mesmo campo. Curingas (`*`) são apenas padrões de evento; não são aceitos em `$field`.

### Props de estado reativo

`$visible`, `$disabled` e `$readonly` aceitam três formas:

- `boolean` — uma constante.
- `(model) => boolean` — avaliada na montagem e quando sua identidade muda; não é reavaliada em alterações do modelo, então serve para valores que permanecem estáticos durante o tempo de vida da renderização do pai.
- `{on, handle, default}` — um monitor. `on` é um caminho de modelo ou array de caminhos, `handle(event, model, context)` roda quando um deles muda, e `default` fornece o valor inicial. `$visible` tem padrão `true`; `$disabled` e `$readonly` têm padrão `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

O valor inicial vem de `default`; `handle` não é executado para derivá-lo. Um handler de monitor deve tratar o modelo como somente leitura.

### Assinaturas refinadas

Os componentes se inscrevem nos caminhos que realmente usam, por meio de `ERO.on`. `useDataMonitor` traduz as props de estado acima em assinaturas em seus caminhos declarados e chama `forceUpdate()` apenas quando `visible` / `disabled` / `readonly` realmente muda, ou quando um handler `$change` pede uma repintura. As vinculações de valor se inscrevem diretamente em seu caminho `$field` — o `HxLabel`, por exemplo, registra um ouvinte no caminho vinculado para que escritas externas no modelo atualizem o texto.

Uma mutação, portanto, desperta os componentes vinculados àquele caminho, não toda a árvore React. É por isso que um modelo grande pode ser compartilhado por muitos componentes sem transformar cada tecla em uma renderização de toda a árvore. O custo é que o modelo não é estado React: o React não notará uma mutação direta a menos que um componente esteja inscrito nela.
