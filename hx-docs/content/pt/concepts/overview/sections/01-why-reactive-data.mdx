# Por que dados reativos

Os componentes HX não seguem o padrão de componente controlado. Um controle de formulário não é acionado por uma prop `value` mais um callback `onChange`; ele se vincula diretamente a um modelo mutável baseado em proxy de [`@hxbl/data`](/data/overview). O modelo é a única fonte de verdade, compartilhada por cada componente que aponta para ele.

Esta é a principal diferença arquitetural entre o HX e a maioria das bibliotecas de componentes React, e molda como as aplicações que usam HX são escritas.

## A base do componente controlado

Com uma biblioteca de componentes controlados, a aplicação é dona do estado do formulário no estado React. Cada campo precisa de um valor e um handler de alteração, e campos relacionados precisam de handlers que leem e atualizam uns aos outros:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

Os mesmos dados frequentemente precisam ser elevados a um pai, repassados de volta, copiados para uma biblioteca de formulários e mantidos em sincronia com um cache do servidor. Cada cópia é outro lugar onde o valor pode divergir.

## A alternativa reativa

Com o HX, a aplicação é dona de um objeto reativo. Os componentes o leem e gravam por caminho:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

Não há handler de alteração para escrever, nem spread de objeto a cada tecla, nem segunda cópia dos valores dos campos. Digitar em qualquer entrada atualiza o modelo; qualquer outra coisa vinculada ao mesmo caminho vê o novo valor. A lógica de negócio pode ler `user.name` diretamente, a qualquer momento, sem pedir ao React o estado atual.

O compromisso é deliberado: o modelo vive fora do ciclo de renderização do React. Mutá-lo não re-renderiza a árvore por si só — os componentes se inscrevem nos caminhos que lhes importam, como descrito em [Vinculação de modelo](/concepts/model-binding).
