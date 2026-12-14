# Contribuer au portfolio

1. Créez une branche depuis `main` : `git checkout -b ma-modification`.
2. Installez et lancez l'aperçu : `npm install`, puis `npm run dev`.
3. Modifiez :
   - un texte, un lien ou une ressource : `src/contenu/` ;
   - un chiffre d'une étude : ne le tapez pas à la main, régénérez `src/donnees/` avec `scripts/extraire_donnees.py` ;
   - un élément d'interface réutilisable : `src/composants/ui/`, et montrez-le sur la page `#composants`.
4. Vérifiez avant d'envoyer : `npm run build`, puis `npm test`.
5. Si le contenu a changé, reconstruisez le fichier hors ligne : `npm run build:hors-ligne`.
6. Ouvrez une pull request vers `main` ; l'intégration continue construit le site et lance les tests.

Règles : textes, commentaires et messages de commit en français ; police Times New Roman partout ;
animations désactivées si l'utilisateur les a réduites ; tout doit rester utilisable au clavier.
