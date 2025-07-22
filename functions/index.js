const functions = require('firebase-functions');
const admin = require('firebase-admin');
const cors = require('cors')({ origin: true });

admin.initializeApp();

// Fonction pour servir la configuration Firebase au client
exports.getFirebaseConfig = functions.https.onRequest((request, response) => {
  cors(request, response, () => {
    // Assurez-vous que vos variables d'environnement sont définies
    // Voir Étape 2 pour la commande `firebase functions:config:set`
    const firebaseConfig = {
      apiKey: functions.config().sdk.api_key,
      authDomain: functions.config().sdk.auth_domain,
      projectId: functions.config().sdk.project_id,
      storageBucket: functions.config().sdk.storage_bucket,
      messagingSenderId: functions.config().sdk.messaging_sender_id,
      appId: functions.config().sdk.app_id,
    };
    response.status(200).json(firebaseConfig);
  });
});

// Fonction pour promouvoir un admin
exports.promoteToAdmin = functions.https.onCall(async (data, context) => {
  // Vérification super-admin
  if (!context.auth || !context.auth.token.superAdmin) {
    throw new functions.https.HttpsError(
      'permission-denied', 
      'Seuls les super-admins peuvent effectuer cette action'
    );
  }

  try {
    // 1. Vérifier l'utilisateur
    const user = await admin.auth().getUserByEmail(data.email);
    
    // 2. Mettre à jour les claims
    await admin.auth().setCustomUserClaims(user.uid, {
      admin: true,
      // superAdmin: false par défaut
    });
    
    // 3. Mettre à jour Firestore
    await admin.firestore().collection('users').doc(user.uid).set({
      role: 'admin',
      updatedBy: context.auth.uid,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    
    // 4. Journaliser l'action
    await admin.firestore().collection('adminLogs').add({
      action: 'promote_to_admin',
      targetUser: user.uid,
      performer: context.auth.uid,
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });

    return { 
      success: true,
      message: `${data.email} est maintenant admin`
    };
  } catch (error) {
    console.error("Erreur:", error);
    throw new functions.https.HttpsError(
      'internal', 
      'Échec de la promotion admin'
    );
  }
});