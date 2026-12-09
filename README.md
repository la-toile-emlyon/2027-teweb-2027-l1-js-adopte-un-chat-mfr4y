# Atelier : adopte un chat

## L'objectif

Tu vas construire le site d'un refuge pour chats. La page affiche une **carte** pour chaque chat, avec :

- sa photo ;
- son nom ;
- son âge ;
- un bouton « Adopter ».

Le visiteur peut :

- adopter un chat en cliquant sur son bouton ;
- voir combien de chats ont été adoptés ;
- filtrer la liste : tous les chats, seulement les chatons, ou seulement les chats disponibles.

Le fichier HTML ne contient **aucune carte**. Tu vas toutes les créer en JavaScript, à partir d'un tableau de données. C'est le même principe que les cartes de recettes vues en cours.

## Ce que tu vas pratiquer

- Sélectionner des éléments avec `querySelector` et `querySelectorAll`
- Créer des éléments avec `createElement` et les ajouter avec `appendChild`
- Modifier le texte et les attributs d'un élément avec `textContent`, `src` et `alt`
- Ajouter et retirer des classes CSS avec `classList`
- Réagir à un clic avec `addEventListener`
- Écrire des fonctions qui reçoivent des paramètres et renvoient une valeur
- Parcourir un tableau avec `forEach` et le filtrer avec `filter`

## Comment lire cette consigne

L'atelier est découpé en **11 étapes**, regroupées en 4 parties. Chaque étape contient :

- **Pourquoi** : à quoi sert l'étape ;
- **À faire** : ce que tu dois écrire, dans l'ordre ;
- **Résultat attendu** ✅ : ce que tu dois voir pour savoir que l'étape est réussie ;
- parfois **Si ça ne marche pas** ❌ : l'erreur la plus fréquente et comment la corriger.

Fais les étapes dans l'ordre. Vérifie le résultat attendu avant de passer à la suivante : si une étape ne marche pas, les suivantes ne marcheront pas non plus.

---

## Mise en place

1. Clone le dépôt, puis ouvre le dossier dans VSCode.
2. Fais un clic droit sur `index.html`, puis choisis **Open with Live Server** : la page s'ouvre dans le navigateur.
3. Ouvre la console du navigateur avec la touche `F12`, puis l'onglet **Console**. C'est là que s'affichent tes messages et tes erreurs.
4. Écris tout ton code dans `script.js`, **sous** le tableau `cats`. Ne modifie pas `index.html` ni `style.css`.
5. Après chaque modification, enregistre le fichier (`Ctrl + S`, ou `Cmd + S` sur Mac). Live Server recharge la page tout seul.

### Les fichiers du projet

| Fichier | Ce qu'il contient | Est-ce que je le modifie ? |
| --- | --- | --- |
| `index.html` | L'en-tête avec le compteur, les boutons de filtre et la zone vide où iront les cartes | Non |
| `style.css` | Le style de la page et des cartes, déjà écrit | Non |
| `script.js` | Le tableau `cats`, qui contient les 6 chats du refuge. C'est ton fichier de travail : tu écris ton code en dessous | Oui, sous le tableau |

### Les données

Le tableau `cats` est déjà écrit en haut de `script.js`. Ne le supprime pas : ton code l'utilise. Tu ne le modifies que pour un test, à l'étape 9.

Chaque chat est un **objet** qui a quatre propriétés :

| Propriété | Ce qu'elle contient | Type | Exemple |
| --- | --- | --- | --- |
| `name` | le nom du chat | texte | `"Billy"` |
| `age` | son âge, en années | nombre | `3` |
| `picture` | l'adresse de sa photo | texte | `"https://placecats.com/300/300"` |
| `isAdopted` | `true` s'il est adopté, `false` sinon | booléen | `false` |

Pour lire une propriété, on écrit le nom de l'objet, un point, puis le nom de la propriété : `cat.name` vaut `"Billy"`.

### Les éléments de la page

