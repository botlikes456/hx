# Aanbevolen toepassingen

## Goede fit

HX is gericht op applicaties waar formulieren en data het product zijn:

- **Interne enterprise-tools en beheerconsoles** — CRUD-schermen, goedkeuringsflows, back-officeconfiguratie.
- **Formulierintensieve applicaties** — lange formulieren, dynamische veldsets en meerstaps-wizards waarbij veel besturingselementen één model lezen en schrijven.
- **Datadichte werkplekken** — tabellen, filters, detailpanelen en editors over dezelfde objecten; binding voorkomt het kopiëren van rijen tussen componenten.
- **Coördinatie tussen componenten** — een picker in het ene paneel die een samenvatting in een ander bijwerkt, of een tabel die vernieuwt vanuit een formuliermodel, zonder state naar een gemeenschappelijke parent te tillen.
- **Afhankelijkheidsgevoelige bundels** — applicaties die zich geen CSS-in-JS-runtime of formulierbibliotheek bovenop React kunnen veroorloven.

## Minder goede fit

- **Kleine statische pagina's** waar een paar gecontroleerde invoervelden eenvoudiger zijn dan een datalaag adopteren.
- **Architecturen die React-state als enige bron van waarheid hebben** (bijvoorbeeld een onveranderlijke Redux-store met time-travel-eisen). HX kan zulke data nog steeds renderen, maar een reactief model als tweede bron van waarheid aanhouden ondermijnt het doel.
