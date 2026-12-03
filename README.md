# MIK Projects

Site bilingue (français et anglais) de MIK Projects, cabinet tunisien de conseil douanier, logistique et projets d’entrepôt. Le contenu reprend la note de présentation et développe chacun des neuf services.

## Lancer le site

```bash
npm install
npm run dev
```

Le serveur de développement écoute sur le port **3457**.

- Français : `/fr`
- English : `/en`

La page d’accueil redirige vers `/fr`. Le bouton de langue conserve la page en cours.

Le formulaire de contact valide les champs dans le navigateur et confirme l’envoi localement. Il n’envoie pas encore de courriel. L’adresse affichée est `contact@mikprojects.com`. Aucun numéro de téléphone n’est publié : il est communiqué au démarrage d’une mission.

## Production

```bash
npm run build
npm start
```