| Élément | Où le trouver | Sélecteur CSS |
| --- | --- | --- |
| Le compteur « 0 chat adopté » | dans l'en-tête | `#adopted-count` |
| Le bouton de filtre « Tous » | sous l'en-tête | `#filter-all` |
| Le bouton de filtre « Chatons » | sous l'en-tête | `#filter-kittens` |
| Le bouton de filtre « Disponibles » | sous l'en-tête | `#filter-available` |
| Les trois boutons de filtre en même temps | sous l'en-tête | `.filter-button` |
| La zone des cartes, vide au départ | au centre de la page | `.cards` |

Rappel : dans un sélecteur, `#` désigne un **id** et `.` désigne une **classe**.

---

## Partie A : préparer le terrain

### Étape 1 : vérifie que tu as accès aux données

**Pourquoi** : avant de construire quoi que ce soit, assure-toi que ton script voit bien le tableau `cats`.

**À faire** :

1. Dans `script.js`, affiche dans la console le message `6 chats à adopter`.
2. Le nombre ne doit pas être écrit à la main : utilise la longueur du tableau, `cats.length`, dans un template literal (un texte entre accents graves `` ` ``, avec `${}` pour insérer une valeur).

<details>
<summary>💡 Un indice</summary>

```javascript
console.log(`${cats.length} chats à adopter`);
```

</details>

**Résultat attendu** ✅ : la page affiche l'en-tête « Adopte un chat » et les trois boutons de filtre. La console affiche `6 chats à adopter`.

**Si ça ne marche pas** ❌ : la console affiche `cats is not defined` ? Le tableau `cats` a été supprimé ou renommé, ou ton code est écrit **au-dessus** du tableau. Vérifie le haut de `script.js`.

### Étape 2 : sélectionne les éléments de la page

**Pourquoi** : pour modifier un élément de la page en JavaScript, il faut d'abord le récupérer et le ranger dans une constante.

**À faire** :

1. Sélectionne la zone des cartes avec `document.querySelector`, et range-la dans une constante `cardsContainer`.
2. Sélectionne le compteur, et range-le dans une constante `adoptedCount`.
3. Écris ces deux lignes **en haut** de `script.js` : tu en auras besoin dans plusieurs fonctions.

**Résultat attendu** ✅ : affiche les deux constantes dans la console. Aucune ne vaut `null`.

**Si ça ne marche pas** ❌ : une constante vaut `null` ? Le sélecteur ne trouve aucun élément. Vérifie le `#` ou le `.` au début, et l'orthographe.

---

## Partie B : créer les cartes

Dans cette partie, tu écris une fonction `createCard`. Elle reçoit **un** chat (un objet) et renvoie **une** carte (un élément HTML). Tu la construis petit à petit, en la testant avec le premier chat du tableau.

Voici le HTML de la carte que ta fonction doit fabriquer. Tu ne l'écris pas dans `index.html` : tu le crées en JavaScript, élément par élément.

```html
<figure class="card">
  <img class="card-img" src="https://placecats.com/300/300" alt="Billy">
  <figcaption class="card-body">
    <h2 class="card-title">Billy</h2>
    <p class="card-age">3 ans</p>
    <button class="card-button">Adopter</button>
  </figcaption>
</figure>
```

- `figure` est une balise HTML faite pour une image accompagnée de sa légende.
- `figcaption` est la légende de la `figure` : ici, le nom, l'âge et le bouton.
- Les classes (`card`, `card-img`…) sont déjà mises en forme dans `style.css` : il suffit de les ajouter à tes éléments.

### Étape 3 : écris une fonction qui crée une carte

**Pourquoi** : les 6 cartes se construisent de la même façon. Tu écris donc ce code **une seule fois**, dans une fonction, et tu l'appelleras pour chaque chat.

**À faire** :

1. Déclare une fonction `createCard` qui prend un paramètre `cat`.
2. Dans cette fonction :
   1. crée un élément `figure` avec `document.createElement`, et range-le dans une constante `card` ;
   2. ajoute-lui la classe `card` avec `classList.add` ;
   3. crée un élément `img`, range-le dans une constante `cardImg`, et ajoute-lui la classe `card-img` ;
   4. donne à l'image son adresse : `cardImg.src` prend la valeur `cat.picture` ;
   5. donne à l'image un texte alternatif : `cardImg.alt` prend la valeur `cat.name`. Ce texte est lu par les lecteurs d'écran et s'affiche si l'image ne charge pas ;
   6. ajoute l'image dans la carte avec `card.appendChild(cardImg)` ;
   7. renvoie la carte avec `return card;`.
3. **Après** la fonction, teste-la avec le premier chat du tableau :

```javascript
cardsContainer.appendChild(createCard(cats[0]));
```

Cette ligne crée la carte de `cats[0]` (Billy), puis l'ajoute dans la zone des cartes.

**Résultat attendu** ✅ : la photo de Billy s'affiche dans une carte blanche.

**Si ça ne marche pas** ❌ : la console affiche `parameter 1 is not of type 'Node'` ? Ta fonction ne renvoie rien. Vérifie qu'elle se termine bien par `return card;`.

### Étape 4 : ajoute le nom et l'âge

**Pourquoi** : une photo seule ne suffit pas, le visiteur doit savoir qui est le chat.

**À faire** : dans `createCard`, **avant** le `return` :

1. Crée un élément `figcaption`, range-le dans une constante `cardBody`, ajoute-lui la classe `card-body`, puis ajoute-le dans `card`.
2. Crée un élément `h2` avec la classe `card-title`. Mets le nom du chat dans son texte avec `textContent`, puis ajoute-le dans `cardBody`.
3. Crée un élément `p` avec la classe `card-age`. Son texte est l'âge du chat suivi de « ans », par exemple `"3 ans"`. Ajoute-le dans `cardBody`.
4. Attention à l'accord : pour un chat d'un an, on écrit `"1 an"`, sans « s ». Utilise un ternaire (une condition courte) pour choisir entre `"an"` et `"ans"`.

<details>
<summary>💡 Un indice pour le ternaire</summary>

Un ternaire s'écrit `condition ? valeurSiVrai : valeurSiFaux`. Par exemple :

```javascript
const unit = cat.age > 1 ? "ans" : "an";
```

</details>

**Résultat attendu** ✅ : la carte de Billy affiche son nom et « 3 ans ». Remplace `cats[0]` par `cats[1]` dans ta ligne de test : la carte de Lucky affiche « 1 an ». Remets ensuite `cats[0]`.

### Étape 5 : ajoute le bouton

**À faire** : toujours dans `createCard`, avant le `return` :

1. Crée un élément `button`, et range-le dans une constante `cardButton`.
2. Ajoute-lui la classe `card-button`.
3. Mets le texte `"Adopter"` dans son `textContent`.
4. Ajoute-le dans `cardBody`.

**Résultat attendu** ✅ : la carte de Billy affiche un bouton « Adopter » bleu clair. Il ne fait encore rien quand on clique : c'est normal, ce sera l'étape 7.

### Étape 6 : affiche toutes les cartes

**Pourquoi** : ta fonction marche pour un chat. Il reste à l'appeler pour chacun des 6 chats.

**À faire** :

1. Supprime la ligne de test de l'étape 3.
2. Avec `forEach`, parcours le tableau `cats`. Pour chaque chat :
   1. crée sa carte avec `createCard` ;
   2. ajoute-la dans `cardsContainer`.

<details>
<summary>💡 Un indice</summary>

```javascript
cats.forEach((cat) => {
  // crée la carte de ce chat, puis ajoute-la dans cardsContainer
});
```

</details>

**Résultat attendu** ✅ : les 6 chats s'affichent, chacun dans sa carte, avec le bon nom et le bon âge.

---

## Partie C : réagir aux clics

### Étape 7 : adopte un chat

**Pourquoi** : le bouton « Adopter » doit réagir au clic. Tu ajoutes l'écouteur **dans** `createCard`, au moment où le bouton est créé. Ainsi, la fonction exécutée au clic connaît le bon chat (`cat`), la bonne carte (`card`) et le bon bouton (`cardButton`).

**À faire** : dans `createCard`, après la création du bouton :

1. Avec `addEventListener`, écoute l'événement `click` sur `cardButton`.
2. Dans la fonction exécutée au clic :
   1. passe la propriété `isAdopted` du chat à `true`. Les données savent maintenant que ce chat est adopté ;
   2. ajoute la classe `adopted` à la carte : elle devient grisée ;
   3. remplace le texte du bouton par `"Adopté ✓"`. Le texte change, et pas seulement la couleur : tout le monde comprend que le chat est adopté ;
   4. désactive le bouton pour qu'on ne puisse plus cliquer dessus : `cardButton.disabled = true;`.

<details>
<summary>💡 Un indice</summary>

```javascript
cardButton.addEventListener("click", () => {
  // les 4 changements de l'étape 7
});
```

</details>

**Résultat attendu** ✅ : un clic sur « Adopter » grise la carte. Le bouton affiche « Adopté ✓ » et n'est plus cliquable. Les autres cartes ne changent pas.

### Étape 8 : mets à jour le compteur d'adoptions

**Pourquoi** : le compteur de l'en-tête affiche toujours « 0 chat adopté ». Il doit suivre les adoptions.

**À faire** :

1. Déclare une fonction `updateAdoptedCount`, sans paramètre. Dans cette fonction :
   1. avec `filter`, crée un tableau qui contient seulement les chats dont `isAdopted` vaut `true` ;
   2. la longueur de ce tableau (`.length`) est le nombre de chats adoptés ;
   3. affiche ce nombre dans `adoptedCount`, avec le bon accord : « 0 chat adopté », « 1 chat adopté », mais « 2 chats adoptés ». Le pluriel commence à 2.
2. Appelle `updateAdoptedCount` à deux endroits :
   1. une fois au chargement de la page, après l'affichage des cartes ;
   2. à chaque adoption, à la fin de la fonction exécutée au clic (étape 7).

<details>
<summary>💡 Un indice pour filter</summary>

```javascript
const adoptedCats = cats.filter((cat) => cat.isAdopted);
```

`adoptedCats` contient seulement les chats pour lesquels `cat.isAdopted` vaut `true`.

</details>

**Résultat attendu** ✅ : le compteur augmente à chaque adoption : « 1 chat adopté », puis « 2 chats adoptés ».

### Étape 9 : une carte qui se souvient

**Pourquoi** : pour l'instant, l'aspect « adopté » n'est appliqué qu'au moment du clic. Or, à l'étape 11, les filtres vont **recréer** les cartes. Une carte recréée doit s'afficher directement comme adoptée si son chat l'est déjà.

**À faire** :

1. Déclare une fonction `markAsAdopted` qui prend deux paramètres : `card` et `button`. Elle fait les trois changements visuels de l'étape 7 :
   1. la classe `adopted` sur la carte ;
   2. le texte « Adopté ✓ » sur le bouton ;
   3. le bouton désactivé.
2. Dans la fonction exécutée au clic, remplace ces trois lignes par un appel : `markAsAdopted(card, cardButton);`.
3. Dans `createCard`, juste après la création du bouton : si le chat est déjà adopté (`cat.isAdopted` vaut `true`), appelle aussi `markAsAdopted`.

**Résultat attendu** ✅ : le site fonctionne comme avant. Pour tester la nouvelle condition :

1. dans le tableau `cats`, passe `isAdopted` à `true` pour un chat, puis enregistre ;
2. sa carte s'affiche directement comme adoptée, et le compteur affiche « 1 chat adopté » ;
3. remets ensuite `isAdopted` à `false`.

---

## Partie D : filtrer

### Étape 10 : écris une fonction d'affichage

**Pourquoi** : chaque filtre affiche une liste différente : tous les chats, les chatons, ou les chats disponibles. Tu écris donc une fonction qui affiche **n'importe quelle** liste de chats.

**À faire** :

1. Déclare une fonction `renderCards` qui prend un paramètre `catList` (un tableau de chats).
2. Dans cette fonction :
   1. vide d'abord la zone des cartes : `cardsContainer.textContent = "";`. Sans cette ligne, les nouvelles cartes s'ajouteraient à la suite des anciennes ;
   2. puis, avec `forEach`, ajoute la carte de chaque chat de `catList`.
3. Remplace le `forEach` de l'étape 6 par un appel : `renderCards(cats);`.

**Résultat attendu** ✅ : les 6 chats s'affichent, comme avant.

### Étape 11 : fais fonctionner les filtres

**À faire** :

1. Sélectionne les trois boutons de filtre, un par un, avec leur id.
2. Sur chaque bouton, écoute l'événement `click`. Au clic, appelle `renderCards` avec la bonne liste :

   | Bouton | Liste à afficher |
   | --- | --- |
   | « Tous » | le tableau `cats` complet |
   | « Chatons » | avec `filter`, les chats qui ont **moins de 2 ans** |
   | « Disponibles » | avec `filter`, les chats qui **ne sont pas** adoptés |

3. Le bouton du filtre choisi doit avoir la classe `active`, et lui seul. Déclare une fonction `setActiveFilter` qui prend en paramètre le bouton cliqué. Elle :
   1. sélectionne tous les boutons de filtre avec `document.querySelectorAll(".filter-button")` ;
   2. avec `forEach`, retire la classe `active` de chacun ;
   3. ajoute la classe `active` au bouton reçu en paramètre.
4. Appelle `setActiveFilter` dans chacun des trois écouteurs.

<details>
<summary>💡 Un indice pour « Disponibles »</summary>

Le point d'exclamation `!` inverse un booléen : `!cat.isAdopted` vaut `true` quand le chat **n'est pas** adopté.

</details>

**Résultat attendu** ✅ :

- « Chatons » affiche seulement Lucky et Milo ;
- adopte un chat, puis clique sur « Disponibles » : il n'apparaît plus ;
- clique sur « Tous » : il est toujours affiché comme adopté ;
- le bouton du filtre choisi est noir, les autres sont blancs.

---

## Bonus

À faire seulement quand les 11 étapes fonctionnent.

1. **Annuler une adoption** : sur une carte adoptée, ajoute un bouton « Annuler ». Au clic, il remet `isAdopted` à `false`, rend à la carte son aspect normal et met à jour le compteur.
2. **Rechercher un chat** : ajoute dans `index.html` un champ de recherche au-dessus des cartes. À chaque lettre tapée (événement `input`), affiche seulement les chats dont le nom contient le texte saisi. Les méthodes `toLowerCase` et `includes` te permettent d'ignorer les majuscules.

---

## Avant de rendre ton travail

Vérifie chaque point :

- [ ] Toutes les cartes sont créées en JavaScript, à partir du tableau `cats`.
- [ ] Chaque image a un texte alternatif : le nom du chat.
- [ ] `createCard` reçoit un chat et renvoie la carte avec `return`.
- [ ] Une adoption met à jour les données (`isAdopted`), la carte et le compteur.
- [ ] Les trois filtres fonctionnent, et le bouton actif est mis en valeur.
- [ ] Un chat adopté reste affiché comme adopté après un changement de filtre.
- [ ] `index.html` et `style.css` n'ont pas été modifiés, et tous les chats ont `isAdopted: false` dans le tableau `cats`.
- [ ] La console n'affiche aucune erreur.
- [ ] Ton code est enregistré, commité et poussé sur ton dépôt.

## Les erreurs les plus fréquentes

| Message ou symptôme | Ce que ça veut dire | Comment corriger |
| --- | --- | --- |
| `cats is not defined` | Le tableau `cats` est absent, renommé, ou utilisé avant d'être déclaré | Vérifie que le tableau est en haut de `script.js` et que ton code est écrit en dessous |
| `Cannot read properties of null` | `querySelector` n'a trouvé aucun élément | Vérifie le sélecteur : `#`, `.` et orthographe |
| `parameter 1 is not of type 'Node'` | `appendChild` a reçu autre chose qu'un élément | Vérifie le `return card;` à la fin de `createCard` |
| Les cartes s'ajoutent à chaque clic sur un filtre | La zone n'est pas vidée | Commence `renderCards` par `cardsContainer.textContent = "";` |
| Un chat adopté réapparaît comme disponible après un filtre | La carte recréée ne connaît pas l'état du chat | Appelle `markAsAdopted` dans `createCard` si `cat.isAdopted` vaut `true` (étape 9) |