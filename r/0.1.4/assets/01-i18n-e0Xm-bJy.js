import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Internationalisatie (i18n)

Hx-componenten hebben een ingebouwd i18n-systeem op basis van een singleton \`HxLanguageContext\` en de \`~\`-voorvoegselconventie. Het ondersteunt dynamisch wisselen van taal, geneste vertaalsleutels en automatische terugval.

---

## Installatie

### Taalpakketten installeren

Gebruik \`StdHxLanguages\` om vertaalgegevens te installeren vóór het renderen. Het register start leeg: de bibliotheek installeert **geen** enkel taalpakket automatisch, dus ingebouwde labels tonen hun sleutel tot je een pakket installeert. Om de meegeleverde Engelse labels te krijgen, installeer je \`HxI18NDefaults\`:

\`\`\`ts
import { StdHxLanguages, HxI18NDefaults } from '@hxbl/components';

StdHxLanguages.install('en', HxI18NDefaults);
\`\`\`

\`StdHxLanguages.create(...)\` installeert meerdere pakketten tegelijk. Deze mutators retourneren \`void\` — ze kunnen niet worden geketend:

\`\`\`ts
import { StdHxLanguages, HxLanguageProvider } from '@hxbl/components';

StdHxLanguages.create({
  en: {
    Common: {
      Save: 'Save',
      Cancel: 'Cancel',
      Delete: 'Delete',
    },
    App: {
      Title: 'My Application',
      Welcome: 'Welcome, {name}',
    },
  },
  'zh-CN': {
    Common: {
      Save: '保存',
      Cancel: '取消',
      Delete: '删除',
    },
    App: {
      Title: '我的应用',
      Welcome: '欢迎，{name}',
    },
  },
});
\`\`\`

### App omwikkelen met provider

\`\`\`tsx
import { HxLanguageProvider } from '@hxbl/components';

<HxLanguageProvider>
  <App />
</HxLanguageProvider>
\`\`\`

De provider initialiseert de taal automatisch uit \`localStorage\` (sleutel \`HX-LANGUAGE\`), met terugval op \`configHxRoot().languageCode\` (standaard \`"en"\`).

---

## Globale configuratie

\`\`\`ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({
  languageCode: 'zh-CN',  // default language, used when no saved preference
});
\`\`\`

---

## De \`~\`-voorvoegselconventie

Elke stringprop die i18n-inhoud accepteert gebruikt het voorvoegsel \`~\` om deze als vertaalsleutel te markeren:

\`\`\`tsx
<HxButton text="~Common.Save" />              // resolved to language pack's Common.Save
<HxLabel text="~App.Title" />                  // resolved to App.Title
<HxBadge text="~Status.Active" color="success" />
\`\`\`

Om een letterlijk \`~\`-teken weer te geven, escape je het met \`\\\`:

\`\`\`tsx
<HxLabel text="\\~literal text" />  // displays "~literal text", not resolved as i18n
\`\`\`

### \`I18NUtils\`

\`\`\`ts
import { I18NUtils } from '@hxbl/components';

I18NUtils.isI18NKey('~Common.Save');  // [true, 'Common.Save']
I18NUtils.isI18NKey('\\\\~text');       // [false, '~text']
I18NUtils.isI18NKey('plain');         // [false, 'plain']

I18NUtils.addI18NPrefix('Common.Save');  // '~Common.Save'
I18NUtils.delI18NPrefix('~Common.Save'); // 'Common.Save'
\`\`\`

---

## Componenten met i18n-ondersteuning

### Tekst-/labelprops (automatisch oplossen)

Deze props lossen strings met voorvoegsel \`~\` automatisch op:

| Component | Prop | Opmerkingen |
|-----------|------|-------|
| Button | \`text\` | Gerenderd via \`HxLabel\`, dus alleen een \`~\`-voorvoegsel activeert oplossing |
| Label | \`text\` | \`~\`-voorvoegsel activeert i18n-oplossing |
| Badge | \`text\` | Zelfde als Label |

### Reactieve i18n (\`valueUseI18N\`)

Wanneer \`$field\` is opgegeven en de modelwaarde vertaald moet worden:

\`\`\`tsx
// model.status contains an i18n key like "Status.Active"
<HxButton $model={form} $field="status" valueUseI18N />
<HxLabel $model={form} $field="status" valueUseI18N />
<HxBadge $model={form} $field="status" valueUseI18N />
\`\`\`

\`valueUseI18N\` heeft geen effect wanneer \`text\` direct wordt gebruikt (zonder \`$field\`).

### Select-optielabels

Optielabels in \`HxSelect\`, \`HxMCheckbox\`, \`HxMRadio\` worden intern gerenderd als \`HxLabel\`, dus labels met voorvoegsel \`~\` worden automatisch opgelost:

\`\`\`tsx
const options = [
  { value: 'active', label: '~Status.Active' },
  { value: 'inactive', label: '~Status.Inactive' },
];
\`\`\`

### Aanpasbare i18n-sleutels

Sommige componenten bieden i18n-sleutelprops voor het aanpassen van ingebouwde labels:

**Select**:

| Prop | Standaardsleutel | Standaard Engels |
|------|-------------|-----------------|
| \`placeholderKey\` | \`HxCommon.SelectPlaceholder\` | "Please select..." |
| \`filterPlaceholderKey\` | \`HxCommon.SelectFilterPlaceholder\` | "Filter..." |
| \`optionsOnLoadKey\` | \`HxCommon.SelectOptionsOnLoad\` | "Options on loading..." |
| \`noOptionsKey\` | \`HxCommon.SelectNoOptions\` | "No options" |

\`HxMSelect\` biedt dezelfde vier sleutelprops.

**Upload**:

| Prop | Standaardsleutel | Standaard Engels |
|------|-------------|-----------------|
| \`buttonUploadKey\` | \`HxCommon.ButtonUpload\` | "Upload" |
| \`galleryUploadKey\` | \`HxCommon.GalleryUpload\` | "Upload" |
| \`dndUploadKey\` | \`HxCommon.DndUpload\` | "Click or drag file to this area to upload" |
| \`dndDescKey\` | — | — |

**Pagination**:

| Label | Standaardsleutels |
|-------|--------------|
| Per pagina | \`HxCommon.PerPage\` ("/ Page") |
| Totaal items | \`HxCommon.TotalItems1\` ("Total") + \`HxCommon.TotalItems2\` ("Items") |

**Alert-dialoogknoppen**:

| Knop | Standaardsleutel | Standaard Engels |
|--------|-------------|-----------------|
| OK | \`HxCommon.OkButton\` | "Ok" |
| Annuleren | \`HxCommon.CancelButton\` | "Cancel" |
| Verwerpen | \`HxCommon.DiscardButton\` | "Discard" |
| Sluiten | \`HxCommon.CloseButton\` | "Close" |
| Sluiten (Toast) | \`HxCommon.DismissButton\` | "Dismiss" |
| Ja | \`HxCommon.YesButton\` | "Yes" |
| Nee | \`HxCommon.NoButton\` | "No" |

**Algemene sleutels** (gedefinieerd in \`HxI18NDefaults\`):

| Sleutel | Standaard Engels |
|-----|-----------------|
| \`HxCommon.OkButton\` | "Ok" |
| \`HxCommon.SaveButton\` | "Save" |
| \`HxCommon.SubmitButton\` | "Submit" |
| \`HxCommon.ApplyButton\` | "Apply" |
| \`HxCommon.CancelButton\` | "Cancel" |
| \`HxCommon.DiscardButton\` | "Discard" |
| \`HxCommon.CloseButton\` | "Close" |
| \`HxCommon.DismissButton\` | "Dismiss" |
| \`HxCommon.YesButton\` / \`NoButton\` | "Yes" / "No" |
| \`HxCommon.ClearButton\` | "Clear" |
| \`HxCommon.SortAsc\` / \`SortDesc\` | "Asc" / "Desc" |
| \`HxCommon.InputPlaceholder\` | "Input here..." |
| \`HxCommon.SelectOptionNotFound\` | "Option not found" |

**DateTimePicker**:

| Sleutel | Standaard Engels |
|-----|-----------------|
| \`HxCommon.DtpPlaceholder\` | "Pick a..." |
| \`HxCommon.DtpTodayButton\` | "Today" |
| \`HxCommon.DtpNowButton\` | "Now" |
| \`HxCommon.DtpStartOfDayButton\` | "Start" |
| \`HxCommon.DtpNoonOfDayButton\` | "Noon" |
| \`HxCommon.DtpEndOfDayButton\` | "End" |

**Table / Pagination**:

| Sleutel | Standaard Engels |
|-----|-----------------|
| \`HxCommon.TableNoData\` | "No Data." |
| \`HxCommon.TableFuzzyPlaceholder\` | "\\"a b,c\\" means \\"a or (b and c)\\", enter to search." |
| \`HxCommon.TableNoSortColumn\` | "No sorted column" |
| \`HxCommon.TableAddToSort\` | "Pick to sort" |
| \`HxCommon.TableNoMoreSortColumn\` | "No more column" |
| \`HxCommon.TableFilterMatch\` / \`TableFilterNotMatch\` | "matches" / "not matches" |
| \`HxCommon.TableFilterBetween\` / \`TableFilterNotBetween\` | "between" / "not between" |
| \`HxCommon.TableNoFilterColumn\` | "No filtered column" |
| \`HxCommon.TableFilterMatchPlaceholder\` | "\\"a b,c\\" means \\"a or (b and c)\\"" |
| \`HxCommon.TableAddToFilter\` | "Pick to filter" |
| \`HxCommon.TableNoMoreFilterColumn\` | "No more column" |
| \`HxCommon.TableClearCriteria\` | "Clear All" |
| \`HxCommon.OfTotalPages\` | "/" |
| \`HxCommon.TotalComma\` | "," |
| \`HxCommon.PerPage\` | "/ Page" |
| \`HxCommon.TotalItems1\` / \`TotalItems2\` | "Total" / "Items" |

**Uploadfoutberichten**:

| Fout | Standaardsleutel | Standaard Engels |
|-------|-------------|-----------------|
| Te groot | \`HxCommon.UploadOverMaxSize\` | "Over max file size." |
| Te veel bestanden | \`HxCommon.UploadOverMaxCount\` | "Over max file count, ignored." |
| Niet acceptabel | \`HxCommon.UploadNotAcceptable\` | "File type not acceptable." |
| Leesfout | \`HxCommon.UploadReadFileError\` | "Failed to read file, ignored." |
| Uploaden mislukt | \`HxCommon.UploadError\` | "Upload failed." |

### Ingebouwde sleutels overschrijven

Om een ingebouwd label aan te passen, neem je de bijbehorende sleutel op in je taalpakket:

\`\`\`ts
StdHxLanguages.install('en', {
  HxCommon: {
    OkButton: 'Confirm',
    CancelButton: 'Go Back',
    SelectPlaceholder: 'Choose an option...',
    ButtonUpload: 'Add File',
  },
});
\`\`\`

Je kunt ook direct een aangepaste string aan de componentprop meegeven:

\`\`\`tsx
<HxSelect placeholder="Pick one..." />                         // plain string
<HxUpload buttonUploadKey="Add Files" />                       // plain string
<HxUpload buttonUploadKey="~MyApp.UploadLabel" />              // i18n key
\`\`\`

---

## Taal wisselen

### Programmatisch wisselen

\`\`\`ts
import { HxLanguageContext } from '@hxbl/components';

HxLanguageContext.switchTo('zh-CN');
\`\`\`

Alle componenten renderen opnieuw met de nieuwe taal. De voorkeur wordt bewaard in \`localStorage\` (sleutel \`HX-LANGUAGE\`). Het attribuut \`data-hx-language\` op rootelementen wordt automatisch bijgewerkt.

### De hook gebruiken

\`\`\`tsx
import { useHxLanguage } from '@hxbl/components';

function LanguageSwitcher() {
  const lang = useHxLanguage();

  return (
    <select
      value={lang.current()}
      onChange={(e) => lang.switchTo(e.target.value)}
    >
      <option value="en">English</option>
      <option value="zh-CN">中文</option>
    </select>
  );
}
\`\`\`

\`useHxLanguage()\` retourneert:

| Methode | Beschrijving |
|--------|-------------|
| \`switchTo(code)\` | Wissel naar de opgegeven taalcode |
| \`current()\` | Huidige taalcode ophalen |
| \`get(key)\` | Vertaalde inhoud voor een sleutel ophalen (ondersteunt geneste paden zoals \`"Common.Save"\`) |
| \`initialize()\` | Initialisatie opnieuw uitvoeren (opgeslagen voorkeur → geconfigureerde standaard) |
| \`on(listener)\` | Een taalswijzigingslistener registreren |
| \`off(listener)\` | Een taalswijzigingslistener verwijderen |

### Luisteren naar taalswijzigingen

\`\`\`ts
import { HxLanguageContext } from '@hxbl/components';

const listener = (languageCode: string, type: string) => {
  console.log(\`Language changed to \${languageCode} (\${type})\`);
  // type is 'language-code-change' or 'languages-change'
};
HxLanguageContext.on(listener);

// Remember to clean up
HxLanguageContext.off(listener);
\`\`\`

---

## Taalterugval

Wanneer een vertaalsleutel niet wordt gevonden in het huidige taalpakket, valt het systeem automatisch terug:

1. Probeer de exacte taalcode (bijv. \`"zh-CN"\`)
2. Probeer de parenttaal (bijv. \`"zh"\`)
3. Probeer de standaardtaal (uit \`configHxRoot\`)
4. Retourneer de sleutel zelf als weergavewaarde

Dit betekent dat je alleen vertalingen hoeft te leveren voor talen die je actief ondersteunt. Ontbrekende sleutels tonen hun sleutelnamen als zichtbare indicatie.

---

## Data-attributen

| Attribuut | Ingesteld op | Waarde |
|-----------|--------|-------|
| \`data-hx-language\` | \`[data-hx-root]\`, \`[data-hx-portal-root]\` | Huidige taalcode (bijv. \`"zh-CN"\`) |

Gebruik dit voor taalspecifieke CSS:

\`\`\`css
[data-hx-language="zh-CN"] [data-hx-button] {
  /* Chinese-specific button styles */
}
\`\`\`
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`internationalisatie-i18n`,children:`Internationalisatie (i18n)`}),`
`,(0,t.jsxs)(n.p,{children:[`Hx-componenten hebben een ingebouwd i18n-systeem op basis van een singleton `,(0,t.jsx)(n.code,{children:`HxLanguageContext`}),` en de `,(0,t.jsx)(n.code,{children:`~`}),`-voorvoegselconventie. Het ondersteunt dynamisch wisselen van taal, geneste vertaalsleutels en automatische terugval.`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`installatie`,children:`Installatie`}),`
`,(0,t.jsx)(n.h3,{id:`taalpakketten-installeren`,children:`Taalpakketten installeren`}),`
`,(0,t.jsxs)(n.p,{children:[`Gebruik `,(0,t.jsx)(n.code,{children:`StdHxLanguages`}),` om vertaalgegevens te installeren vóór het renderen. Het register start leeg: de bibliotheek installeert `,(0,t.jsx)(n.strong,{children:`geen`}),` enkel taalpakket automatisch, dus ingebouwde labels tonen hun sleutel tot je een pakket installeert. Om de meegeleverde Engelse labels te krijgen, installeer je `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StdHxLanguages, HxI18NDefaults } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, HxI18NDefaults);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`StdHxLanguages.create(...)`}),` installeert meerdere pakketten tegelijk. Deze mutators retourneren `,(0,t.jsx)(n.code,{children:`void`}),` — ze kunnen niet worden geketend:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StdHxLanguages, HxLanguageProvider } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`create`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  en: {`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    Common: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Save: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Cancel: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Cancel'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Delete: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Delete'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    App: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'My Application'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Welcome: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Welcome, {name}'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`  'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    Common: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Save: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'保存'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Cancel: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'取消'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Delete: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'删除'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    App: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'我的应用'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Welcome: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'欢迎，{name}'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.h3,{id:`app-omwikkelen-met-provider`,children:`App omwikkelen met provider`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageProvider } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`App`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`De provider initialiseert de taal automatisch uit `,(0,t.jsx)(n.code,{children:`localStorage`}),` (sleutel `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`), met terugval op `,(0,t.jsx)(n.code,{children:`configHxRoot().languageCode`}),` (standaard `,(0,t.jsx)(n.code,{children:`"en"`}),`).`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`globale-configuratie`,children:`Globale configuratie`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { configHxRoot } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configHxRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  languageCode: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// default language, used when no saved preference`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsxs)(n.h2,{id:`de--voorvoegselconventie`,children:[`De `,(0,t.jsx)(n.code,{children:`~`}),`-voorvoegselconventie`]}),`
`,(0,t.jsxs)(n.p,{children:[`Elke stringprop die i18n-inhoud accepteert gebruikt het voorvoegsel `,(0,t.jsx)(n.code,{children:`~`}),` om deze als vertaalsleutel te markeren:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Common.Save"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to language pack's Common.Save`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~App.Title"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to App.Title`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Status.Active"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"success"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Om een letterlijk `,(0,t.jsx)(n.code,{children:`~`}),`-teken weer te geven, escape je het met `,(0,t.jsx)(n.code,{children:`\\`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"\\~literal text"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// displays "~literal text", not resolved as i18n`})]})})})}),`
`,(0,t.jsx)(n.h3,{id:`i18nutils`,children:(0,t.jsx)(n.code,{children:`I18NUtils`})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { I18NUtils } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [true, 'Common.Save']`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`\\\\`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`~text'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);       `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [false, '~text']`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'plain'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);         `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [false, 'plain']`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`addI18NPrefix`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// '~Common.Save'`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`delI18NPrefix`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'Common.Save'`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`componenten-met-i18n-ondersteuning`,children:`Componenten met i18n-ondersteuning`}),`
`,(0,t.jsx)(n.h3,{id:`tekst-labelprops-automatisch-oplossen`,children:`Tekst-/labelprops (automatisch oplossen)`}),`
`,(0,t.jsxs)(n.p,{children:[`Deze props lossen strings met voorvoegsel `,(0,t.jsx)(n.code,{children:`~`}),` automatisch op:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Component`}),(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Opmerkingen`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Button`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[`Gerenderd via `,(0,t.jsx)(n.code,{children:`HxLabel`}),`, dus alleen een `,(0,t.jsx)(n.code,{children:`~`}),`-voorvoegsel activeert oplossing`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`~`}),`-voorvoegsel activeert i18n-oplossing`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Badge`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsx)(n.td,{children:`Zelfde als Label`})]})]})]}),`
`,(0,t.jsxs)(n.h3,{id:`reactieve-i18n-valueusei18n`,children:[`Reactieve i18n (`,(0,t.jsx)(n.code,{children:`valueUseI18N`}),`)`]}),`
`,(0,t.jsxs)(n.p,{children:[`Wanneer `,(0,t.jsx)(n.code,{children:`$field`}),` is opgegeven en de modelwaarde vertaald moet worden:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// model.status contains an i18n key like "Status.Active"`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`valueUseI18N`}),` heeft geen effect wanneer `,(0,t.jsx)(n.code,{children:`text`}),` direct wordt gebruikt (zonder `,(0,t.jsx)(n.code,{children:`$field`}),`).`]}),`
`,(0,t.jsx)(n.h3,{id:`select-optielabels`,children:`Select-optielabels`}),`
`,(0,t.jsxs)(n.p,{children:[`Optielabels in `,(0,t.jsx)(n.code,{children:`HxSelect`}),`, `,(0,t.jsx)(n.code,{children:`HxMCheckbox`}),`, `,(0,t.jsx)(n.code,{children:`HxMRadio`}),` worden intern gerenderd als `,(0,t.jsx)(n.code,{children:`HxLabel`}),`, dus labels met voorvoegsel `,(0,t.jsx)(n.code,{children:`~`}),` worden automatisch opgelost:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` options`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,t.jsx)(n.h3,{id:`aanpasbare-i18n-sleutels`,children:`Aanpasbare i18n-sleutels`}),`
`,(0,t.jsx)(n.p,{children:`Sommige componenten bieden i18n-sleutelprops voor het aanpassen van ingebouwde labels:`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Select`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Standaardsleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`placeholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Please select..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`filterPlaceholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectFilterPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Filter..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`optionsOnLoadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionsOnLoad`})}),(0,t.jsx)(n.td,{children:`"Options on loading..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`noOptionsKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectNoOptions`})}),(0,t.jsx)(n.td,{children:`"No options"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`HxMSelect`}),` biedt dezelfde vier sleutelprops.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Upload`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Standaardsleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`buttonUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ButtonUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`galleryUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.GalleryUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DndUpload`})}),(0,t.jsx)(n.td,{children:`"Click or drag file to this area to upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndDescKey`})}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`—`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Label`}),(0,t.jsx)(n.th,{children:`Standaardsleutels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Per pagina`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.PerPage`}),` ("/ Page")`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Totaal items`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` ("Total") + `,(0,t.jsx)(n.code,{children:`HxCommon.TotalItems2`}),` ("Items")`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Alert-dialoogknoppen`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Knop`}),(0,t.jsx)(n.th,{children:`Standaardsleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`OK`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Annuleren`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Verwerpen`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Sluiten`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Sluiten (Toast)`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Ja`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.YesButton`})}),(0,t.jsx)(n.td,{children:`"Yes"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Nee`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.NoButton`})}),(0,t.jsx)(n.td,{children:`"No"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Algemene sleutels`}),` (gedefinieerd in `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`):`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Sleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SaveButton`})}),(0,t.jsx)(n.td,{children:`"Save"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SubmitButton`})}),(0,t.jsx)(n.td,{children:`"Submit"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ApplyButton`})}),(0,t.jsx)(n.td,{children:`"Apply"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.YesButton`}),` / `,(0,t.jsx)(n.code,{children:`NoButton`})]}),(0,t.jsx)(n.td,{children:`"Yes" / "No"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ClearButton`})}),(0,t.jsx)(n.td,{children:`"Clear"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.SortAsc`}),` / `,(0,t.jsx)(n.code,{children:`SortDesc`})]}),(0,t.jsx)(n.td,{children:`"Asc" / "Desc"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.InputPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Input here..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionNotFound`})}),(0,t.jsx)(n.td,{children:`"Option not found"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`DateTimePicker`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Sleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Pick a..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpTodayButton`})}),(0,t.jsx)(n.td,{children:`"Today"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNowButton`})}),(0,t.jsx)(n.td,{children:`"Now"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpStartOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Start"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNoonOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Noon"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpEndOfDayButton`})}),(0,t.jsx)(n.td,{children:`"End"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Table / Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Sleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoData`})}),(0,t.jsx)(n.td,{children:`"No Data."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFuzzyPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)", enter to search."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoSortColumn`})}),(0,t.jsx)(n.td,{children:`"No sorted column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToSort`})}),(0,t.jsx)(n.td,{children:`"Pick to sort"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreSortColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatch`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotMatch`})]}),(0,t.jsx)(n.td,{children:`"matches" / "not matches"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterBetween`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotBetween`})]}),(0,t.jsx)(n.td,{children:`"between" / "not between"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No filtered column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatchPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)""`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToFilter`})}),(0,t.jsx)(n.td,{children:`"Pick to filter"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableClearCriteria`})}),(0,t.jsx)(n.td,{children:`"Clear All"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OfTotalPages`})}),(0,t.jsx)(n.td,{children:`"/"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TotalComma`})}),(0,t.jsx)(n.td,{children:`","`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.PerPage`})}),(0,t.jsx)(n.td,{children:`"/ Page"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` / `,(0,t.jsx)(n.code,{children:`TotalItems2`})]}),(0,t.jsx)(n.td,{children:`"Total" / "Items"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Uploadfoutberichten`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Fout`}),(0,t.jsx)(n.th,{children:`Standaardsleutel`}),(0,t.jsx)(n.th,{children:`Standaard Engels`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Te groot`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxSize`})}),(0,t.jsx)(n.td,{children:`"Over max file size."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Te veel bestanden`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxCount`})}),(0,t.jsx)(n.td,{children:`"Over max file count, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Niet acceptabel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadNotAcceptable`})}),(0,t.jsx)(n.td,{children:`"File type not acceptable."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Leesfout`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadReadFileError`})}),(0,t.jsx)(n.td,{children:`"Failed to read file, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Uploaden mislukt`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadError`})}),(0,t.jsx)(n.td,{children:`"Upload failed."`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`ingebouwde-sleutels-overschrijven`,children:`Ingebouwde sleutels overschrijven`}),`
`,(0,t.jsx)(n.p,{children:`Om een ingebouwd label aan te passen, neem je de bijbehorende sleutel op in je taalpakket:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  HxCommon: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    OkButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Confirm'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    CancelButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Go Back'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SelectPlaceholder: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Choose an option...'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonUpload: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Add File'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`Je kunt ook direct een aangepaste string aan de componentprop meegeven:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxSelect`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Pick one..."`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                         `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Add Files"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                       `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~MyApp.UploadLabel"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// i18n key`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`taal-wisselen`,children:`Taal wisselen`}),`
`,(0,t.jsx)(n.h3,{id:`programmatisch-wisselen`,children:`Programmatisch wisselen`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageContext } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`switchTo`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Alle componenten renderen opnieuw met de nieuwe taal. De voorkeur wordt bewaard in `,(0,t.jsx)(n.code,{children:`localStorage`}),` (sleutel `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`). Het attribuut `,(0,t.jsx)(n.code,{children:`data-hx-language`}),` op rootelementen wordt automatisch bijgewerkt.`]}),`
`,(0,t.jsx)(n.h3,{id:`de-hook-gebruiken`,children:`De hook gebruiken`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { useHxLanguage } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LanguageSwitcher`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` lang`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useHxLanguage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`select`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{lang.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`current`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`e`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` lang.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`switchTo`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(e.target.value)}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    >`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"en"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>English</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"zh-CN"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>中文</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    </`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`useHxLanguage()`}),` retourneert:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Methode`}),(0,t.jsx)(n.th,{children:`Beschrijving`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`switchTo(code)`})}),(0,t.jsx)(n.td,{children:`Wissel naar de opgegeven taalcode`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`current()`})}),(0,t.jsx)(n.td,{children:`Huidige taalcode ophalen`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`get(key)`})}),(0,t.jsxs)(n.td,{children:[`Vertaalde inhoud voor een sleutel ophalen (ondersteunt geneste paden zoals `,(0,t.jsx)(n.code,{children:`"Common.Save"`}),`)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`initialize()`})}),(0,t.jsx)(n.td,{children:`Initialisatie opnieuw uitvoeren (opgeslagen voorkeur → geconfigureerde standaard)`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`on(listener)`})}),(0,t.jsx)(n.td,{children:`Een taalswijzigingslistener registreren`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`off(listener)`})}),(0,t.jsx)(n.td,{children:`Een taalswijzigingslistener verwijderen`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`luisteren-naar-taalswijzigingen`,children:`Luisteren naar taalswijzigingen`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageContext } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` listener`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`languageCode`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`Language changed to ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`languageCode`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} (${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"})`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // type is 'language-code-change' or 'languages-change'`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(listener);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Remember to clean up`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`off`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(listener);`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`taalterugval`,children:`Taalterugval`}),`
`,(0,t.jsx)(n.p,{children:`Wanneer een vertaalsleutel niet wordt gevonden in het huidige taalpakket, valt het systeem automatisch terug:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[`Probeer de exacte taalcode (bijv. `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`Probeer de parenttaal (bijv. `,(0,t.jsx)(n.code,{children:`"zh"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`Probeer de standaardtaal (uit `,(0,t.jsx)(n.code,{children:`configHxRoot`}),`)`]}),`
`,(0,t.jsx)(n.li,{children:`Retourneer de sleutel zelf als weergavewaarde`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Dit betekent dat je alleen vertalingen hoeft te leveren voor talen die je actief ondersteunt. Ontbrekende sleutels tonen hun sleutelnamen als zichtbare indicatie.`}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`data-attributen`,children:`Data-attributen`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Attribuut`}),(0,t.jsx)(n.th,{children:`Ingesteld op`}),(0,t.jsx)(n.th,{children:`Waarde`})]})}),(0,t.jsx)(n.tbody,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`data-hx-language`})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`[data-hx-root]`}),`, `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`})]}),(0,t.jsxs)(n.td,{children:[`Huidige taalcode (bijv. `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]})]})})]}),`
`,(0,t.jsx)(n.p,{children:`Gebruik dit voor taalspecifieke CSS:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-language`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"zh-CN"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /* Chinese-specific button styles */`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};