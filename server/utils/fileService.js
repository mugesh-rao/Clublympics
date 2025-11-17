const admin = require('firebase-admin');
const logger = require('./logger');
const { FILE_LIMITS } = require('../config/constants');
const path = require('path');
const fs = require('fs');

/**
 * File service for handling file uploads and Firebase Storage operations
 */
class FileService {
  constructor() {
    this.storage = admin.storage();
    this.bucket = this.storage.bucket();
  }

  /**
   * Upload file to Firebase Storage
   * @param {Object} file - File object from multer
   * @param {string} destination - Destination path in bucket
   * @param {Object} options - Upload options
   * @returns {Promise<string>} Public URL of uploaded file
   */
  async uploadToFirebase(file, destination, options = {}) {
    try {
      // Validate file
      this.validateFile(file);

      // Create file reference
      const fileRef = this.bucket.file(destination);

      // Upload file
      await fileRef.save(file.buffer, {
        metadata: {
          contentType: file.mimetype,
          ...options.metadata,
        },
        public: options.public !== false, // Default to public
        ...options,
      });

      // Get public URL
      const publicUrl = `https://storage.googleapis.com/${this.bucket.name}/${destination}`;
      
      logger.info(`File uploaded successfully: ${destination}`);
      return publicUrl;
    } catch (error) {
      logger.error('Error uploading file to Firebase:', error);
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  /**
   * Upload multiple files to Firebase Storage
   * @param {Array} files - Array of file objects
   * @param {string} basePath - Base path for all files
   * @param {Object} options - Upload options
   * @returns {Promise<Array>} Array of public URLs
   */
  async uploadMultipleFiles(files, basePath, options = {}) {
    try {
      const uploadPromises = files.map((file, index) => {
        const fileName = `${basePath}/${Date.now()}_${index}_${file.originalname}`;
        return this.uploadToFirebase(file, fileName, options);
      });

      const urls = await Promise.all(uploadPromises);
      logger.info(`${urls.length} files uploaded successfully`);
      return urls;
    } catch (error) {
      logger.error('Error uploading multiple files:', error);
      throw new Error(`Failed to upload files: ${error.message}`);
    }
  }

  /**
   * Delete file from Firebase Storage
   * @param {string} fileUrl - Public URL of file to delete
   * @returns {Promise<boolean>} Success status
   */
  async deleteFromFirebase(fileUrl) {
    try {
      // Extract file path from URL
      const filePath = this.extractFilePathFromUrl(fileUrl);
      if (!filePath) {
        throw new Error('Invalid file URL');
      }

      const fileRef = this.bucket.file(filePath);
      await fileRef.delete();

      logger.info(`File deleted successfully: ${filePath}`);
      return true;
    } catch (error) {
      logger.error('Error deleting file from Firebase:', error);
      throw new Error(`Failed to delete file: ${error.message}`);
    }
  }

  /**
   * Get file metadata from Firebase Storage
   * @param {string} fileUrl - Public URL of file
   * @returns {Promise<Object>} File metadata
   */
  async getFileMetadata(fileUrl) {
    try {
      const filePath = this.extractFilePathFromUrl(fileUrl);
      if (!filePath) {
        throw new Error('Invalid file URL');
      }

      const fileRef = this.bucket.file(filePath);
      const [metadata] = await fileRef.getMetadata();

      return metadata;
    } catch (error) {
      logger.error('Error getting file metadata:', error);
      throw new Error(`Failed to get file metadata: ${error.message}`);
    }
  }

  /**
   * Generate signed URL for private file access
   * @param {string} fileUrl - Public URL of file
   * @param {number} expiresIn - URL expiration time in seconds (default: 1 hour)
   * @returns {Promise<string>} Signed URL
   */
  async generateSignedUrl(fileUrl, expiresIn = 3600) {
    try {
      const filePath = this.extractFilePathFromUrl(fileUrl);
      if (!filePath) {
        throw new Error('Invalid file URL');
      }

      const fileRef = this.bucket.file(filePath);
      const [signedUrl] = await fileRef.getSignedUrl({
        action: 'read',
        expires: Date.now() + expiresIn * 1000,
      });

      return signedUrl;
    } catch (error) {
      logger.error('Error generating signed URL:', error);
      throw new Error(`Failed to generate signed URL: ${error.message}`);
    }
  }

  /**
   * Validate file before upload
   * @param {Object} file - File object
   */
  validateFile(file) {
    if (!file) {
      throw new Error('No file provided');
    }

    // Check file size
    if (file.size > FILE_LIMITS.MAX_FILE_SIZE) {
      throw new Error(`File size exceeds maximum limit of ${FILE_LIMITS.MAX_FILE_SIZE / 1024 / 1024}MB`);
    }

    // Check file type
    const allowedTypes = [
      ...FILE_LIMITS.ALLOWED_IMAGE_TYPES,
      ...FILE_LIMITS.ALLOWED_DOCUMENT_TYPES,
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      throw new Error(`File type ${file.mimetype} is not allowed`);
    }
  }

  /**
   * Extract file path from Firebase Storage URL
   * @param {string} fileUrl - Firebase Storage URL
   * @returns {string|null} File path or null if invalid
   */
  extractFilePathFromUrl(fileUrl) {
    try {
      const url = new URL(fileUrl);
      const bucketName = this.bucket.name;
      
      if (url.hostname === 'storage.googleapis.com' && url.pathname.includes(bucketName)) {
        // Remove bucket name from path
        return url.pathname.replace(`/${bucketName}/`, '');
      }
      
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Save file locally (for temporary processing)
   * @param {Object} file - File object from multer
   * @param {string} destination - Local destination path
   * @returns {Promise<string>} Local file path
   */
  async saveLocally(file, destination) {
    try {
      // Ensure directory exists
      const dir = path.dirname(destination);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Write file
      fs.writeFileSync(destination, file.buffer);
      
      logger.info(`File saved locally: ${destination}`);
      return destination;
    } catch (error) {
      logger.error('Error saving file locally:', error);
      throw new Error(`Failed to save file locally: ${error.message}`);
    }
  }

  /**
   * Delete local file
   * @param {string} filePath - Local file path
   * @returns {Promise<boolean>} Success status
   */
  async deleteLocalFile(filePath) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        logger.info(`Local file deleted: ${filePath}`);
      }
      return true;
    } catch (error) {
      logger.error('Error deleting local file:', error);
      throw new Error(`Failed to delete local file: ${error.message}`);
    }
  }

  /**
   * Get file info from local file
   * @param {string} filePath - Local file path
   * @returns {Object} File information
   */
  getLocalFileInfo(filePath) {
    try {
      const stats = fs.statSync(filePath);
      return {
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime,
        isFile: stats.isFile(),
        extension: path.extname(filePath),
      };
    } catch (error) {
      logger.error('Error getting local file info:', error);
      throw new Error(`Failed to get file info: ${error.message}`);
    }
  }
}

module.exports = new FileService();