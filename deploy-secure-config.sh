#!/bin/bash

# Script pour déployer la configuration Firebase sécurisée

# Créer le dossier .env s'il n'existe pas
echo "# Configuration Firebase - NE PAS COMMITER
FIREBASE_API_KEY=AIzaSyDoqUYqBgsdcJ79sr0bUlu2uKr7jnrSm8M
FIREBASE_AUTH_DOMAIN=rpjr-c20fc.firebaseapp.com
FIREBASE_PROJECT_ID=rpjr-c20fc
FIREBASE_STORAGE_BUCKET=rpjr-c20fc.appspot.com
FIREBASE_MESSAGING_SENDER_ID=888201883329
FIREBASE_APP_ID=1:888201883329:web:88bd104a15cc4575db2e40
FIREBASE_MEASUREMENT_ID=G-ZQZQQBGHN4

# Origines autorisées (séparées par des virgules)
ALLOWED_ORIGINS=http://localhost:5000,http://localhost:5001,https://rpjr-c20fc.web.app" > .env

# Installer les dépendances nécessaires
cd functions
npm install cors dotenv firebase-functions firebase-admin

# Déployer les fonctions Firebase
firebase deploy --only functions
