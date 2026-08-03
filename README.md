# Quiz Python — Alger STEAM Makerspace

Les **64 questions** des chapitres 1 à 6 de *Python for Everybody*, en jeu.
Deux modes : **classe** (projecteur, 4 équipes) et **solo** (révision).

**Tout fonctionne hors ligne.** Aucune police externe, aucune bibliothèque, aucun appel réseau.

---

## Mettre en ligne sur GitHub Pages — 5 minutes

1. Sur github.com → **New repository** → nom : `quiz-python` → **Public** → Create.
2. **Add file → Upload files** → glisser les 4 fichiers :
   `index.html` · `style.css` · `app.js` · `questions.js`
   *(garder les fichiers à la racine, pas dans un dossier)*
3. **Commit changes**.
4. **Settings → Pages** → Source : **Deploy from a branch** → Branch : **main** / **/(root)** → **Save**.
5. Attendre 1–2 minutes. L'adresse s'affiche en haut de la page Pages :
   `https://TON-PSEUDO.github.io/quiz-python/`

### En ligne de commande

```bash
git clone https://github.com/TON-PSEUDO/quiz-python.git
cd quiz-python
# copier les 4 fichiers ici
git add .
git commit -m "Quiz Python ASM"
git push
```

---

## Utiliser SANS internet (le cas du Makerspace)

Copier le dossier sur la clé USB et **double-cliquer `index.html`**.
Ça s'ouvre dans n'importe quel navigateur et tout marche — y compris les scores.

C'est le mode à utiliser le 4 août : le Makerspace n'a pas de connexion fiable.

---

## Mode classe — comment jouer

1. Ouvrir sur le portable branché au projecteur.
2. **Mode classe** → choisir un chapitre (ou « tout »).
3. Lire la question à voix haute. Les comités discutent.
4. **Espace** ou **Entrée** → révèle la réponse et l'explication.
5. Cliquer sur une équipe pour +1. **Double-clic** pour −1.

**Raccourcis clavier** — utiles quand tu es debout loin du clavier :

| Touche | Effet |
|---|---|
| `Espace` / `Entrée` | révéler, puis passer à la suivante |
| `→` | question suivante |
| `←` | question précédente |
| `1`–`5` | répondre (mode solo) |

Les couleurs des équipes sont celles des gommettes distribuées à la porte :
**rouge · bleu · vert · jaune**.

---

## Mode solo — pour les apprenants

Réponse immédiate, plus **l'explication en français** de *pourquoi*.
Le meilleur score par chapitre est gardé sur la machine.

À donner comme travail de la semaine 1 :

| Jour | Chapitre |
|---|---|
| 2 | 1 — Pourquoi programmer ? |
| 4 | 2 — Variables |
| 5 | 3 — Conditions |
| 6 | 4 — Fonctions |
| 7 | 5 — Boucles |
| +  | 6 — Chaînes |

---

## Modifier les questions

Tout est dans **`questions.js`**, un objet par question :

```js
{ ch:3,                          // numéro de chapitre
  q:"La question",
  code:"x = 15\nprint(x)",       // optionnel
  o:["choix A","choix B"],       // les propositions
  a:1,                           // index de la bonne réponse (0 = la première)
  e:"L'explication en français." }
```

Ajouter une question = ajouter une ligne. Rien d'autre à toucher.

---

## Licence

Questions adaptées de **Python for Everybody**, Charles R. Severance — **CC-BY 4.0**
<https://www.py4e.com>

Quiz, traduction des explications et conception : **Abdelaziz Merzoug**,
Algiers STEAM Makerspace / World Learning Algeria, 2026.
