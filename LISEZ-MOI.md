# BlindTest Studio : version web (GitHub Pages)

1. Sur github.com, créez un dépôt **public**.
2. **Add file → Upload files** : glissez les dossiers `docs`, `tools` et le fichier `playlists.txt`, puis **Commit changes**.
3. **Settings → Pages → Source : GitHub Actions**.
4. **Add file → Create new file**, nommez-le `.github/workflows/pages.yml`, collez-y le contenu de ce fichier, puis **Commit changes**.
5. Attendez la coche verte dans l'onglet **Actions**. Adresse : https://VOTRE-PSEUDO.github.io/NOM-DU-DEPOT/

Ajouter une playlist : modifiez `playlists.txt`, **Commit changes**, attendez la coche verte.

Version sans playlists (plus simple) : faites les étapes 1 et 2, puis Pages → Deploy from a branch → main → /docs.
