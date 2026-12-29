# @hxbl/data

Proxy-gebaseerd reactief databeheer voor TypeScript. Nul afhankelijkheden, tree-shakeable, volledige typeveiligheid.

## Kernfuncties

- **Geneste reactiviteit** — objecten en arrays worden automatisch in proxies gewikkeld
- **Padgebaseerde wijzigingsregistratie** — abonneer je op wijzigingen op elke diepte met puntnotatiepaden
- **Wildcardluisteren** — match alle wijzigingen (`*`), een branchesubtree (`user.*`), of elk enkel segment (`items.*.name`)
- **Hiërarchienavigatie** — loop op/neer de reactieve boom: parent, root, padresolutie
- **Intrekking (revocation)** — reactieve objecten uitpakken naar gewone JavaScript
- **Getypeerde padhulpmiddelen** — veilige diepe `get`/`set` met volledige type-inferentie

## Installatie

```bash
pnpm add @hxbl/data
```

## Snel voorbeeld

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

## API-overzicht

| Categorie | API | Beschrijving |
|----------|-----|-------------|
| Aanmaken | `reactive()` | Maak een reactief rootobject (arrays moeten genest zijn, niet roots) |
| Luisteren | `ERO.on()` | Abonneer op wijzigingen |
| | `ERO.off()` | Afmelden |
| | `ERO.emit()` | Change-event handmatig triggeren |
| | `ERO.changeEventOf()` | Bouw een change-event zonder het af te vuren |
| Inspectie | `ERO.isReactiveRoot()` | Controleren of een object een reactieve root is |
| | `ERO.isReactiveObject()` | Controleren of een object reactief is |
| Navigatie | `ERO.rootOf()` | Root ophalen vanaf elk genest object |
| | `ERO.parentOf()` | Parent ophalen |
| | `ERO.pathOf()` | Pad naar/van elke node oplossen |
| | `ERO.pathToRoot()` | Absoluut pad vanaf root ophalen |
| | `ERO.pathToParent()` | Padsegment vanaf parent ophalen |
| | `ERO.loosePathOf()` | Zoals `pathOf`, maar geeft `undefined` voor null-invoer |
| Waardetoegang | `ERO.getValue()` | Waarde op pad ophalen (gewoon of reactief) |
| | `ERO.setValue()` | Waarde op pad instellen (triggert events) |
| | `ERO.setValueSilent()` | Waarde instellen zonder events |
| Intrekking | `ERO.revoke()` | Reactief uitpakken → gewoon object |
| Hulpmiddelen | `ERO.fake()` | Maak een stub-reactief object |
| | `get()` / `set()` | Low-level padtraversering |
| | `parsePath()` | `"a.b.[0].c"` parsen naar segmenten |
| | `EventEmitter` | Zelfstandige pub/sub |
