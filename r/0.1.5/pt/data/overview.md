# @hxbl/data

Gerenciamento reativo de dados baseado em Proxy para TypeScript. Zero dependências, tree-shakeable, segurança total de tipos.

## Recursos principais

- **Reatividade aninhada** — objetos e arrays são envolvidos automaticamente em proxies
- **Rastreamento de alterações por caminho** — inscreva-se em alterações em qualquer profundidade com caminhos em notação de ponto
- **Escuta com curinga** — corresponda a todas as alterações (`*`), uma subárvore de ramo (`user.*`) ou qualquer segmento único (`items.*.name`)
- **Navegação de hierarquia** — percorra para cima/baixo a árvore reativa: pai, raiz, resolução de caminho
- **Revocação** — desembrulhe objetos reativos de volta para JavaScript simples
- **Utilitários de caminho tipados** — `get`/`set` profundos seguros com inferência completa de tipos

## Instalação

```bash
pnpm add @hxbl/data
```

## Exemplo rápido

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## Mapa da API

| Categoria | API | Descrição |
|----------|-----|-------------|
| Criação | `reactive()` | Cria um objeto raiz reativo (arrays devem ser aninhados, não raízes) |
| Escuta | `ERO.on()` | Inscreve-se em alterações |
| | `ERO.off()` | Cancela a inscrição |
| | `ERO.emit()` | Dispara manualmente um evento de alteração |
| | `ERO.changeEventOf()` | Constrói um evento de alteração sem dispará-lo |
| Inspeção | `ERO.isReactiveRoot()` | Verifica se o objeto é uma raiz reativa |
| | `ERO.isReactiveObject()` | Verifica se o objeto é reativo |
| Navegação | `ERO.rootOf()` | Obtém a raiz a partir de qualquer objeto aninhado |
| | `ERO.parentOf()` | Obtém o pai |
| | `ERO.pathOf()` | Resolve o caminho para/de qualquer nó |
| | `ERO.pathToRoot()` | Obtém o caminho absoluto a partir da raiz |
| | `ERO.pathToParent()` | Obtém o segmento de caminho a partir do pai |
| | `ERO.loosePathOf()` | Como `pathOf`, mas retorna `undefined` para entrada nula |
| Acesso a valores | `ERO.getValue()` | Obtém o valor no caminho (simples ou reativo) |
| | `ERO.setValue()` | Define o valor no caminho (dispara eventos) |
| | `ERO.setValueSilent()` | Define o valor sem eventos |
| Revocação | `ERO.revoke()` | Desembrulha reativo → objeto simples |
| Utilitários | `ERO.fake()` | Cria um objeto reativo stub |
| | `get()` / `set()` | Travessia de caminho de baixo nível |
| | `parsePath()` | Analisa `"a.b.[0].c"` em segmentos |
| | `EventEmitter` | Pub/sub independente |
