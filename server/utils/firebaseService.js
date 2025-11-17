const admin = require('firebase-admin');
const logger = require('./logger');

/**
 * Firebase service for handling Firebase operations
 */
class FirebaseService {
  constructor() {
    this.auth = admin.auth();
    this.firestore = admin.firestore();
    this.storage = admin.storage();
  }

  /**
   * Verify Firebase ID token
   * @param {string} idToken - Firebase ID token
   * @returns {Promise<Object>} Decoded token
   */
  async verifyIdToken(idToken) {
    try {
      const decodedToken = await this.auth.verifyIdToken(idToken);
      logger.info(`Token verified for user: ${decodedToken.uid}`);
      return decodedToken;
    } catch (error) {
      logger.error('Error verifying Firebase token:', error);
      throw new Error('Invalid or expired token');
    }
  }

  /**
   * Get user by Firebase UID
   * @param {string} uid - Firebase UID
   * @returns {Promise<Object>} User record
   */
  async getUser(uid) {
    try {
      const userRecord = await this.auth.getUser(uid);
      return userRecord;
    } catch (error) {
      logger.error('Error getting Firebase user:', error);
      throw new Error(`Failed to get user: ${error.message}`);
    }
  }

  /**
   * Create user in Firebase Auth
   * @param {Object} userData - User data
   * @param {string} userData.email - User email
   * @param {string} userData.password - User password
   * @param {string} userData.displayName - Display name
   * @param {string} userData.phoneNumber - Phone number (optional)
   * @returns {Promise<Object>} Created user record
   */
  async createUser(userData) {
    try {
      const userProperties = {
        email: userData.email,
        password: userData.password,
        displayName: userData.displayName,
        emailVerified: false,
        disabled: false,
      };

      if (userData.phoneNumber) {
        userProperties.phoneNumber = userData.phoneNumber;
      }

      const userRecord = await this.auth.createUser(userProperties);
      logger.info(`Firebase user created: ${userRecord.uid}`);
      return userRecord;
    } catch (error) {
      logger.error('Error creating Firebase user:', error);
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }

  /**
   * Update Firebase user
   * @param {string} uid - User UID
   * @param {Object} updateData - Data to update
   * @returns {Promise<Object>} Updated user record
   */
  async updateUser(uid, updateData) {
    try {
      const userRecord = await this.auth.updateUser(uid, updateData);
      logger.info(`Firebase user updated: ${uid}`);
      return userRecord;
    } catch (error) {
      logger.error('Error updating Firebase user:', error);
      throw new Error(`Failed to update user: ${error.message}`);
    }
  }

  /**
   * Delete Firebase user
   * @param {string} uid - User UID
   * @returns {Promise<boolean>} Success status
   */
  async deleteUser(uid) {
    try {
      await this.auth.deleteUser(uid);
      logger.info(`Firebase user deleted: ${uid}`);
      return true;
    } catch (error) {
      logger.error('Error deleting Firebase user:', error);
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }

  /**
   * Set custom claims for user
   * @param {string} uid - User UID
   * @param {Object} claims - Custom claims
   * @returns {Promise<boolean>} Success status
   */
  async setCustomClaims(uid, claims) {
    try {
      await this.auth.setCustomUserClaims(uid, claims);
      logger.info(`Custom claims set for user: ${uid}`);
      return true;
    } catch (error) {
      logger.error('Error setting custom claims:', error);
      throw new Error(`Failed to set custom claims: ${error.message}`);
    }
  }

  /**
   * Create document in Firestore
   * @param {string} collection - Collection name
   * @param {string} docId - Document ID (optional)
   * @param {Object} data - Document data
   * @returns {Promise<Object>} Created document reference
   */
  async createDocument(collection, docId, data) {
    try {
      let docRef;
      if (docId) {
        docRef = this.firestore.collection(collection).doc(docId);
        await docRef.set(data);
      } else {
        docRef = await this.firestore.collection(collection).add(data);
      }
      
      logger.info(`Document created in ${collection}: ${docRef.id}`);
      return docRef;
    } catch (error) {
      logger.error('Error creating Firestore document:', error);
      throw new Error(`Failed to create document: ${error.message}`);
    }
  }

  /**
   * Get document from Firestore
   * @param {string} collection - Collection name
   * @param {string} docId - Document ID
   * @returns {Promise<Object>} Document data
   */
  async getDocument(collection, docId) {
    try {
      const docRef = this.firestore.collection(collection).doc(docId);
      const doc = await docRef.get();
      
      if (!doc.exists) {
        throw new Error('Document not found');
      }
      
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      logger.error('Error getting Firestore document:', error);
      throw new Error(`Failed to get document: ${error.message}`);
    }
  }

  /**
   * Update document in Firestore
   * @param {string} collection - Collection name
   * @param {string} docId - Document ID
   * @param {Object} data - Data to update
   * @returns {Promise<boolean>} Success status
   */
  async updateDocument(collection, docId, data) {
    try {
      const docRef = this.firestore.collection(collection).doc(docId);
      await docRef.update(data);
      logger.info(`Document updated in ${collection}: ${docId}`);
      return true;
    } catch (error) {
      logger.error('Error updating Firestore document:', error);
      throw new Error(`Failed to update document: ${error.message}`);
    }
  }

  /**
   * Delete document from Firestore
   * @param {string} collection - Collection name
   * @param {string} docId - Document ID
   * @returns {Promise<boolean>} Success status
   */
  async deleteDocument(collection, docId) {
    try {
      const docRef = this.firestore.collection(collection).doc(docId);
      await docRef.delete();
      logger.info(`Document deleted from ${collection}: ${docId}`);
      return true;
    } catch (error) {
      logger.error('Error deleting Firestore document:', error);
      throw new Error(`Failed to delete document: ${error.message}`);
    }
  }

  /**
   * Query documents from Firestore
   * @param {string} collection - Collection name
   * @param {Array} queries - Array of query conditions
   * @param {Object} options - Query options
   * @returns {Promise<Array>} Array of documents
   */
  async queryDocuments(collection, queries = [], options = {}) {
    try {
      let query = this.firestore.collection(collection);
      
      // Apply query conditions
      queries.forEach(q => {
        query = query.where(q.field, q.operator, q.value);
      });
      
      // Apply ordering
      if (options.orderBy) {
        if (Array.isArray(options.orderBy)) {
          options.orderBy.forEach(order => {
            query = query.orderBy(order.field, order.direction || 'asc');
          });
        } else {
          query = query.orderBy(options.orderBy.field, options.orderBy.direction || 'asc');
        }
      }
      
      // Apply limit
      if (options.limit) {
        query = query.limit(options.limit);
      }
      
      // Apply offset
      if (options.offset) {
        query = query.offset(options.offset);
      }
      
      const snapshot = await query.get();
      const documents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      logger.info(`Queried ${documents.length} documents from ${collection}`);
      return documents;
    } catch (error) {
      logger.error('Error querying Firestore documents:', error);
      throw new Error(`Failed to query documents: ${error.message}`);
    }
  }

  /**
   * Listen to real-time updates from Firestore
   * @param {string} collection - Collection name
   * @param {string} docId - Document ID (optional)
   * @param {Function} callback - Callback function for updates
   * @returns {Function} Unsubscribe function
   */
  listenToDocument(collection, docId, callback) {
    try {
      let query;
      if (docId) {
        query = this.firestore.collection(collection).doc(docId);
      } else {
        query = this.firestore.collection(collection);
      }
      
      const unsubscribe = query.onSnapshot(
        (snapshot) => {
          if (docId) {
            const data = snapshot.exists ? { id: snapshot.id, ...snapshot.data() } : null;
            callback(data);
          } else {
            const documents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            callback(documents);
          }
        },
        (error) => {
          logger.error('Error listening to Firestore updates:', error);
          callback(null, error);
        }
      );
      
      logger.info(`Listening to updates in ${collection}${docId ? `/${docId}` : ''}`);
      return unsubscribe;
    } catch (error) {
      logger.error('Error setting up Firestore listener:', error);
      throw new Error(`Failed to set up listener: ${error.message}`);
    }
  }

  /**
   * Upload file to Firebase Storage
   * @param {Buffer} buffer - File buffer
   * @param {string} destination - Destination path
   * @param {Object} metadata - File metadata
   * @returns {Promise<string>} Public URL
   */
  async uploadFile(buffer, destination, metadata = {}) {
    try {
      const bucket = this.storage.bucket();
      const file = bucket.file(destination);
      
      await file.save(buffer, {
        metadata: {
          contentType: metadata.contentType || 'application/octet-stream',
          ...metadata,
        },
      });
      
      // Make file public
      await file.makePublic();
      
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${destination}`;
      logger.info(`File uploaded to Firebase Storage: ${destination}`);
      return publicUrl;
    } catch (error) {
      logger.error('Error uploading file to Firebase Storage:', error);
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  /**
   * Delete file from Firebase Storage
   * @param {string} fileUrl - File URL
   * @returns {Promise<boolean>} Success status
   */
  async deleteFile(fileUrl) {
    try {
      const bucket = this.storage.bucket();
      const filePath = this.extractFilePathFromUrl(fileUrl);
      
      if (!filePath) {
        throw new Error('Invalid file URL');
      }
      
      const file = bucket.file(filePath);
      await file.delete();
      
      logger.info(`File deleted from Firebase Storage: ${filePath}`);
      return true;
    } catch (error) {
      logger.error('Error deleting file from Firebase Storage:', error);
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  }

  /**
   * Extract file path from Firebase Storage URL
   * @param {string} fileUrl - Firebase Storage URL
   * @returns {string|null} File path
   */
  extractFilePathFromUrl(fileUrl) {
    try {
      const url = new URL(fileUrl);
      const bucketName = this.storage.bucket().name;
      
      if (url.hostname === 'storage.googleapis.com' && url.pathname.includes(bucketName)) {
        return url.pathname.replace(`/${bucketName}/`, '');
      }
      
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Generate custom token for client
   * @param {string} uid - User UID
   * @param {Object} additionalClaims - Additional claims
   * @returns {Promise<string>} Custom token
   */
  async generateCustomToken(uid, additionalClaims = {}) {
    try {
      const customToken = await this.auth.createCustomToken(uid, additionalClaims);
      logger.info(`Custom token generated for user: ${uid}`);
      return customToken;
    } catch (error) {
      logger.error('Error generating custom token:', error);
      throw new Error(`Failed to generate custom token: ${error.message}`);
    }
  }
}

module.exports = new FirebaseService();