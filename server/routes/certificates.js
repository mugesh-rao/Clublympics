const express = require('express');
const router = express.Router();
const { generateCertificate, saveCertificate } = require('../services/certificateService');
const logger = require('../utils/logger');

/**
 * POST /api/certificates/generate
 * Generate certificate for a result
 */
router.post('/generate', async (req, res) => {
  try {
    const resultData = req.body;

    if (!resultData.athleteName || !resultData.eventName) {
      return res.status(400).json({
        success: false,
        error: 'Athlete name and event name are required'
      });
    }

    const certificate = await generateCertificate(resultData);

    res.json({
      success: true,
      message: 'Certificate generated successfully',
      data: {
        certificateId: certificate.certificateId,
        athleteName: certificate.athleteName
      }
    });

  } catch (error) {
    logger.error('Certificate generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/certificates/:certificateId/pdf
 * Download certificate as PDF
 */
router.get('/:certificateId/pdf', async (req, res) => {
  try {
    const { certificateId } = req.params;

    // TODO: Fetch certificate data from database
    // For now, return error
    res.status(404).json({
      success: false,
      error: 'Certificate not found'
    });

  } catch (error) {
    logger.error('Certificate download error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/certificates/:certificateId/png
 * Download certificate as PNG
 */
router.get('/:certificateId/png', async (req, res) => {
  try {
    const { certificateId } = req.params;

    // TODO: Fetch certificate data from database
    res.status(404).json({
      success: false,
      error: 'Certificate not found'
    });

  } catch (error) {
    logger.error('Certificate download error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
