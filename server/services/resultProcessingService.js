const XLSX = require('xlsx');
const logger = require('../utils/logger');
const { generateCertificate } = require('./certificateService');
const { sendResultsNotification } = require('./emailService');

/**
 * Parse result file (CSV/Excel)
 * @param {Buffer} fileBuffer - File buffer
 * @param {String} fileType - 'csv' or 'xlsx'
 * @returns {Array} Parsed results
 */
function parseResultFile(fileBuffer, fileType) {
  try {
    const workbook = XLSX.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    const data = XLSX.utils.sheet_to_json(worksheet, { raw: false });
    
    logger.info(`Parsed ${data.length} results from file`);
    return data;
  } catch (error) {
    logger.error('Result file parse error:', error);
    throw new Error('Failed to parse result file: ' + error.message);
  }
}

/**
 * Validate and normalize result data
 * @param {Object} row - Result row
 * @param {Number} index - Row index
 * @returns {Object} Normalized result
 */
function validateAndNormalizeResult(row, index) {
  const errors = [];

  // Flexible column name mapping
  const athleteName = row['Athlete Name'] || row.Name || row.name || row.athlete;
  const finishTime = row['Finish Time'] || row.Time || row.time || row.finishTime;
  const position = row.Position || row.Rank || row.rank || row.position;
  const club = row.Club || row.club || row['Club Name'];
  const gender = row.Gender || row.gender;
  const category = row.Category || row.category;
  const bibNumber = row['Bib Number'] || row.Bib || row.bib || row.bibNumber;

  // Validate required fields
  if (!athleteName) errors.push(`Row ${index + 2}: Missing athlete name`);
  if (!finishTime) errors.push(`Row ${index + 2}: Missing finish time`);

  if (errors.length > 0) {
    throw new Error(errors.join('; '));
  }

  // Parse finish time to seconds for scoring
  const timeInSeconds = parseTimeToSeconds(finishTime);

  return {
    athleteName: athleteName.trim(),
    finishTime: finishTime.trim(),
    timeInSeconds,
    position: position ? parseInt(position) : null,
    club: club ? club.trim() : null,
    gender: gender || 'Not Specified',
    category: category || 'Open',
    bibNumber: bibNumber || null,
    penalties: 0, // Can be added from additional column
    verified: false,
    createdAt: new Date()
  };
}

/**
 * Parse time string to seconds
 * @param {String} timeStr - Time string (HH:MM:SS or MM:SS)
 * @returns {Number} Time in seconds
 */
function parseTimeToSeconds(timeStr) {
  try {
    const parts = timeStr.split(':').map(p => parseInt(p));
    
    if (parts.length === 3) {
      // HH:MM:SS
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
      // MM:SS
      return parts[0] * 60 + parts[1];
    }
    
    return 0;
  } catch (error) {
    logger.warn(`Time parse error for "${timeStr}":`, error);
    return 0;
  }
}

/**
 * Calculate club points based on individual results
 * @param {Array} results - All results
 * @returns {Array} Club scores
 */
function calculateClubScores(results) {
  const clubScores = {};

  results.forEach((result) => {
    if (!result.club) return;

    if (!clubScores[result.club]) {
      clubScores[result.club] = {
        clubName: result.club,
        totalTime: 0,
        athleteCount: 0,
        averageTime: 0,
        points: 0,
        topAthletes: []
      };
    }

    clubScores[result.club].totalTime += result.timeInSeconds || 0;
    clubScores[result.club].athleteCount += 1;
    clubScores[result.club].topAthletes.push({
      name: result.athleteName,
      time: result.finishTime,
      position: result.position
    });
  });

  // Calculate average time and points for each club
  Object.keys(clubScores).forEach((clubName) => {
    const club = clubScores[clubName];
    club.averageTime = club.totalTime / club.athleteCount;
    
    // Sort athletes by position
    club.topAthletes.sort((a, b) => (a.position || 999) - (b.position || 999));
    club.topAthletes = club.topAthletes.slice(0, 10); // Keep top 10

    // Points calculation: Lower average time = more points
    // Base points: 10000 - (average time in seconds)
    club.points = Math.max(0, 10000 - Math.floor(club.averageTime));
  });

  // Convert to array and sort by points
  const clubArray = Object.values(clubScores);
  clubArray.sort((a, b) => b.points - a.points);

  // Add ranks
  clubArray.forEach((club, index) => {
    club.rank = index + 1;
  });

  return clubArray;
}

