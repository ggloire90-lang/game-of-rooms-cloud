# GAME OF ROOMS — serveur API de démarrage

Cette version fournit uniquement une petite API de test, pas encore un serveur de streaming de jeux.

## Déploiement sur Render
- Type : Web Service
- Dépôt : votre dépôt GitHub `game-of-rooms-cloud`
- Build Command : `npm install`
- Start Command : `npm start`
- Environment : Node

Après déploiement, ouvrir l'adresse Render suivie de `/health` pour vérifier que l'API répond.

Routes :
- `GET /` ou `GET /health` : statut de l'API
- `GET /sessions` : liste vide de sessions de démonstration

Aucune ROM, aucun jeu commercial, aucun émulateur ni streaming n'est inclus.
