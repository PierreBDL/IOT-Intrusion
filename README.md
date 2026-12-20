# Démarrer le site

Depuis le dossier `web` :

```sh
npm install
npm run dev
```

Le site est servi par Express sur <http://localhost:8080>. Tailwind recompile
automatiquement `web/css/style.css` lorsque le HTML ou le CSS source change.
Un exemple de route JSON est disponible sur <http://localhost:8080/api/health>.

Pour générer la feuille CSS sans lancer le serveur :

```sh
npm run build
```

Le serveur Express est défini dans [`web/server.js`](web/server.js).