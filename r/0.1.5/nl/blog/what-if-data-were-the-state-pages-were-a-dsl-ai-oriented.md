# Wat als data de state waren, pagina's een DSL en de hele stack AI-georiënteerd was?

*Geen useState-kopieën. Geen useEffect-synchronisatie. Geen useRef-bedrading. Alleen reactieve modellen, automatische binding, een pagina-DSL — en een vocabulaire dat AI-agenten kunnen lezen.*

*Ook gepubliceerd op [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

Er bestaan al veel React-componentbibliotheken. Sommige zijn prachtig ontworpen, sommige hebben honderden componenten, sommige leveren elke toegankelijkheidsprimitief die je je kunt wensen. Een extra toevoegen vraagt om een betere reden dan "de bestaande pasten niet bij onze smaak."

HX is ons antwoord op die vraag: **data is de state, en een pagina is een DSL.** Het bestaat om één reden — **de meeste React-componentbibliotheken laten het lastige deel aan de applicatie over.**

Ze geven je een knop, een invoerveld, een tabel en een dialoog. Daarna moet de applicatie beslissen waar de data leeft, hoe een formulierveld die bereikt, hoe een validatiebericht het veld bereikt, hoe een uitgeschakelde knop weet dat het formulier ongeldig is, hoe een tabel en een formulier in sync blijven, en hoe je voorkomt dat het geheel verandert in een stapel `useState`-, `onChange`- en `useEffect`-hooks. Die lijmcode is waar de meeste enterprise-React-applicaties hun tijd doorbrengen — en waar de meeste van hun bugs leven.

HX kiest een positie in die kwestie in plaats van die open te laten. Het is niet zomaar een verzameling widgets; het is een kleine stack van vier verbonden ideeën:

1. **Reactief model** — een framework-agnostische datalaag met op paden gerichte change-events.
2. **Automatische binding** — componenten lezen en schrijven het model via `$model` en `$field`.
3. **Stateless React** — bedrijfsstate leeft in het model, niet in componenten.
4. **DSLilize** — een hele pagina kan worden beschreven als een leesbare boom van data.

De vier ideeën zijn de reden dat de bibliotheek bestaat. Al het andere volgt eruit — inclusief de AI-georiënteerde laag: omdat een pagina een databoom is met een meegeleverd, getest vocabulaire, kunnen een mens of een agent deze genereren en valideren tegen hetzelfde contract. Ze veranderen ook hoe enterprise-teams het werk verdelen: een ontwerper of businessanalist kan een pagina beschrijven in dezelfde boom die een programmeur later ter plaatse verdiept, zonder deze te herschrijven.

## Het lijmcodeprobleem

Hier is het typische React-formulier — het patroon dat elke React-ontwikkelaar honderd keer heeft geschreven:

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

Het begint klein. Dan voeg je een formulierbibliotheek toe voor validatie, een gedeelde store om twee panelen te synchroniseren, een afgeleide state of `useEffect` om een knop uit te schakelen wanneer een veld leeg is, een kopie van de rijgegevens voor de tabel, en een resetactie die elk veld moet onthouden. Elke kopie van de state is nog een plek waar de waarde kan afwijken.

Niets hiervan is kritiek op React. Het gecontroleerde-componentmodel van React is eenvoudig en voorspelbaar. Maar het betekent dat elke componentbibliotheek die daarop is gebouwd hetzelfde bedradingsprobleem terug aan de applicatie moet geven.

HX lost het op in de datalaag.

## 01 — Reactief model

`@hxbl/data` is een proxy-gebaseerd reactief model met **op paden gerichte change-events**. Je maakt een gewoon object, wikkelt het in `reactive()` en muteert het als gewone JavaScript:

```ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(`${event.pathToRoot}: ${event.oldValue} -> ${event.newValue}`);
});

order.customer.name = 'Grace Hopper';
```

Het event draagt het pad (`customer.name` of `items.[0].quantity`), de oude waarde en de nieuwe waarde. Wildcards werken ook: `customer.*` bewaakt de hele subtree, `*` bewaakt alles. Arrays zijn ook reactief, dus `push`, `splice`, `sort` en aanverwanten emitteren wijzigingen.

Er is geen React-state betrokken op dit niveau. Het model is een muteerbare store die overal synchroon kan worden gelezen — een eventhandler, een validatiefunctie, een service, een test — zonder React om de huidige waarde te vragen.

## 02 — Automatische binding

De componenten binden direct aan dat model:

```tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
```

Er is geen `value` / `onChange`-paar om te schrijven. Typen in de invoer schrijft door de proxy heen, en elke component die op dat pad is geabonneerd, werkt bij — of deze naast de invoer staat, in een ander tabblad, in een tabelcel, of in een werkbalk die ervan afhangt. Er is geen gedeelde context, eventbus of parent-render nodig; synchronisatie tussen componenten volgt uit het eventsysteem van het model.

`$model` **erft ook door de boom heen**. Stel het één keer in op een container en afstammelingen hebben alleen `$field` nodig:

```tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
```

Reactieve statussen maken deel uit van hetzelfde bindingsverhaal. `$visible`, `$disabled` en `$readonly` accepteren een boolean, een functie of een `{on, handle}`-monitor die opnieuw evalueert wanneer het bewaakte pad verandert. Een knop kan afhangen van het feit dat `customer.name` niet leeg is; een veld kan alleen-lezen worden wanneer `order.locked` omslaat. Validatie wordt gedeclareerd met `$check` en draait door hetzelfde reactieve model.

Het resultaat is één model, één bindingsstijl en geen bedradingslaag ertussen.

## 03 — Stateless React

Dit is het idee dat mensen meestal verkeerd begrijpen, dus het is de moeite waard precies te zijn: **data is state**.

"Stateless React" betekent niet dat een React-app helemaal geen state heeft. Het betekent dat **bedrijfsstate niet in componentstate leeft**. Het model bezit deze. Componenten zijn kleine renderers die zich abonneren op de paden die ze tonen en schrijven naar de paden die ze bewerken. Een React-`useState` is gereserveerd voor UI-only zaken zoals een open popup of een gehoverde rij.

Dat heeft praktische gevolgen:

- Een formulier houdt geen kopie bij van het record dat wordt bewerkt.
- Een tabel houdt geen kopie bij van de rijen die deze rendert.
- Een werkbalk hoeft geen props door vier lagen te sturen om te weten of het formulier geldig is.
- Resetten is een mutatie van het model, geen rondje langs de lokale state van elke component.

De bibliotheek gebruikt React nog steeds normaal: het zijn gewone React 18/19-componenten, gerenderd door React, met hooks en contexten waar de implementatie ze nodig heeft. Het verschil zit in waar de bron van waarheid staat. Het rendermodel van React is ongewijzigd; componenten abonneren zich expliciet op paden en werken alleen bij wanneer de paden die hen aangaan veranderen.

Dit maakt het model ook makkelijk te testen. Je kunt het muteren, een validator aanroepen en op het resultaat asserten zonder een componentboom te mounten.

## 04 — DSLilize

Als data de state is, ligt de volgende vraag voor de hand: waarom zou de pagina zelf handmatig bedrade JSX moeten zijn?

HX levert een tweede pakket, `@hxbl/page`, dat een pagina beschrijft als een **leesbare boom van gewone data**. Een pagina ziet eruit als de pagina:

```ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
```

Dezelfde namen die je al kent uit de componentbibliotheek — `$model`, `$field`, `$visible`, `$disabled`, `$check`, `$change` — werken op boomniveau. Constructors geven gewone objecten terug en renderen zelf nooit iets. De runtime valideert de boom en rendert deze via dezelfde echte `@hxbl/components`-componenten.

"DSLilize" is het werkwoord dat we hiervoor gebruiken: een pagina omzetten in een leesbare, serialiseerbare beschrijving. Het is nog steeds TypeScript, nog steeds gecontroleerd door de compiler, nog steeds React onder de motorkap — maar de compositielaag is data.

Waarom doet dat ertoe?

- **De pagina leest als het resultaat.** Layout, velden, tabellen en acties zijn zichtbaar in één ingesprongen boom in plaats van verspreid over componentbestanden.
- **De hele pagina deelt één model.** Binding, validatie, reactieve statussen en acties erven van de root.
- **Het is inspecteerbaar als data.** Omdat de boom uit gewone objecten bestaat, kan tooling erdoorheen lopen, deze valideren of genereren.
- **Het is ontworpen om door tools te worden gelezen.** Omdat de boom gewone data is, kan deze worden geïnspecteerd, gevalideerd, geserialiseerd of gegenereerd — ook door een AI-agent. De volgende sectie legt uit hoe dat werkt.

We zullen niet beweren dat elke applicatie pagina's als bomen moet schrijven. `@hxbl/components` blijft een normale React-componentbibliotheek, en de DSL heeft een ontsnappingsmogelijkheid (`hxc` / `rc`) voor elke React-component of native tag. Maar voor formulier- en tabelintensieve enterprise-pagina's verwijdert het beschrijven van de pagina als data nog een laag lijmcode.

## Van ontwerper of BA naar productie, zonder herschrijven

Een van de duurste overdrachten in een enterprise-softwareteam gebeurt tussen de mensen die de bedrijfspagina begrijpen en de mensen die deze implementeren.

Een businessanalist of ontwerper weet wat het orderscherm moet bevatten: welke velden bij elkaar horen, welke alleen-lezen zijn na indienen, hoe de tabel onder het formulier staat, welke actie een bevestigingsdialoog opent, welk validatiebericht verschijnt wanneer de klantnaam te kort is. Ze drukken dat uit in een ticket, een Figma-frame, een spreadsheet of een vergadering. Een ontwikkelaar vertaalt het vervolgens naar React: componentboom, state, handlers, validatie, overlays. Vereisten veranderen, het Figma-frame verandert, het ticket wordt bijgewerkt — en de React-implementatie wordt opnieuw vertaald. Elke vertaalstap verliest detail, en de mensen die om de bedrijfsregels geven, kunnen de code waarin die regels leven niet lezen.

HX verandert het medium van die overdracht.

Omdat een pagina een gewone boom van gedocumenteerde nodes is, kan een ontwerper of BA deze direct beschrijven — met de hand, door een design-JSON-artefact te bewerken, of met een AI-assistent die het meegeleverde vocabulaire leest. Ze werken met dezelfde concepten die de implementatie gebruikt: `flex.vertical`, `grid.c12`, `input` met `$label`, `table` met kolomdefinities, een `button` waarvan `$events` een dialoog opent. Het resultaat is geen mockup die later moet worden herschreven. Het is een leesbare paginabeschrijving die al structuur, labels, layout en interactie-intentie uitdrukt.

Vervolgens neemt de programmeur dezelfde boom en verdiept die ter plaatse:

- bind een root-`$model` en voeg `$field`-paden toe;
- voeg `$check`-validatie, `$visible` / `$disabled` / `$readonly`-regels en `$change`-monitors toe;
- koppel echte eventhandlers via `$events` en de `context`-API (`overlay`, `checks`, `language`, `theme`);
- vervang placeholderopties door dynamische bronnen, koppel paginering, sluit overlays en toasts aan;
- voeg `hxc` / `rc`-ontsnappingsmogelijkheden toe waar een aangepaste React-component nodig is.

Er wordt niets weggegooid tussen de twee fases. De diff tussen "de beschrijving van de BA" en "de productiepagina" is de bedrijfslogica zelf — bindingen, validatie, handlers, data — geen herschrijving van een visueel artefact naar een ander programmeermodel. Een ontwerper kan de boom nog steeds lezen wanneer de programmeur klaar is. Een BA kan controleren of de regel die deze vroeg daadwerkelijk staat waar deze bedoeld was. Wanneer vereisten veranderen, gebeurt de wijziging op één leesbare plek, en `validatePage(tree)` meldt structurele fouten met exacte nodepaden voordat iemand een browser opent.

Deze taakverdeling gaat niet over het vervangen van ontwerpers of ontwikkelaars. Ontwerpers bezitten nog steeds visueel ontwerp, interactienuance en designsystemen; ontwikkelaars bezitten nog steeds architectuur, dataflow, prestaties en productiekwaliteit. Wat verdwijnt, is de verliesgevende vertaallaag tussen "wat de pagina betekent" en "wat de pagina is". De paginaboom is beide. Dat is het deel dat veel enterprise-teams hebben gemist: een gedeelde, uitvoerbare beschrijving van het scherm die de overdracht van bedrijfstaal naar productiecode overleeft.

## AI-georiënteerd door ontwerp

Veel bibliotheken voegen nu "AI-ondersteuning" toe als een dunne wrapper: een prompt, een documentatiepagina, misschien een MCP-server. HX behandelt AI-agenten als een eersteklas consumer van dezelfde architectuur, omdat de vier ideeën hierboven al iets produceren waar agenten ongewoon goed mee kunnen werken: **een eindig vocabulaire en een databoom die kan worden gevalideerd voordat deze rendert.**

De AI-gerichte laag wordt meegeleverd in `@hxbl/page` als één JSON-asset, geëxporteerd op `@hxbl/page/ai/vocabulary.json`. Het is geen documentatieproza dat achteraf is gegenereerd; het is het contract waartegen de tests controleren. Het bevat:

- **`nodes`** — elke paginanode en de exacte factories, velden, typen, standaardwaarden, validatieregels en inhoudsregels.
- **`guide`** — hoe de boom te lezen: nodevorm, DOM-groepen, `$model`-doorgifte, overlaysjablonen en referenties.
- **`patterns`** — taakgerichte recepten ("als je X nodig hebt, combineer nodes dan zo"), inclusief de end-to-end workflow van een gebruikersverzoek tot een geverifieerde pagina: kalibreer het publiek, stel verduidelijkingsvragen met standaardwaarden, schrijf eerst een gestructureerde design-JSON, leid het ERO-model en de paginaboom af, dek laad-/leeg-/foutstatussen en toegankelijkheid af, en verifieer het gerenderde resultaat daarna visueel in een browser.
- **`reference`** — exact naslagmateriaal: tokens, ruimtemetingen, rasterregels, veldsemantiek, datamodelregels, i18n, theming, runtimegedrag en native host-API's.
- **`page_examples`** — volledige voorbeelden die een gestructureerde design-JSON koppelen aan de gevalideerde pagina-DSL voor lijst-, detail-/bewerk-, aanmaakformulier- en dashboardpagina's.
- **`skill_materialization`** — richtlijnen om patronen en referentie-items om te zetten in skills voor het hostproject.

Daarnaast levert het pakket een `AGENTS.md`-checklist die een agent vertelt eerst het vocabulaire te lezen, de valkuilen opsomt die het makkelijkst fout gaan (`gridColumnSpan` alleen op directe grid-kinderen, monitorobjecten voor modelgestuurde `$visible`/`$disabled`, datum/tijd-`valueFormat`-regels, `hxc` vs `rc`, enzovoort), en documenteert hoe een pagina te verifiëren.

Waarom werkt dit beter dan een agent een grote componentbibliotheek geven en hopen?

1. **De grammatica is gesloten en expliciet.** Een agent hoeft niet te raden of een prop `paddingY` of `paddingT` is, of een waarde een token of een pixelgetal is, of welke `data-hx-*`-attributen door de bibliotheek worden beheerd. Het vocabulaire somt de geaccepteerde velden en geldige waarden voor elke node op.
2. **Pagina's zijn serialiseerbaar.** Omdat een pagina een boom van gewone objecten is, kan een agent een gestructureerde design-JSON produceren, deze omzetten in een paginaboom, valideren en zijn keuzes uitleggen. De vorm op het scherm blijft de vorm in de data.
3. **Fouten zijn gestructureerd, geen exceptions.** `validatePage(tree)` retourneert een collector waarvan `.result()` `{valid, errors}` oplevert; `renderPage` / `renderRoot` renderen een genummerde `Path=..., Message=...`-lijst wanneer een boom ongeldig is, in plaats van de agent met een leeg scherm of een stacktrace achter te laten. Validatie staat standaard aan buiten productie en kan expliciet worden geschakeld.
4. **De runtime wijst agenten terug naar de bron van waarheid.** Elke validatie of render logt een alleen-in-development-richtlijn die naar het vocabulaire en de agentgids verwijst (configureerbaar via `configHxPageAiGuidance`), zodat een agent het contract kan ontdekken vanuit een faalende pagina in plaats van op internet te zoeken.
5. **Het vocabulaire is getest, niet aspiratief.** `test/ai-spec.test.ts` verzekert dat de veldtabellen, gedeelde velden en DOM-groepen in sync blijven met de runtime-nodes, en dat elk patroon goed gevormd is. De acceptatiestandaard is expliciet: een agent moet elke node correct kunnen gebruiken, native mogelijkheden kunnen ontdekken, pagina's kunnen uitleggen zonder vallen en opstaan, en de leveringsworkflow volgen op basis van `vocabulary.json` alleen.

Binding werkt in dezelfde richting. `$model` en `$field` zijn strings met paden in een gewoon object (`order.customer`, `items.[0].quantity`), zodat een agent hetzelfde model kan lezen en schrijven met gewone JSON-bewerkingen, en elke component die aan een pad is gebonden, werkt zichzelf bij. Het gedeelde vocabulaire over `@hxbl/components`, `@hxbl/data` en `@hxbl/page` betekent dat een agent de regels één keer leert en ze toepast op invoervelden, tabellen, pickers, layoutcontainers en overlays.

Dit betekent niet dat HX-pagina's "AI-gegenereerd" zijn of dat een agent de ontwikkelaar vervangt. Het betekent dat de bibliotheek een machinaal leesbaar contract, deterministische validatie en een kleine set composeerbare primitieven blootstelt in plaats van gedrag te verstoppen achter impliciete componentconventies. Dat is ook nuttig voor mensen die een onbekende codebase lezen — hetzelfde vocabulaire dat een agent in staat stelt een pagina correct te bouwen, maakt de paginaboom leesbaar voor een nieuwe teamgenoot.

## Stylen zonder strijd

React-state is niet de enige plek waar componentbibliotheken wrijving veroorzaken. Styling is de andere.

HX gebruikt geen CSS-in-JS. Componenten renderen gewone DOM en stellen hun stylingoppervlak bloot via `data-hx-*`-attributen:

```html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
```

Status zoals hover, focus, active, disabled en checked is ook een attribuut, dus CSS reageert native op status — dezelfde regel dekt muisfocus en toetsenbordfocus.

Nog twee beslissingen maken overschrijvingen saai:

- **Slot-custom-properties.** Elke visuele waarde is een `--hx-*`-custom-property. Restylen betekent meestal een token of een slot opnieuw definiëren (`--hx-button-font-family`, `--hx-bg-color-this-default`) in plaats van te vechten tegen een specificiteitsketen.
- **Eén cascadelayer.** Elk HX-stylesheet leeft in `@layer hx`. Niet-gelaagde applicatie-CSS wint altijd, ongeacht specificiteit — geen `!important`, geen `:where()`-trucs, geen wapenwedloop op codegeneratietijd.

De bibliotheek reset ook alleen wat ze bezit: `box-sizing` en `position: relative` zijn beperkt tot `[data-hx-root]` / `[data-hx-portal-root]`, en de reset voor `html` / `body` is opt-in. HX in een bestaande app droppen kan het boxmodel van de hostpagina niet stilzwijgend wijzigen.

Deze keuzes maken deel uit van de API. Als je de voorkeur geeft aan `sx`-props en runtime-stijlobjecten, zal HX eigenzinnig en low-level aanvoelen. Als je de voorkeur geeft aan voorspelbare CSS die je in devtools kunt lezen, zal het als een verademing voelen.

## Wat zit er in de doos

De stack levert momenteel drie pakketten:

- **`@hxbl/data`** — het reactieve model met op paden gerichte change-events en geen runtime-afhankelijkheden.
- **`@hxbl/components`** — React-componenten: invoervelden en opgemaakte invoer, checkboxes en radio's, selects, een datum-tijdkiezer met meerdere kalenders, knoppen en actiebalken, layoutprimitieven, panelen, tabbladen, tabellen en paginering, overlays (dialoog, drawer, alert, toast, popup), upload, tooltips, hooks en hulpmiddelen. Ongeveer 35 componenten, allemaal met hetzelfde propvocabulaire, dezelfde `data-hx-*`-attributen en dezelfde cascadelayer.
- **`@hxbl/page`** — de pagina-DSL, runtimevalidatie, overlays en layoutconstructors, plus het AI-vocabulaire.

Een paar functies verdienen een speciale vermelding:

- **Datum-tijdkiezer met meerdere kalenders.** Naast de Gregoriaanse kalender ondersteunt de kiezer kalenderproviders zoals Japanse tijdperken, boeddhistisch, Chinees, Hebreeuws, Ethiopisch, islamitisch en Perzisch, met koppen, maandnamen en tijdperkafhandeling per kalender. Elke provider wordt expliciet ingeschakeld, en toetsenbord- en pointernavigatie delen één markeringsstatus zodat de muis nooit een interactiepad heeft dat het toetsenbord mist.
- **Tabellen die aan het model binden.** Rijarrays, kolomdefinities en cellen binden via hetzelfde `$field`-mechanisme als invoervelden. Een veld in een formulier bewerken en in een ander paneel of een tabel tonen vraagt geen synchronisatiecode.
- **Getypeerde design-tokens.** Props gebruiken token-unions (`paddingX="md"`, `color="primary"`, `borderRadius="md"`) die 1:1 op CSS-custom-properties afbeelden. Ad-hoc-pixelwaarden gaan via `style`, niet via de token-API.
- **Provider-gescopede eventkanalen.** Popups, selects, pickers, upload en actions communiceren intern via gescopede event-emitters in plaats van state naar een rootprovider te tillen.

## De afwegingen

HX is geen drop-in vervanging voor een gecontroleerde componentbibliotheek en probeert dat ook niet te zijn. Het adopteren betekent de meningen overnemen:

- **Het model is eigenzinnig.** HX levert zijn eigen datalaag en bindingsstijl. Als je applicatie al een statecontainer heeft waar je dol op bent, sluit HX daar niet op aan zoals een formulierbibliotheek zou doen.
- **Het model leeft buiten de rendercyclus van React.** Het model muteren rendert de boom niet vanzelf opnieuw; componenten abonneren zich expliciet op paden. Dit maakt updates gericht en logica testbaar, maar het is een ander mentaal model dan `useState`.
- **CSS maakt deel uit van de API.** Restylen betekent CSS schrijven tegen gedocumenteerde attributen en custom properties. Er is geen JavaScript-stylingprop om op terug te vallen.
- **Het ecosysteem is jong.** HX is versie 0.1.x. Het componentoppervlak is substantieel, maar de community en externe integraties zijn nog in ontwikkeling.
- **Het is een volledige stack, geen widgetpakket.** De vier ideeën zijn samen nuttiger dan afzonderlijk. Als je alleen een knop nodig hebt, is een groter ecosysteem misschien de betere keuze.

De licentie is ook het lezen waard voordat je adopteert: niet-commercieel gebruik is gelicentieerd onder MIT-voorwaarden, terwijl commercieel gebruik gratis registratie en certificering per project vereist. Commerciële registratie is gratis; zie de `LICENSE` in de repository voor de exacte voorwaarden.

## Voor wie is het?

HX is gebouwd voor teams die dataintensieve interne applicaties in React schrijven: ordermanagement, back-officeformulieren, configureerbare tabellen, meerstaps-workflows en pagina's die een model, validatie, acties en overlays combineren. Het is ook een experiment in hoe een componentbibliotheek eruitziet wanneer de datalaag, het bindingscontract en de paginabeschrijving samen worden ontworpen in plaats van in drie afzonderlijke bibliotheken te worden vastgeschroefd.

Het is ook voor teams waar ontwerpers, businessanalisten en ontwikkelaars aan dezelfde enterprise-pagina moeten werken: de paginaboom is voor alle drie leesbaar, en de ontwikkelaar kan verdiepen wat de BA of ontwerper beschreef in plaats van vanaf een screenshot opnieuw te beginnen.

Als je ooit een record in React-state hebt gekopieerd zodat een formulier het kon bewerken, een `useEffect` hebt geschreven om een knop uit te schakelen op basis van een veld, of tegen `!important` hebt gevochten om een externe component te restylen, is HX het bekijken waard.

## Links

- **Landingspagina:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **Documentatie:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (componenten):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (pagina-DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [`@hxbl/data`](https://www.npmjs.com/package/@hxbl/data) · [`@hxbl/components`](https://www.npmjs.com/package/@hxbl/components) · [`@hxbl/page`](https://www.npmjs.com/package/@hxbl/page)

```bash
npm install @hxbl/components
```
