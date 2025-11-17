const XLSX = require('xlsx');
const logger = require('./logger');
const { FILE_LIMITS } = require('../config/constants');
const fs = require('fs');
const path = require('path');

/**
 * Excel service for processing Excel files and data import/export
 */
class ExcelService {
  /**
   * Parse Excel file and convert to JSON
   * @param {Buffer} buffer - Excel file buffer
   * @param {Object} options - Parsing options
   * @returns {Promise<Array>} Parsed data as JSON array
   */
  async parseExcelFile(buffer, options = {}) {
    try {
      // Read workbook from buffer
      const workbook = XLSX.read(buffer, { 
        type: 'buffer',
        cellDates: true,
        dateNF: 'yyyy-mm-dd',
      });

      // Get first worksheet name or specified sheet
      const sheetName = options.sheetName || workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      if (!worksheet) {
        throw new Error(`Worksheet '${sheetName}' not found`);
      }

      // Convert worksheet to JSON
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: options.header || 1, // 1 = array of arrays, 'A' = object with column headers
        range: options.range,
        defval: options.defval || '',
        blankrows: options.blankrows !== false,
      });

      logger.info(`Excel file parsed successfully: ${jsonData.length} rows from sheet '${sheetName}'`);
      return jsonData;
    } catch (error) {
      logger.error('Error parsing Excel file:', error);
      throw new Error(`Failed to parse Excel file: ${error.message}`);
    }
  }

  /**
   * Parse user registration data from Excel file
   * @param {Buffer} buffer - Excel file buffer
   * @returns {Promise<Array>} Array of user objects
   */
  async parseUserRegistrationData(buffer) {
    try {
      const rawData = await this.parseExcelFile(buffer, { header: 1 });
      
      // Skip header row and process data
      const users = [];
      const headers = rawData[0] || [];
      
      // Find column indices
      const nameIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('name') || 
        h.toString().toLowerCase().includes('participant')
      );
      const emailIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('email')
      );
      const phoneIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('phone') || 
        h.toString().toLowerCase().includes('mobile')
      );
      const clubIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('club')
      );
      const dobIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('dob') || 
        h.toString().toLowerCase().includes('birth')
      );

      // Process data rows
      for (let i = 1; i < rawData.length; i++) {
        const row = rawData[i];
        if (!row || row.length === 0) continue;

        const user = {
          name: row[nameIndex] || '',
          email: row[emailIndex] || '',
          phone: row[phoneIndex] || '',
          club: row[clubIndex] || '',
          dateOfBirth: row[dobIndex] ? new Date(row[dobIndex]) : null,
        };

        // Validate required fields
        if (user.name && user.email) {
          users.push(user);
        }
      }

      logger.info(`Processed ${users.length} valid user registrations`);
      return users;
    } catch (error) {
      logger.error('Error parsing user registration data:', error);
      throw new Error(`Failed to parse user registration data: ${error.message}`);
    }
  }

  /**
   * Parse race results from Excel file
   * @param {Buffer} buffer - Excel file buffer
   * @returns {Promise<Array>} Array of result objects
   */
  async parseRaceResults(buffer) {
    try {
      const rawData = await this.parseExcelFile(buffer, { header: 1 });
      
      const results = [];
      const headers = rawData[0] || [];
      
      // Find column indices
      const nameIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('name') || 
        h.toString().toLowerCase().includes('participant')
      );
      const clubIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('club')
      );
      const timeIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('time') || 
        h.toString().toLowerCase().includes('duration')
      );
      const positionIndex = headers.findIndex(h => 
        h.toString().toLowerCase().includes('position') || 
        h.toString().toLowerCase().includes('rank')
      );

      // Process data rows
      for (let i = 1; i < rawData.length; i++) {
        const row = rawData[i];
        if (!row || row.length === 0) continue;

        const result = {
          userName: row[nameIndex] || '',
          clubName: row[clubIndex] || '',
          totalTime: row[timeIndex] || '',
          position: parseInt(row[positionIndex]) || 0,
        };

        // Validate required fields
        if (result.userName && result.totalTime) {
          results.push(result);
        }
      }

      logger.info(`Processed ${results.length} race results`);
      return results;
    } catch (error) {
      logger.error('Error parsing race results:', error);
      throw new Error(`Failed to parse race results: ${error.message}`);
    }
  }

  /**
   * Create Excel file from JSON data
   * @param {Array} data - Data to export
   * @param {Object} options - Export options
   * @returns {Promise<Buffer>} Excel file buffer
   */
  async createExcelFile(data, options = {}) {
    try {
      const {
        sheetName = 'Sheet1',
        headers,
        fileName = 'export',
        includeTimestamp = true,
      } = options;

      // Create workbook
      const workbook = XLSX.utils.book_new();

      // Prepare data
      let worksheetData;
      if (headers) {
        // Add headers row
        worksheetData = [headers, ...data];
      } else {
        worksheetData = data;
      }

      // Create worksheet
      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

      // Generate buffer
      const buffer = XLSX.write(workbook, { 
        type: 'buffer',
        bookType: 'xlsx',
      });

      logger.info(`Excel file created: ${data.length} rows in sheet '${sheetName}'`);
      return buffer;
    } catch (error) {
      logger.error('Error creating Excel file:', error);
      throw new Error(`Failed to create Excel file: ${error.message}`);
    }
  }

  /**
   * Export user data to Excel
   * @param {Array} users - Array of user objects
   * @returns {Promise<Buffer>} Excel file buffer
   */
  async exportUserData(users) {
    try {
      const headers = [
        'Name',
        'Email',
        'Phone',
        'Club',
        'Date of Birth',
        'Registration Date',
        'Status',
      ];

      const data = users.map(user => [
        user.name || '',
        user.email || '',
        user.phone || '',
        user.club?.name || '',
        user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : '',
        user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '',
        user.status || 'Active',
      ]);

      return this.createExcelFile(data, {
        sheetName: 'Users',
        headers,
        fileName: 'users_export',
      });
    } catch (error) {
      logger.error('Error exporting user data:', error);
      throw new Error(`Failed to export user data: ${error.message}`);
    }
  }

  /**
   * Export race results to Excel
   * @param {Array} results - Array of result objects
   * @returns {Promise<Buffer>} Excel file buffer
   */
  async exportRaceResults(results) {
    try {
      const headers = [
        'Position',
        'Name',
        'Club',
        'Total Time',
        'Event Name',
        'Event Date',
        'Status',
      ];

      const data = results.map(result => [
        result.position || '',
        result.userName || '',
        result.clubName || '',
        result.totalTime || '',
        result.eventName || '',
        result.eventDate ? new Date(result.eventDate).toLocaleDateString() : '',
        result.status || 'Completed',
      ]);

      return this.createExcelFile(data, {
        sheetName: 'Results',
        headers,
        fileName: 'race_results_export',
      });
    } catch (error) {
      logger.error('Error exporting race results:', error);
      throw new Error(`Failed to export race results: ${error.message}`);
    }
  }

  /**
   * Export leaderboard to Excel
   * @param {Array} leaderboard - Array of leaderboard entries
   * @param {string} type - Type of leaderboard ('individual' or 'club')
   * @returns {Promise<Buffer>} Excel file buffer
   */
  async exportLeaderboard(leaderboard, type = 'individual') {
    try {
      let headers, data;

      if (type === 'club') {
        headers = [
          'Rank',
          'Club Name',
          'City',
          'Total Points',
          'Members Count',
          'Events Participated',
        ];

        data = leaderboard.map(entry => [
          entry.rank || '',
          entry.clubName || '',
          entry.city || '',
          entry.totalPoints || 0,
          entry.membersCount || 0,
          entry.eventsParticipated || 0,
        ]);
      } else {
        headers = [
          'Rank',
          'Name',
          'Club',
          'City',
          'Total Points',
          'Events Participated',
          'Best Position',
        ];

        data = leaderboard.map(entry => [
          entry.rank || '',
          entry.userName || '',
          entry.clubName || '',
          entry.city || '',
          entry.totalPoints || 0,
          entry.eventsParticipated || 0,
          entry.bestPosition || '',
        ]);
      }

      return this.createExcelFile(data, {
        sheetName: `${type.charAt(0).toUpperCase() + type.slice(1)} Leaderboard`,
        headers,
        fileName: `${type}_leaderboard_export`,
      });
    } catch (error) {
      logger.error('Error exporting leaderboard:', error);
      throw new Error(`Failed to export leaderboard: ${error.message}`);
    }
  }

  /**
   * Validate Excel file format
   * @param {Object} file - File object
   * @returns {boolean} True if valid
   */
  validateExcelFile(file) {
    try {
      // Check file size
      if (file.size > FILE_LIMITS.MAX_FILE_SIZE) {
        throw new Error(`File size exceeds maximum limit of ${FILE_LIMITS.MAX_FILE_SIZE / 1024 / 1024}MB`);
      }

      // Check file type
      const allowedTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      ];

      if (!allowedTypes.includes(file.mimetype)) {
        throw new Error(`File type ${file.mimetype} is not allowed`);
      }

      return true;
    } catch (error) {
      logger.error('Excel file validation failed:', error);
      throw error;
    }
  }

  /**
   * Save Excel file locally (for temporary processing)
   * @param {Buffer} buffer - Excel file buffer
   * @param {string} fileName - File name
   * @returns {Promise<string>} Local file path
   */
  async saveExcelFileLocally(buffer, fileName) {
    try {
      const uploadsDir = path.join(__dirname, '../uploads');
      
      // Ensure uploads directory exists
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const filePath = path.join(uploadsDir, fileName);
      fs.writeFileSync(filePath, buffer);

      logger.info(`Excel file saved locally: ${filePath}`);
      return filePath;
    } catch (error) {
      logger.error('Error saving Excel file locally:', error);
      throw new Error(`Failed to save Excel file locally: ${error.message}`);
    }
  }

  /**
   * Delete local Excel file
   * @param {string} filePath - Local file path
   * @returns {Promise<boolean>} Success status
   */
  async deleteLocalExcelFile(filePath) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        logger.info(`Local Excel file deleted: ${filePath}`);
      }
      return true;
    } catch (error) {
      logger.error('Error deleting local Excel file:', error);
      throw new Error(`Failed to delete local Excel file: ${error.message}`);
    }
  }
}

module.exports = new ExcelService();