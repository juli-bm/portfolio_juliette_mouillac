# portfolio_normalement_ca_devrait_aller_v1

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

## Formulaire de contact

Par défaut, le formulaire prépare un brouillon dans l’application de messagerie.
Pour activer l’envoi depuis le site, renseigner l’URL publique du service dans
`.env.local` (ou dans les variables de l’hébergeur avant la compilation).

```dotenv
VITE_CONTACT_ENDPOINT=https://exemple.fr/api/contact
```

Le service doit accepter une requête POST JSON contenant les champs `name`,
`email`, `message` et `subject`. Il doit autoriser l’origine du portfolio
si son URL est sur un autre domaine et répondre avec un statut 2xx après
acceptation du message. Configurer le destinataire et la protection antispam
sur le service. Cette variable est publique et ne doit contenir aucun secret.
Redémarrer Vite ou reconstruire le site après modification.
