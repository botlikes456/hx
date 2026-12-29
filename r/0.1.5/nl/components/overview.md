# @hxbl/components

HX is een lichtgewicht, design-system-gedreven React-componentbibliotheek voor enterprise-applicaties, samen met de reactieve datalaag waarop deze is gebouwd. Dit gebied documenteert `@hxbl/components`; de datalaag leeft onder [`@hxbl/data`](/data/overview).

## Pakketten

| Pakket | Beschrijving |
|---|---|
| [`@hxbl/data`](/data/overview) | Proxy-gebaseerd reactief datamodel met op paden gerichte change-events en geen runtime-afhankelijkheden |
| [`@hxbl/components`](/components/overview) | React-componentbibliotheek: formulierbesturingselementen, layout, overlays, tabel, tabbladen, upload en een datum-tijdkiezer met meerdere kalenders |
| [`@hxbl/page`](/page/overview) | Leesbare, boomvormige pagina-DSL voor het bouwen van HX-pagina's uit gewone data |

## Snelstart

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Ingebouwde labels (dialoogknoppen, uploadberichten, placeholders) zijn i18n-sleutels. De bibliotheek installeert geen standaardtaalpakket: installeer er een vóór het renderen, bijv. `StdHxLanguages.install('en', HxI18NDefaults)`. Zie [I18n](/components/i18n).

## Componentindex

| Component | Pagina | Beschrijving |
|-----------|------|-------------|
| **Formulier** | | |
| Button | [→](/components/button) | Actietrigger met kleur-/variantsysteem |
| Input | [→](/components/input) | Tekst-/wachtwoordinvoer met prefix/suffix |
| FormatInput | [→](/components/format-input) | Opgemaakte getal-/datum-/tijdinvoer |
| Textarea | [→](/components/textarea) | Meerregelige tekst met automatisch groeien |
| Checkbox | [→](/components/checkbox) | Enkele checkbox met waardepaar |
| Radio | [→](/components/radio) | Enkele radio met ondersteuning voor deselecteren |
| MCheckbox | [→](/components/mcheckbox) | Groep met meerdere checkboxes |
| MRadio | [→](/components/mradio) | Radioknopgroep |
| Select | [→](/components/select) | Dropdown met filter/sort/wis |
| MSelect | [→](/components/mselect) | Meervoudige selectdropdown met verwijderbare badges |
| DateTimePicker | [→](/components/date-time-picker) | Datum-/tijdkiezer met kalenderpopup en ondersteuning voor meerdere kalenders |
| Upload | [→](/components/upload) | Bestandsupload met voortgangsregistratie |
| Table | [→](/components/table) | Gegevensraster met sorteren, filteren, selectie |
| WithLabel | [→](/components/with-label) | Labelrij-HOC voor elke component |
| **Indeling** | | |
| Box | [→](/components/box) | Container met rand/padding |
| Flex | [→](/components/flex) | Flexbox met richting/uitlijning/ruimte |
| Grid | [→](/components/grid) | CSS Grid met 12/15/16 kolommen |
| Separator | [→](/components/separator) | Horizontale/verticale scheiding |
| PenetrableBasic | [→](/components/penetrable-basic) | Semantische HTML-wrappers (HxDiv, HxH1, ...) |
| **Weergave** | | |
| Badge | [→](/components/badge) | Statuspill/tag |
| Label | [→](/components/label) | Gestylede tekst met hover-/actieve status |
| Options Label | [→](/components/options-label) | Gebonden waarden omzetten naar optielabels |
| Callout | [→](/components/callout) | Inline waarschuwingsbericht |
| Icons | [→](/components/icons) | 62 SVG-pictogramcomponenten |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Portaalgebaseerd modal/drawer/toast-systeem |
| Alert | [→](/components/alert) | Modaal waarschuwingsdialoogvenster |
| Toast | [→](/components/toast) | Niet-blokkerende melding |
| Popup | [→](/components/popup) | Aangrenzende popup-overlay |
| Actions | [→](/components/actions) | Dropdown-actiemenu |
| **Structuur** | | |
| Tabs | [→](/components/tabs) | Tabbladinhoud met kopnavigatie |
| Panel | [→](/components/panel) | Samenvouwbaar paneel met kop |
| Pagination | [→](/components/pagination) | Paginanavigatie met groottekeuze |
| ButtonBar | [→](/components/button-bar) | Horizontale groepering van knoppen |
| **Validatie** | | |
| WithCheck | [→](/components/with-check) | Validatie-HOC + vooraf gebouwde varianten |
| **Gedeeld** | | |
| Common | [→](/components/common) | Globale configuratie, stylingconventie, eventdoorsturing |
| Design | [→](/components/design) | Code-ontwerpfilosofie van componenten en de voordelen ervan |
| Styling | [→](/components/styling) | Tokens, slots en op data-attributen gebaseerde CSS |
| Theming | [→](/components/theming) | Thema's wisselen en aangepaste paletten |
| I18n | [→](/components/i18n) | Internationalisatiesysteem en ingebouwde sleutels |
| Data Attributes | [→](/components/data-attributes) | Alle `data-hx-*`-attributen per component |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, gedeelde interne hooks |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, datumlokalisatie, ... |
| Tooltip | [→](/components/tooltip) | De gedeelde prop `tooltip` en tooltipcontext |

## Architectuur

- **Reactieve binding** — `$model` + `$field`-patroon via `ERO.getValue()`/`ERO.setValue()`. `$model` wordt automatisch doorgegeven aan kinderen.
- **Design-tokens** — Styling via `data-*`-attributen (`data-hx-button`, `data-hx-color`). Geen CSS-in-JS.
- **Globale configuratie** — Elke componentgroep biedt `configHx*()` voor standaarden, gelezen tijdens het renderen.
- **Eventgebaseerd** — Popups, overlays, tabbladen en uploads gebruiken interne `EventEmitter` voor communicatie tussen componenten.

## Licentie

Niet-commercieel gebruik is gelicentieerd onder MIT-voorwaarden. Commercieel gebruik vereist gratis registratie en certificering. Elk commercieel project moet afzonderlijk worden geregistreerd. Zie [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Om te registreren, kies een van beide:

- **WeChat (sneller)**: zoek naar het account `bradwoo8621` en zet "request for HXBL" in het vriendschapsverzoek.
- **GitHub-issue**: open een issue op [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Issues worden van tijd tot tijd gecontroleerd, dus de WeChat-route is meestal sneller.

Contact voor commerciële licenties: [bradwoo8621](https://github.com/bradwoo8621).
