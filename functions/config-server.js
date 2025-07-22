const functions = require('firebase-functions');
const cors = require('cors')({origin: true});

// Configuration sécurisée
const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID
};

// Fonction sécurisée pour fournir la configuration
exports.getConfig = functions.https.onRequest((req, res) => {
    cors(req, res, () => {
        // Vérifier l'origine de la requête
        const origin = req.get('Origin') || '';
        if (!origin.includes('votre-domaine.com')) {
            res.status(403).json({ error: 'Accès non autorisé' });
            return;
        }

        // Ne renvoyer que les informations non sensibles
        res.json({
            authDomain: firebaseConfig.authDomain,
            projectId: firebaseConfig.projectId,
            storageBucket: firebaseConfig.storageBucket,
            messagingSenderId: firebaseConfig.messagingSenderId
        });
    });
});
