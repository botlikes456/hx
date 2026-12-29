# Beperkingen

Reactieve binding is bewust klein: het verplaatst waarden, het vervangt geen React-state of validatiesysteem. Dit zijn de beperkingen om rekening mee te houden in je ontwerp.

## Modelbeperkingen

- **De root moet een object zijn.** `reactive([])` gooit een fout; wikkel arrays in een object (`reactive({items: []})`).
- **`.` en `*` zijn gereserveerde padtekens.** Een eigenschap waarvan de naam `.` bevat wordt in segmenten gesplitst, en een eigenschap met de naam `*` wordt als wildcard behandeld, dus geen van beide kan letterlijk worden geadresseerd.
- **Muteer via de proxy.** `ERO.revoke()` geeft het onderliggende gewone object terug; wijzigingen op dat object emitteren geen events. Hetzelfde geldt voor elke losgekoppelde kopie.
- **Lange paden zijn strings.** Paden worden tijdens runtime niet tegen het modeltype gecontroleerd. Een verkeerd getypt pad lezen geeft `undefined`; een verkeerd getypt pad schrijven materialiseert het pad dat werd meegegeven, dus een typfout kan onbedoelde structuur creëren in plaats van te falen.

## Stille schrijvingen

`ERO.setValueSilent()` staat standaard op `mute-all`: de schrijving wordt toegepast maar er worden geen change-events afgevuurd. Geef `'loud'` of `'mute-leaf'` mee wanneer sommige listeners nog moeten draaien. Invoercomponenten gebruiken de stille vorm voor gedebounced typen, dus bindingslogica mag niet aannemen dat elke toetsaanslag een event produceert.

## React-integratie

- **Spiegel het model niet in React-state.** Een `useState`-kopie van dezelfde data aanhouden hercreëert het synchronisatieprobleem dat het model juist moet vermijden. Gebruik React-state voor UI-only zaken (`open`, `hovered`, lokale concepten) en het reactieve model voor bedrijfsdata.
- **Het model is geen validatie-engine.** Binding geeft je waardepropagatie, geen regels. Gebruik [`HxWithCheck`](/components/with-check) en de formuliercontext-API's voor validatie.
- **Mutaties zijn geen renderverzoeken.** Een component rendert opnieuw wanneer een pad waarop deze is geabonneerd verandert. Naar een pad schrijven dat niets toont is correct en goedkoop, maar het werkt willekeurige React-componenten die het model tijdens het renderen lezen niet bij.
