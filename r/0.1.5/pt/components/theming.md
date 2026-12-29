# Tematização

Todas as cores nos componentes hx são propriedades personalizadas CSS declaradas em `div[data-hx-root]` e `div[data-hx-portal-root]`. Um tema é apenas um conjunto de valores para essas propriedades, ativado pelo atributo `data-hx-theme` nos elementos raiz. Não há CSS-in-JS nem cálculo de estilo em runtime — trocar um tema escreve um atributo e tudo acompanha.

> **Os temas incluídos são exemplos, não uma declaração de design.** As paletas `dark` e `fresh` existem para provar que o sistema de tokens funciona de ponta a ponta. Os tokens são o produto; trate cada cor fornecida como um placeholder e reestilize ao seu gosto — uma paleta personalizada completa é um arquivo CSS.

---

## Temas integrados

| Código | Paleta | Notas |
|------|---------|-------|
| `light` | Base | O padrão; nenhum arquivo de tema necessário, os tokens vivem em `styles/variables/` |
| `dark` | "Graphite" | Superfícies de grafite, acentos com peso 400, tinta escura sobre preenchimentos de acento |
| `fresh` | "Mint" | Primária verde-azulado, neutros verde-acinzentados, superfícies quase brancas |
| `system` | — | Segue `prefers-color-scheme`, resolvendo para `light` ou `dark` |

### Troca

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` aceita qualquer string, então um código de tema personalizado funciona da mesma maneira. A troca atualiza o atributo `data-hx-theme` em **todo** `div[data-hx-root]` e `div[data-hx-portal-root]` do documento — incluindo portais — sem re-renderizar nada. A escolha persiste em `localStorage` (chave `HX-THEME`) e sincroniza entre abas do navegador.

O padrão pode ser definido globalmente:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

Dentro da árvore React, `useHxTheme()` expõe os mesmos métodos.

---

## Temas personalizados

Um arquivo de tema é um arquivo CSS simples controlado pelo atributo. Copie `styles/variables/theme-dark.css` como esqueleto e substitua os valores:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

Importe-o em qualquer lugar depois dos estilos dos componentes e troque: `HxThemeContext.switchTo('my-brand')`.

Substitua apenas os tokens folha que deseja alterar — tokens derivados acompanham automaticamente. Por exemplo `--hx-border-color-hover` deriva de `--hx-border-color-hover-primary`, e as cores de borda disabled/readonly são misturadas de `--hx-border-color` + `--hx-text-color-disabled` em runtime.

Se suas superfícies forem escuras, eleve `--hx-opacity-muted` (o padrão claro é `0.5`; o escuro fornece `0.75`). A opacidade mistura com a superfície que estiver atrás, então affordances esmaecidas em repouso (os ícones de limpar em select / datetime-picker) ficam ilegíveis em superfícies escuras a menos que seja elevada.

### Substituições em subárvores

Tokens são propriedades personalizadas herdadas, então você pode reestilizar uma região sem um tema:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

Todo elemento hx dentro de `aside.cool-region` assume esses valores. Observe que `--hx-bg-color` também pinta a própria tela da raiz, então substituí-lo na raiz recolore toda a superfície.

---

## Referência de tokens

| Grupo | Tokens |
|-------|--------|
| Cores de tema ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| Superfícies | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| Texto | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| Bordas | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` derivam) |
| Opacidade | `--hx-opacity-muted` |
| Backdrop | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| Sombra | `--hx-color-box-shadow` (`--hx-box-shadow` deriva) |

Tokens de contraste são por papel de cor, não um valor global único — por exemplo, warn fornece tinta escura porque branco falha em âmbar. Escolha o contraste de cada papel para seu próprio preenchimento.

---

## Atributos de dados

| Atributo | Definido em | Valor |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | Código de tema resolvido (`"light"`, `"dark"` ou um código personalizado) |

Use-o para seu próprio CSS condicionado ao tema:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## Exemplos ao vivo

Componentes hx reais rodando nesta página, reestilizados inteiramente pelo tema ativo. Alterne entre os temas integrados e veja cada cor acompanhar — esta é a mesma API `HxThemeContext.switchTo()` descrita acima, acionada pela própria demo.

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```
