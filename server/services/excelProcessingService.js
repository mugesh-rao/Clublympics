const XLSX = require('xlsx');
const logger = require('../utils/logger');
const { sendRegistrationConfirmation } = require('./emailService');

/**
 * Parse Excel/CSV file and extract user data
 * @param {Buffer} fileBuffer - File buffer
 * @param {String} fileType - 'csv' or 'xlsx'
 * @returns {Array} Parsed user data
 */
function parseExcelFile(fileBuffer, fileType) {
  try {
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(worksheet, { raw: false });
    
    logger.info(`Parsed ${data.length} rows from Excel file`);
    return data;
  } catch (error) {
    logger.error('Excel parse error:', error);
    throw new Error('Failed to parse Excel file: ' + error.message);
  }
}

/**
 * Validate and normalize user data from Excel
 * @param {Object} row - Excel row data
 * @param {Number} rowIndex - Row index for error reporting
 * @returns {Object} Normalized user data
 */
function validateAndNormalizeRow(row, rowIndex) {
  const errors = [];

  // Required fields mapping (flexible column names)
  const nameField = row.name || row.Name || row.NAME || row['Full Name'] || row['Athlete Name'];
  const emailField = row.email || row.Email || row.EMAIL || row['Email Address'];
  const phoneField = row.phone || row.Phone || row.PHONE || row.Mobile || row['Phone Number'];
  const dobField = row.dob || row.DOB || row['Date of Birth'] || row.dateOfBirth;
  const genderField = row.gender || row.Gender || row.GENDER;
  const cityField = row.city || row.City || row.CITY;
  const clubField = row.club || row.Club || row.CLUB || row['Club Name'];

  // Validate required fields
  if (!nameField) errors.push(`Row ${rowIndex + 2}: Missing name`);
  if (!emailField) errors.push(`Row ${rowIndex + 2}: Missing email`);
  if (!phoneField) errors.push(`Row ${rowIndex + 2}: Missing phone`);

  if (errors.length > 0) {
    throw new Error(errors.join('; '));
  }

  // Normalize and return
  return {
    name: nameField.trim(),
    email: emailField.trim().toLowerCase(),
    phone: phoneField.toString().trim(),
    dateOfBirth: dobField || null,
    gender: genderField || 'Not Specified',
    city: cityField || 'Not Specified',
    club: clubField || null,
    registrationSource: 'Excel Upload',
    status: 'active',
    role: 'athlete',
    createdAt: new Date()
  };
}

/**
 * Process Excel file and create user profiles
 * @param {Object} file - Uploaded file object
 * @param {Object} eventData - Event data (optional)
 * @returns {Promise<Object>} Processing results
 */
async function processExcelAndCreateProfiles(file, eventData = null) {
  try {
    logger.info(`Processing Excel file: ${file.originalname}`);

    // Parse file
    const fileType = file.originalname.endsWith('.csv') ? 'csv' : 'xlsx';
    const rawData = parseExcelFile(file.buffer, fileType);

    if (rawData.length === 0) {
      throw new Error('Excel file is empty');
    }

    const results = {
      total: rawData.length,
      success: 0,
      failed: 0,
      errors: [],
      created: []
    };

    // Process each row
    for (let i = 0; i < rawData.length; i++) {
      try {
        const userData = validateAndNormalizeRow(rawData[i], i);

        // Check if user already exists
        const existingUser = await checkUserExists(userData.email);
        
        if (existingUser) {
          results.failed++;
          results.errors.push({
            row: i + 2,
            email: userData.email,
            error: 'User already exists'
          });
          continue;
        }

        // Create user profile
        const createdUser = await createUserProfile(userData);
        results.success++;
        results.created.push({
          email: userData.email,
          name: userData.name,
          userId: createdUser.id
        });

        // Send confirmation email if event data provided
        if (eventData && userData.email) {
          try {
            await sendRegistrationConfirmation(
              { 
                name: userData.name, 
                email: userData.email,
                registrationId: createdUser.id
              },
              eventData
            );
          } catch (emailError) {
            logger.warn(`Email send failed for ${userData.email}:`, emailError.message);
          }
        }

      } catch (rowError) {
        results.failed++;
        results.errors.push({
          row: i + 2,
          error: rowError.message
        });
        logger.error(`Row ${i + 2} processing error:`, rowError);
      }
    }

    logger.info(`Excel processing complete: ${results.success} success, ${results.failed} failed`);
    return results;

  } catch (error) {
    logger.error('Excel processing error:', error);
    throw error;
  }
}

/**
 * Check if user exists by email
 * @param {String} email - User email
 * @returns {Promise<Boolean>} True if exists
 */
async function checkUserExists(email) {
  try {
    // This should query your database (Firebase, MongoDB, etc.)
    // For now, returning false to allow creation
    // TODO: Implement actual database check
    
    // Example Firebase implementation:
    // const admin = require('firebase-admin');
    // const db = admin.firestore();
    // const snapshot = await db.collection('users').where('email', '==', email).limit(1).get();
    // return !snapshot.empty;
    
    return false;
  } catch (error) {
    logger.error('User existence check error:', error);
    return false;
  }
}

/**
 * Create user profile in database
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Created user
 */
async function createUserProfile(userData) {
  try {
    // Generate unique user ID
    const userId = `USER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // This should save to your database (Firebase, MongoDB, etc.)
    // TODO: Implement actual database save
    
    // Example Firebase implementation:
    // const admin = require('firebase-admin');
    // const db = admin.firestore();
    // const userRef = db.collection('users').doc(userId);
    // await userRef.set({
    //   ...userData,
    //   id: userId,
    //   createdAt: admin.firestore.FieldValue.serverTimestamp()
    // });

    logger.info(`User profile created: ${userId} (${userData.email})`);

    return {
      id: userId,
      ...userData
    };

  } catch (error) {
    logger.error('User profile creation error:', error);
    throw error;
  }
}

/**
 * Generate sample Excel template
 * @returns {Buffer} Excel file buffer
 */
function generateExcelTemplate() {
  const templateData = [
    {
      'Full Name': 'John Doe',
      'Email': 'john.doe@example.com',
      'Phone': '+919876543210',
      'Date of Birth': '1990-01-15',
      'Gender': 'Male',
      'City': 'Delhi',
      'Club Name': 'Elite Fitness Warriors'
    },
    {
      'Full Name': 'Jane Smith',
      'Email': 'jane.smith@example.com',
      'Phone': '+919876543211',
      'Date of Birth': '1992-05-20',
      'Gender': 'Female',
      'City': 'Mumbai',
      'Club Name': 'Mumbai Powerhouse'
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(templateData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Participants');

  // Add column widths
  worksheet['!cols'] = [
    { wch: 20 },  // Full Name
    { wch: 25 },  // Email
    { wch: 15 },  // Phone
    { wch: 15 },  // DOB
    { wch: 10 },  // Gender
    { wch: 15 },  // City
    { wch: 25 }   // Club Name
  ];

  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });
  return buffer;
}

module.exports = {
  parseExcelFile,
  validateAndNormalizeRow,
  processExcelAndCreateProfiles,
  checkUserExists,
  createUserProfile,
  generateExcelTemplate
};
