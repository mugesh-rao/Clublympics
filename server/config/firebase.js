const admin = require('firebase-admin');
const logger = require('../utils/logger');
const serviceAccount = require('./firebase.json');

/**
 * Firebase Admin SDK configuration
 */
const initializeFirebase = () => {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      storageBucket: `${serviceAccount.project_id}.appspot.com`,
    });

    logger.info('Firebase Admin SDK initialized successfully');
    
    return {
      auth: admin.auth(),
      firestore: admin.firestore(),
      storage: admin.storage(),
    };
  } catch (error) {
    logger.error('Firebase initialization failed:', error);
    throw error;
  }
};

module.exports = initializeFirebase;