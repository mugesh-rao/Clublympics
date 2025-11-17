const express = require('express');
const router = express.Router();
const multer = require('multer');
const { processExcelAndCreateProfiles, generateExcelTemplate } = require('../services/excelProcessingService');
const { processResultFile } = require('../services/resultProcessingService');
const logger = require('../utils/logger');

// Configure multer for file upload
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv'
    ];
    
    if (allowedTypes.includes(file.mimetype) || file.originalname.match(/\.(xlsx|xls|csv)$/)) {
      cb(null, true);
    } else {
      cb(new Error('Only Excel and CSV files are allowed'));
    }
  }
});

/**
 * POST /api/upload/participants
 * Upload Excel/CSV to create user profiles
 */
router.post('/participants', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    const { eventId, eventName, eventDate, eventTime, eventVenue, eventCity } = req.body;

    const eventData = eventId ? {
      id: eventId,
      name: eventName || 'Clublympics Event',
      date: eventDate,
      time: eventTime,
      venue: eventVenue,
      city: eventCity
    } : null;

    const results = await processExcelAndCreateProfiles(req.file, eventData);

    res.json({
      success: true,
      message: 'Participant upload processed',
      data: results
    });

  } catch (error) {
    logger.error('Participant upload error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/upload/results
 * Upload race results
 */
router.post('/results', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    const { eventId, eventName, eventDate } = req.body;

    if (!eventId) {
      return res.status(400).json({
        success: false,
        error: 'Event ID is required'
      });
    }

    const eventData = {
      id: eventId,
      name: eventName || 'Race Event',
      date: eventDate || new Date().toLocaleDateString()
    };

    const results = await processResultFile(req.file, eventId, eventData);

    res.json({
      success: true,
      message: 'Results processed successfully',
      data: results
    });

  } catch (error) {
    logger.error('Result upload error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/upload/template
 * Download Excel template for participants
 */
router.get('/template', (req, res) => {
  try {
    const buffer = generateExcelTemplate();

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=participants-template.xlsx');
    res.send(buffer);

  } catch (error) {
    logger.error('Template generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
