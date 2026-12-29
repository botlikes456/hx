# Limites

La liaison réactive est délibérément minimale : elle déplace des valeurs, elle ne remplace ni l'état React ni un système de validation. Voici les contraintes à prendre en compte lors de la conception.

## Contraintes du modèle

- **La racine doit être un objet.** `reactive([])` lève une erreur ; envelopper les tableaux dans un objet (`reactive({items: []})`).
- **`.` et `*` sont des caractères réservés dans les chemins.** Une propriété dont le nom contient `.` est découpée en segments, et une propriété nommée `*` est traitée comme un joker, donc aucune des deux ne peut être adressée littéralement.
- **Muter via le proxy.** `ERO.revoke()` renvoie l'objet brut sous-jacent ; les modifications apportées à cet objet n'émettent pas d'événements. Il en va de même pour toute copie détachée.
- **Les chemins longs sont des chaînes.** Les chemins ne sont pas vérifiés contre le type du modèle à l'exécution. La lecture d'un chemin mal orthographié renvoie `undefined` ; l'écriture d'un tel chemin matérialise le chemin fourni, de sorte qu'une faute de frappe peut créer une structure involontaire au lieu d'échouer.

## Écritures silencieuses

`ERO.setValueSilent()` utilise par défaut `mute-all` : l'écriture est appliquée mais aucun événement de changement n'est émis. Passer `'loud'` ou `'mute-leaf'` lorsque certains écouteurs doivent encore s'exécuter. Les composants de champ de saisie utilisent la forme silencieuse pour la saisie avec debounce, donc la logique de liaison ne doit pas supposer que chaque frappe produit un événement.

## Intégration React

- **Ne pas refléter le modèle dans l'état React.** Conserver une copie `useState` des mêmes données recrée le problème de synchronisation que le modèle vise à éviter. Utiliser l'état React pour les préoccupations d'interface uniquement (`open`, `hovered`, brouillons locaux) et le modèle réactif pour les données métier.
- **Le modèle n'est pas un moteur de validation.** La liaison assure la propagation des valeurs, pas les règles. Utiliser [`HxWithCheck`](/components/with-check) et les API de contexte de formulaire pour la validation.
- **Les mutations ne sont pas des requêtes de rendu.** Un composant se re-rend lorsqu'un chemin auquel il s'abonne change. Écrire dans un chemin que rien n'affiche est correct et peu coûteux, mais cela ne mettra pas à jour des composants React arbitraires qui lisent le modèle pendant le rendu.
