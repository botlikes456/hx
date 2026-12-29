# Componentontwerp

Deze pagina gaat over hoe `@hxbl/components` **als code is ontworpen** — de terugkerende patronen achter elke component — en welke voordelen die patronen opleveren. Het gaat niet over visueel ontwerp (zie [Algemene concepten](/components/common) voor stylingtokens en de [Data-attributen](/components/data-attributes)-referentie). Zodra je de negen ideeën hieronder ziet, voelen de ~35 componenten als één systeem in plaats van een stapel widgets.

---

## 1. Composable proptypen — één API, overal

Componenten herdefiniëren hetzelfde concept nooit twee keer. Een kleine set gedeelde interfaces wordt samengesteld in `src/types/`:

- `HxStdProps` = `$visible` + change-props; `HxEditProps` voegt `$disabled` toe; `HxEditSingleFieldProps` voegt `$model`/`$field` toe.
- Componenten die alleen *misschien* een model dragen, gebruiken `HxComponentMightHaveDataProps` (optionele `$model`) of `HxComponentMightHaveDataSingleFieldProps` (optionele `$model` + `$field`) in plaats van de props inline te declareren; layoutcontainers (box/flex/grid/panel/tabs), label, button, separator, actions en de doorgegeven tooltip-/toastprops stellen deze allemaal samen.
- `HxCommonProps<ExDAT, T>` bundelt de breedte-/hoogte-, padding-/marge-, rand-, flexcel- en gridcelprops **plus** een getypeerde doorgeef-indexsignatuur voor `data-hx-*`. Elke component declareert welke `data-hx-*`-attributen deze bezit in een `Excluded…DataAttrNames`-union en geeft die door als `ExDAT`, zodat de attributen die deze zelf schrijft geen deel uitmaken van de openbare props.
- Maatvoering gebruikt strikte token-unions (`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …) die 1:1 op design-tokens afbeelden. Ruwe CSS-lengtes gaan via `style`, niet via deze props.

**Voordeel — één keer leren, overal gebruiken.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled` betekenen op elke component hetzelfde. Teams lezen proptabellen niet steeds opnieuw en gaan API's voorspellen. Overschrijvingen en toevoegingen belanden in de getypeerde `data-hx-*`-indexsignatuur, zodat componenten open blijven voor uitbreiding zonder hun eigen propoppervlak te verbreden.

## 2. Styling via data-attributen — geen CSS-in-JS

Componenten renderen gewone DOM en schrijven `data-hx-*`-attributen als hun styling-/statusoppervlak:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- De **typemarkering** van de component (`data-hx-button`, `data-hx-label`, …) staat altijd op het rootelement — een stabiele selector waarop de CSS elke regel baseert.
- Status (hover, active, focus, disabled, checked, …) is ook een attribuut, zodat **CSS native op status reageert** — geen JavaScript-klassengewissel of inline-stylediffing.
- De koppeling van props naar attributen is gecentraliseerd in een `HxDataPropToAttrValueComputer` per component (zie [Hulpmiddelen](/components/utilities)); `DOMUtils.exposePropsToDOM()` draait de computer, **trimt de verbruikte props eraf** (`trimOffKeys`) zodat ze nooit op de DOM lekken, en spreidt daarna de rest. Attribuutwaarden mogen functies zijn van `($model, context)`, en worden genormaliseerd (`true` → `''`, `false`/`null` → attribuut afwezig).

**Voordeel — stylen zonder JS.** Er is geen CSS-in-JS-runtime in de bundel, geen stijltagdiffering bij elke statuswijziging en geen specificiteitsgokwerk in applicatiecode: consumers richten zich direct op `[data-hx-button][data-hx-color="danger"]`. Omdat status in het attribuut leeft, dekt dezelfde CSS-regel zowel muis- als toetsenbordfocus.

## 3. Slotvariabelen + cascadelayer — overschrijven zonder strijd

Elk element in de hx-bomen leidt zijn styling af van **slot-custom-properties** (`--hx-*-this` / `--hx-*-this-default`):

- Gedeelde regels in `src/styles/common/` verbruiken de slots; modules per component in `src/styles/components/<name>/` leveren de slotstandaarden.
- Om één aspect van een component te overschrijven stel je **één slot** in (`--hx-button-font-family`, `--hx-bg-color-this-default`, …) in plaats van internals te restylen.

Alle hx-stylesheets worden geïmporteerd in de cascadelayer `hx` (`@layer hx`). Niet-gelaagde applicatie-CSS **wint daardoor altijd van hx-regels, ongeacht specificiteit** — geen `!important`, geen `:where()`-gymnastiek (zie [Algemene concepten](/components/common#cascade-layer)).

**Voordeel — consumers winnen standaard.** Een regel niet-gelaagde CSS zonder meer verandert de look van een hele component. Het voorkomt ook dat de bibliotheek vecht met de host: jouw markup, jouw thema, jouw laatste woord.

## 4. Design-tokens als enige schaal

Alle afstand, maatvoering, kleur en typografie komen uit tokenmodules per categorie in `src/styles/variables/` (zie [Algemene concepten](/components/common#styling-convention)). Omdat proptypen direct op tokens afbeelden, zijn `paddingX="md"` en `--hx-padding-x-…` dezelfde taal.

**Voordeel — een consistent ritme en een schakelaar naar een thema.** Opnieuw skinnen is een tokenswap, geen veldtocht component voor component, en componenten kunnen nooit afdwalen naar ad-hoc-pixelwaarden.

## 5. Reactieve binding — `$model` / `$field`

Formuliergeschikte componenten binden lezen/schrijven via het reactieve `ERO`-systeem, en `$model` **wordt automatisch doorgegeven aan kinderen** (`DOMUtils.interposeToChildren()`), zodat je het één keer op de bovenste container instelt. `$visible` / `$disabled` / `$readonly` accepteren een boolean, een functie die wordt geëvalueerd bij mount / opnieuw renderen van de parent, of een `{on, handle}`-monitor die opnieuw draait wanneer het bewaakte pad verandert; doorgegeven eventhandlers ontvangen `(event, model, context)`.

Als een `$field` van een container resolveert naar `null`/`undefined`, schrijft `resolveChildModel` tijdens het renderen `{}` in die slot, zodat kinderen een schrijfbare model krijgen. De schrijving is stil (`mute-all`) omdat deze tijdens het renderen plaatsvindt.

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

De eerste render maakt van `form.profile` een `{}`; typen schrijft naar `form.profile.name`. Er wordt geen change-event geëmitteerd voor het materialiseren. De slot wissen (`ERO.setValue(form, 'profile', null)`) materialiseert deze opnieuw op de volgende render.

Alleen objecten worden gematerialiseerd — een numerieke sleutel is een string tijdens runtime, dus `[]` kan niet worden afgeleid. `resolveChildModel` is daarom alleen voor objecten: huidige hx-componenten geven alleen object-`$model`s door, terwijl bladcomponenten zoals `HxMCheckbox` array**waarden** direct binden. Containers en externe componenten mogen het niet gebruiken voor een array-slot; het zou `{}` maken. `HxObject` verwerpt arrays ook als `$model` op typeniveau.

**Voordeel — geen prop drilling, geen afgeleide-statusbedrading.** Een groot formulier declareert zijn `$model` één keer; subvelden doen hun eigen `$field`. Zichtbaarheid/uitschakeling die van data afhangt, wordt uitgedrukt als `{on, handle}`-monitor, niet als ad-hoc `useEffect`-statussynchronisatie.

## 6. Globale configuratie gelezen tijdens renderen

Elke componentgroep biedt een `configHx*()`-functie. Standaarden leven op moduleniveau en worden **tijdens het renderen gelezen** (niet vastgelegd in closures), dus configuratie geldt globaal en onmiddellijk; een expliciete prop wint altijd.

**Voordeel — bibliotheekbrede standaarden, app-brede overschrijvingen, nul migratiepijn.** Je kunt dezelfde componentstandaarden naar elke consumer sturen, en een consumer kan nog steeds één instantie afstemmen zonder de config te raken.

## 7. Provider-gebonden eventbus

Popups, select, datetime-picker, actions en upload communiceren door hun interne boom via `EventEmitter`-instanties gebonden aan een provider (de `EvtHx*`-kanaalnamen), in plaats van status naar een gedeelde root te tillen of prop-callbacks door elke laag te dwingen.

**Voordeel — ontkoppelde internals, selectief opnieuw renderen.** Een open popup kan focus-/hover-/selectie-events naar zijn kind duwen zonder de hele paginaboom opnieuw te renderen; de parent blijft rustig omdat er niets globaal is veranderd.

## 8. Veilig in te bedden resets

De bibliotheek reset alleen wat ze bezit: `box-sizing` en `position: relative` gelden alleen binnen de subtrees `[data-hx-root]` / `[data-hx-portal-root]`, en de reset voor `html`/`body` is opt-in via `data-hx-reset-styles` (zie [Algemene concepten](/components/common#global-reset)).

**Voordeel — drop-in zonder de hostpagina te breken.** Hx-componenten in een bestaande app inbedden kan het boxmodel van de host niet overschrijven, en de cascadelayer voorkomt dat hx-styles de eigen styles van de app overtreffen.

## 9. Toetsenbord en aanwijzer delen één status

Focusbare popups sturen het raster aan met één markering: echte focus leeft op de container, cellen zijn visuele markeringen, en muishover voedt dezelfde markering (hover-follow). Zie [DateTimePicker](/components/date-time-picker#keyboard-navigation).

**Voordeel — toegankelijkheidspariteit bijna gratis.** Het toetsenbordpad en het muispad kunnen niet uiteenlopen, omdat het dezelfde status is.

---

## Afwegingen

- **CSS maakt deel uit van de API.** Theming en overschrijven vereisen het schrijven van CSS tegen attribuutselectors; er is geen JS-vriendelijke `sx`-prop om op terug te vallen.
- **Attributen in de DOM.** Het `data-hx-*`-oppervlak is zichtbaar in devtools en voegt een paar bytes per element toe — de prijs van styling in pure CSS houden.
- **Discipline om selectors binnen hun bereik te houden.** Het werkt alleen omdat componenten afspreken hun typemarkering op de root te schrijven en hun eigen attributen in de uitsluitlijst te registreren; een component die dat contract breekt, lekt stilzwijgend stylingeigenaardigheden.

Samengenomen zijn dit de eigenschappen die zich over de levensduur van een bibliotheek opstapelen: **consistentie door constructie, theming via tokens, overschrijven via gewone CSS, binding via één model en internals die alleen opnieuw renderen wat is veranderd.**
