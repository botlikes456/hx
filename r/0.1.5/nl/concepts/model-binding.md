# Modelbinding

Het model komt uit [`@hxbl/data`](/data/overview); de componenten binden eraan via twee props, `$model` en `$field`. Deze pagina behandelt wat het model is en de bindingsregels die alle componenten delen.

## Wat een reactief model is

`reactive()` wikkelt een gewoon object in een `Proxy`. Lezen en schrijven worden onderschept, geneste objecten worden bij toegang gewikkeld, en elke wijziging emit een event met de oude waarde, de nieuwe waarde en het pad vanaf de root:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

Het rootobject moet een object zijn; arrays worden ondersteund als geneste eigenschappen, niet als root. Paden adresseren de boom met puntnotatie (`user.name`, `items.[0].name`) en sturen zowel waardetoegang (`ERO.getValue` / `ERO.setValue`) als abonnementen (`ERO.on`) aan. Zie het [`@hxbl/data`-overzicht](/data/overview) voor de volledige datalaag-API.

## Hoe componenten reactieve data gebruiken

### Het `$model` / `$field`-patroon

Elke formuliergeschikte component accepteert:

- `$model` — een reactief object (`HxObject<T>`).
- `$field` — een pad in dat object (`ModelPath<T> | HxDataPath`).

De component leest met `ERO.getValue(model, field)` en schrijft met `ERO.setValue(model, field, value)`, of met `ERO.setValueSilent()` wanneer de schrijving geen change-events mag emitteren (bijvoorbeeld debouncen van invoer).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Automatische doorgifte van het model

`$model` wordt doorgegeven aan afstammelingen via `DOMUtils.interposeToChildren()`. Declareer het één keer op een container en de kinderen kunnen alleen met `$field` binden:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

Als geen voorouder `$model` levert, ontvangt een gebonden kind `undefined` en gooit een fout wanneer het het veld leest. Dit is opzettelijk: een besturingselement met een `$field` maar zonder model heeft geen waarde om te tonen of te schrijven, dus de foutconfiguratie komt onmiddellijk naar voren in plaats van een lege invoer te renderen. Een `$field` die resolveert naar `null` is anders — de container materialiseert `{}` in die slot en het kind blijft gebonden.

### Vormen van veldpaden

`$field` gebruikt dezelfde notatie als `@hxbl/data`, opgelost tegen de `$model` van de component:

| Vorm | Voorbeeld | Betekenis |
|------|---------|---------|
| Puntpad | `user.name` | Relatief aan `$model` |
| Punt-relatief | `./name`, `../name` | Afdalen van / omhoog lopen vanaf `$model` |
| Absoluut | `/user.name` | Vanaf de reactieve root; segmenten gebruiken nog steeds `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

Alle drie binden hetzelfde veld. Wildcards (`*`) zijn alleen eventpatronen; ze worden niet geaccepteerd in `$field`.

### Reactieve statusprops

`$visible`, `$disabled` en `$readonly` accepteren drie vormen:

- `boolean` — een constante.
- `(model) => boolean` — geëvalueerd bij mount en wanneer de identiteit verandert; het wordt niet opnieuw geëvalueerd bij modelwijzigingen, dus het is geschikt voor waarden die statisch blijven gedurende de levensduur van de render van de parent.
- `{on, handle, default}` — een monitor. `on` is een modelpad of array van paden, `handle(event, model, context)` draait wanneer een ervan verandert, en `default` levert de initiële waarde. `$visible` staat standaard op `true`; `$disabled` en `$readonly` op `false`.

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

De initiële waarde komt uit `default`; `handle` wordt niet uitgevoerd om deze af te leiden. Een monitorhandler moet het model als alleen-lezen behandelen.

### Fijne abonnementen

Componenten abonneren zich op de paden die ze daadwerkelijk gebruiken, via `ERO.on`. `useDataMonitor` vertaalt de statusprops hierboven naar abonnementen op hun gedeclareerde paden en roept `forceUpdate()` alleen aan wanneer `visible` / `disabled` / `readonly` daadwerkelijk verandert, of wanneer een `$change`-handler om een hertekening vraagt. Waardebindingen abonneren zich direct op hun `$field`-pad — `HxLabel` registreert bijvoorbeeld een listener op het gebonden pad zodat externe modelschrijvingen de tekst vernieuwen.

Een mutatie wekt daardoor de componenten die aan dat pad zijn gebonden, niet de hele React-boom. Daarom kan een groot model door veel componenten worden gedeeld zonder dat elke toetsaanslag een boombrede render wordt. De kosten zijn dat het model geen React-state is: React merkt een directe mutatie niet op tenzij een component erop is geabonneerd.