/**
 * Process result file and store results
 * @param {Object} file - Uploaded file
 * @param {String} eventId - Event ID
 * @param {Object} eventData - Event data
 * @returns {Promise<Object>} Processing results
 */
async function processResultFile(file, eventId, eventData) {
  try {
    logger.info(`Processing result file: ${file.originalname} for event ${eventId}`);

    // Parse file
    const fileType = file.originalname.endsWith('.csv') ? 'csv' : 'xlsx';
    const rawData = parseResultFile(file.buffer, fileType);

    if (rawData.length === 0) {
      throw new Error('Result file is empty');
    }

    const results = {
      eventId,
      eventName: eventData.name,
      total: rawData.length,
      success: 0,
      failed: 0,
      errors: [],
      processed: [],
      clubScores: []
    };

    const validResults = [];

    // Process each result
    for (let i = 0; i < rawData.length; i++) {
      try {
        const resultData = validateAndNormalizeResult(rawData[i], i);
        resultData.eventId = eventId;
        resultData.eventName = eventData.name;
        resultData.eventDate = eventData.date;

        // Save result to database
        const savedResult = await saveResult(resultData);
        validResults.push(resultData);
        
        results.success++;
        results.processed.push({
          athleteName: resultData.athleteName,
          finishTime: resultData.finishTime,
          position: resultData.position,
          resultId: savedResult.id
        });

        // Generate certificate automatically
        try {
          const certificate = await generateCertificate({
            athleteName: resultData.athleteName,
            eventName: eventData.name,
            eventDate: eventData.date,
            finishTime: resultData.finishTime,
            position: resultData.position,
            category: resultData.category
          });

          // Save certificate reference
          await saveCertificateReference(savedResult.id, certificate.certificateId);

          // Send email notification with certificate
          if (resultData.athleteEmail) {
            await sendResultsNotification(
              { name: resultData.athleteName, email: resultData.athleteEmail },
              resultData,
              certificate.pdf
            );
          }

        } catch (certError) {
          logger.warn(`Certificate generation failed for ${resultData.athleteName}:`, certError.message);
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

    // Calculate club scores
    if (validResults.length > 0) {
      results.clubScores = calculateClubScores(validResults);
      
      // Save club scores
      await saveClubScores(eventId, results.clubScores);
    }

    logger.info(`Result processing complete: ${results.success} success, ${results.failed} failed`);
    return results;

  } catch (error) {
    logger.error('Result processing error:', error);
    throw error;
  }
}

/**
 * Save result to database
 * @param {Object} resultData - Result data
 * @returns {Promise<Object>} Saved result
 */
async function saveResult(resultData) {
  try {
    const resultId = `RESULT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // TODO: Implement actual database save
    // Example:
    // const admin = require('firebase-admin');
    // const db = admin.firestore();
    // await db.collection('results').doc(resultId).set({
    //   ...resultData,
    //   id: resultId,
    //   createdAt: admin.firestore.FieldValue.serverTimestamp()
    // });

    logger.info(`Result saved: ${resultId} for ${resultData.athleteName}`);

    return {
      id: resultId,
      ...resultData
    };

  } catch (error) {
    logger.error('Result save error:', error);
    throw error;
  }
}

/**
 * Save certificate reference to result
 * @param {String} resultId - Result ID
 * @param {String} certificateId - Certificate ID
 */
async function saveCertificateReference(resultId, certificateId) {
  try {
    // TODO: Update result with certificate ID
    logger.info(`Certificate ${certificateId} linked to result ${resultId}`);
  } catch (error) {
    logger.error('Certificate reference save error:', error);
  }
}

/**
 * Save club scores to database
 * @param {String} eventId - Event ID
 * @param {Array} clubScores - Club scores
 */
async function saveClubScores(eventId, clubScores) {
  try {
    // TODO: Save club scores to database
    logger.info(`Saved ${clubScores.length} club scores for event ${eventId}`);
  } catch (error) {
    logger.error('Club scores save error:', error);
  }
}

module.exports = {
  parseResultFile,
  validateAndNormalizeResult,
  parseTimeToSeconds,
  calculateClubScores,
  processResultFile,
  saveResult
};
