// Fichier pour gérer les clés API de manière sécurisée
const functions = require('firebase-functions');
const admin = require('firebase-admin');
const config = require('./config');

// Initialisation de Firebase Admin avec la configuration sécurisée
admin.initializeApp();

// Point d'entrée sécurisé pour obtenir la configuration Firebase
exports.getFirebaseConfig = functions.https.onCall((data, context) => {
    // Vérifier si l'utilisateur est authentifié
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'Vous devez être connecté pour accéder à la configuration.');
    }

    // Retourner uniquement les informations non sensibles
    return {
        authDomain: config.firebase.authDomain,
        projectId: config.firebase.projectId,
        storageBucket: config.firebase.storageBucket,
        messagingSenderId: config.firebase.messagingSenderId
    };
});
