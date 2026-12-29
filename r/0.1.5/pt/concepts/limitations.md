# Limitações

A vinculação reativa é deliberadamente pequena: ela move valores, não substitui o estado do React nem um sistema de validação. Estas são as restrições para projetar em torno.

## Restrições de modelo

- **A raiz deve ser um objeto.** `reactive([])` lança exceção; envolva arrays em um objeto (`reactive({items: []})`).
- **`.` e `*` são caracteres de caminho reservados.** Uma propriedade cujo nome contém `.` é dividida em segmentos, e uma propriedade chamada `*` é tratada como curinga, então nenhuma das duas pode ser endereçada literalmente.
- **Mute através do proxy.** `ERO.revoke()` retorna o objeto simples subjacente; alterações feitas nesse objeto não emitem eventos. O mesmo se aplica a qualquer cópia destacada.
- **Caminhos longos são strings.** Os caminhos não são verificados contra o tipo do modelo em runtime. Ler um caminho com erro de digitação retorna `undefined`; escrever um materializa o caminho informado, então um erro de digitação pode criar estrutura indesejada em vez de falhar.

## Escritas silenciosas

`ERO.setValueSilent()` tem padrão `mute-all`: a escrita é aplicada mas nenhum evento de alteração é disparado. Passe `'loud'` ou `'mute-leaf'` quando alguns ouvintes ainda devam rodar. Componentes de entrada usam a forma silenciosa para digitação com debounce, então a lógica de vinculação não deve assumir que cada tecla produz um evento.

## Integração com React

- **Não espelhe o modelo no estado do React.** Manter uma cópia `useState` dos mesmos dados recria o problema de sincronização que o modelo existe para evitar. Use estado React para preocupações apenas de interface (`open`, `hovered`, rascunhos locais) e o modelo reativo para dados de negócio.
- **O modelo não é um mecanismo de validação.** A vinculação fornece propagação de valores, não regras. Use [`HxWithCheck`](/components/with-check) e as APIs de contexto de formulário para validação.
- **Mutações não são pedidos de renderização.** Um componente re-renderiza quando um caminho ao qual se inscreve muda. Escrever em um caminho que nada exibe é correto e barato, mas não atualizará componentes React arbitrários que leem o modelo durante a renderização.
