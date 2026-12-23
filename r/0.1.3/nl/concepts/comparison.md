# Vergelijking

HX is geen drop-in vervanging voor een gecontroleerde componentbibliotheek. Het verschil is het makkelijkst te zien in drie lagen: ten opzichte van componentbibliotheken in het algemeen, ten opzichte van React-bibliotheken specifiek, en ten opzichte van Vue-/Angular-bibliotheken waarvan de frameworks al reactiviteit leveren.

## Verschillen met algemene componentbibliotheken

De meeste componentbibliotheken zijn verzamelingen widgets: elke component ontvangt props en emit events, en de applicatie beslist waar state leeft en hoe die tussen componenten beweegt. HX kiest een positie in die kwestie — het levert een datalaag samen met de componenten en maakt binding deel van de component-API.

| Zorg | Componentbibliotheken in het algemeen | HX |
|---------|-------------------------------|----|
| State-eigendom | Zorg van de applicatie; componenten zijn meestal stateless | `@hxbl/data` maakt deel uit van dezelfde pakketfamilie als de componenten |
| Databinding | Props en events; tweerichtingsbinding wordt overgelaten aan de app of een formulierbibliotheek | `$model` + `$field` op de component zelf |
| Synchronisatie tussen componenten | De app geeft data door of voert een gedeelde store in | Het model emit change-events op padniveau; elke component die op dat pad is geabonneerd, werkt bij |
| Styling | Varieert: CSS/SCSS, classnamen, CSS-in-JS | `data-hx-*`-attributen en CSS-custom-properties in een cascadelayer |
| Extra runtime | Vaak een stylingruntime en/of formulierbibliotheek | Geen CSS-in-JS-runtime, geen formulierbibliotheek |
| Mening | Laat je meestal je eigen statebeheer kiezen | Schrijft het model en de bindingsstijl voor |

Synchronisatie tussen componenten is geen aparte functie bovenop binding; het volgt uit het eventsysteem van het model. Een schrijving door de proxy emit een change-event met het pad, de oude waarde en de nieuwe waarde. Elke component die op dat pad — of op een bijpassend wildcardpad — is geabonneerd, ontvangt het event en werkt zichzelf bij, waar deze zich ook in de React-boom bevindt:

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

Geen gedeelde context, eventbus of parent-render is betrokken. Dat is het deel dat een algemene componentbibliotheek aan de applicatie overlaat: het definieert waar een waarde wordt opgeslagen, maar niet hoe de rest van de UI van de wijziging hoort.

Het gevolg is een smallere, meer eigenzinnige bibliotheek. Besturingselementen, labels, tabellen en pickers blijven gratis consistent, maar de applicatie adopteert het modelsysteem in plaats van HX in een willekeurige statecontainer te pluggen.

## Verschillen met React-componentbibliotheken

React-componentbibliotheken volgen meestal de conventie voor gecontroleerde componenten: een component ontvangt `value` en roept `onChange` aan, en de applicatie slaat de waarde op in React-state of een store. HX vervangt dat contract door een muteerbaar proxymodel.

| Zorg | Typische React-componentbibliotheken | HX |
|---------|-----------------------------------|----|
| Veldwaarde | `value` + `onChange` per veld | `$model` + `$field`; de component leest en schrijft het model |
| State-eigendom | Opgetild in React-state, vaak gedupliceerd in een formulierbibliotheek en een servercache | Eén reactief object; elke gebonden component deelt het |
| Updates | Een stateschrijving rendert de subtree van de eigenaar opnieuw | Abonnementen op padniveau; alleen de componenten die aan het gewijzigde pad zijn gebonden, werken bij |
| Gerelateerde velden | Handlers lezen en werken andere stateslices bij | Elke component kan elk pad op elk moment lezen |
| Formulieren | Formik, React Hook Form of handgeschreven handlers worden vaak toegevoegd | `HxWithCheck` en de formuliercontext-API's zijn ingebouwd |
| Styling | CSS-in-JS of gegenereerde classnamen zijn gebruikelijk | `data-hx-*`-attributen en CSS-custom-properties |
| Koppeling | Het UI-pakket is onafhankelijk van een statebibliotheek | De componenten zijn rond `@hxbl/data` ontworpen |

Het rendermodel van React is ongewijzigd: het model is geen React-state, en React volgt het niet automatisch. Componenten abonneren zich op de paden die ze gebruiken met `ERO.on` en werken zichzelf bij wanneer die paden veranderen. Het dichtstbijzijnde mentale model in React is een muteerbare store van een formulierbibliotheek — maar hetzelfde model ondersteunt ook tabellen, pickers, panelen en gewone labels, niet alleen formulierverzending.

## Verschillen met Vue- en Angular-bibliotheken

Vue en Angular bieden al reactiviteit op frameworkniveau, en hun componentbibliotheken bouwen daarop voort. HX brengt een vergelijkbaar idee naar React, maar als expliciet, op paden gericht model in plaats van een impliciet deel van het rendersysteem.

| Zorg | Vue-/Angular-componentbibliotheken | HX |
|---------|-----------------------------------|----|
| Reactiviteitsbron | Vue: `reactive()` / `ref()`; Angular: RxJS-observables, form controls en signals | Een proxymodel uit `@hxbl/data` met op paden gebaseerde change-events |
| Bindingssyntaxis | Vue: `v-model`; Angular: `[(ngModel)]` of `formControlName` | `$model` + `$field` met een stringpad |
| Update-tracking | Vue volgt afhankelijkheden tijdens renderen; Angular gebruikt change detection, observables of signals | Componenten abonneren zich expliciet op paden met `ERO.on`; React-state is niet betrokken |
| Validatie | Formuliermodules van het framework of externe validators | `HxWithCheck` en formuliercontext-API's, los van het model |
| Frameworkkoppeling | Gebonden aan de frameworkruntime (templatecompiler, DI, change detection) | De datalaag is framework-agnostisch; de componenten zijn alleen voor React |

Een Vue-ontwikkelaar zal het proxy-gebaseerde model herkennen, maar HX volgt geen afhankelijkheden automatisch tijdens renderen: een component moet zich abonneren op de paden die deze toont. Een Angular-ontwikkelaar die van Reactive Forms komt, herkent de expliciete paden en de scheiding van model en validatie, maar er is geen `FormGroup`-object, observable-pipeline of dependency injection om te leren.

De rode draad: Vue en Angular maken reactiviteit een frameworkprimitief; HX verpakt het als een expliciete datalaag waar React-componenten per pad op intekenen.
