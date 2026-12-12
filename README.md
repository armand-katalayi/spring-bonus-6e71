# Armand Katalayi Digital Studio

Site vitrine francophone du studio digital indépendant d'Armand Katalayi, basé à Kinshasa (RDC).

## Stack
- React 19 + React Router 7 + TypeScript
- Astryx Design System : `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`
- Tailwind CSS 4
- Cloudflare Workers (configuration héritée du starter)

## Astryx Design
Les feuilles de style Astryx sont importées dans `app/app.css` dans l'ordre recommandé : polices du thème, reset, styles des composants, puis tokens du thème. Le fournisseur `Theme` utilise `neutralTheme` dans `app/root.tsx`.

Initialiser et consulter les guides Astryx :
```bash
npm install
npm run astryx -- init
npm run astryx -- component Button
npm run build
``

La version du CLI est alignée sur celle de Core. Les composants et modèles doivent être consultés avec le CLI Astryx avant d'étendre l'interface.

## Lancer en local
```bash
npm install
npm run dev
``

## Contenu et contacts
- Nom public : Armand Katalayi Digital Studio
- Base : Kinshasa, RDC
- WhatsApp : +243 995 84 71 63
- E-mail : armandkatalayi1@gmail.com
- Instagram : @armand_katalayi
- YouTube : @armand-katalayi
- TikTok : @armand_katalayi

Le formulaire de contact prépare un message et ouvre WhatsApp. Il ne stocke aucune donnée et ne prétend pas envoyer un formulaire vers un serveur.

## À compléter avant publication
- Remplacer les cartes de présentation par des réalisations réelles et autorisées.
- Ajouter des visuels réels et des descriptions de projets vérifiables.
- Vérifier les coordonnées, liens sociaux et textes avec le propriétaire.
- Générer/valider le fichier de verrouillage npm après installation des nouvelles dépendances.
- Effectuer les contrôles de build, typecheck, accessibilité et affichage multi-écrans.
- Configurer un domaine personnalisé et les paramètres d'hébergement si souhaité.

Aucun témoignage, logo client, résultat chiffré, adresse physique ou distinction n'est inventé dans cette version.
