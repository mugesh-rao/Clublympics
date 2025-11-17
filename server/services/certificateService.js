const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

// PNG generation is optional - requires canvas library with native dependencies
let createCanvas = null;
try {
  const canvasLib = require('canvas');
  createCanvas = canvasLib.createCanvas;
} catch (e) {
  logger.warn('Canvas library not available. PNG certificate generation will be disabled.');
}

/**
 * Generate PDF certificate for an athlete
 * @param {Object} data - Certificate data
 * @returns {Promise<Buffer>} PDF buffer
 */
async function generatePDFCertificate(data) {
  const {
    athleteName,
    eventName,
    eventDate,
    finishTime,
    position,
    category,
    certificateId,
    achievement = 'Successfully completed the event'
  } = data;

  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        layout: 'landscape',
        margins: { top: 50, bottom: 50, left: 50, right: 50 }
      });

      const buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(buffers);
        resolve(pdfBuffer);
      });

      // Certificate Border
      doc.rect(30, 30, doc.page.width - 60, doc.page.height - 60)
        .lineWidth(3)
        .strokeColor('#FF6B00')
        .stroke();

      doc.rect(40, 40, doc.page.width - 80, doc.page.height - 80)
        .lineWidth(1)
        .strokeColor('#FF6B00')
        .stroke();

      // Header
      doc.fontSize(40)
        .fillColor('#FF6B00')
        .font('Helvetica-Bold')
        .text('CLUBLYMPICS', 0, 80, { align: 'center' });

      doc.fontSize(20)
        .fillColor('#333333')
        .font('Helvetica')
        .text('CERTIFICATE OF ACHIEVEMENT', 0, 140, { align: 'center' });

      // Decorative line
      doc.moveTo(200, 180)
        .lineTo(doc.page.width - 200, 180)
        .strokeColor('#FF6B00')
        .lineWidth(2)
        .stroke();

      // Main Content
      doc.fontSize(16)
        .fillColor('#666666')
        .font('Helvetica')
        .text('This is to certify that', 0, 220, { align: 'center' });

      doc.fontSize(36)
        .fillColor('#000000')
        .font('Helvetica-Bold')
        .text(athleteName, 0, 260, { align: 'center' });

      doc.fontSize(16)
        .fillColor('#666666')
        .font('Helvetica')
        .text(achievement, 0, 320, { align: 'center' });

      // Event Details
      doc.fontSize(18)
        .fillColor('#000000')
        .font('Helvetica-Bold')
        .text(eventName, 0, 370, { align: 'center' });

      doc.fontSize(14)
        .fillColor('#666666')
        .font('Helvetica')
        .text(`Date: ${eventDate}`, 0, 400, { align: 'center' });

      // Performance Stats
      if (finishTime) {
        doc.fontSize(14)
          .fillColor('#FF6B00')
          .font('Helvetica-Bold')
          .text(`Finish Time: ${finishTime}`, 0, 430, { align: 'center' });
      }

      if (position) {
        doc.fontSize(14)
          .fillColor('#FF6B00')
          .font('Helvetica-Bold')
          .text(`Position: ${position}`, 0, 455, { align: 'center' });
      }

      if (category) {
        doc.fontSize(12)
          .fillColor('#666666')
          .font('Helvetica')
          .text(`Category: ${category}`, 0, 480, { align: 'center' });
      }

      // Footer
      doc.fontSize(10)
        .fillColor('#999999')
        .font('Helvetica')
        .text(`Certificate ID: ${certificateId}`, 0, doc.page.height - 80, { align: 'center' });

      doc.fontSize(10)
        .fillColor('#999999')
        .text('Clublympics - National Fitness Competition', 0, doc.page.height - 60, { align: 'center' });

      doc.end();
    } catch (error) {
      logger.error('PDF Certificate generation error:', error);
      reject(error);
    }
  });
}

/**
 * Generate PNG certificate for an athlete
 * @param {Object} data - Certificate data
 * @returns {Promise<Buffer>} PNG buffer
 */
async function generatePNGCertificate(data) {
  if (!createCanvas) {
    throw new Error('PNG generation not available. Canvas library not installed.');
  }

  const {
    athleteName,
    eventName,
    eventDate,
    finishTime,
    position,
    category,
    certificateId,
    achievement = 'Successfully completed the event'
  } = data;

  try {
    const width = 1200;
    const height = 850;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Border
    ctx.strokeStyle = '#FF6B00';
    ctx.lineWidth = 8;
    ctx.strokeRect(30, 30, width - 60, height - 60);

    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, width - 90, height - 90);

    // Header
    ctx.fillStyle = '#FF6B00';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('CLUBLYMPICS', width / 2, 120);

    ctx.fillStyle = '#333333';
    ctx.font = '28px Arial';
    ctx.fillText('CERTIFICATE OF ACHIEVEMENT', width / 2, 170);

    // Decorative line
    ctx.strokeStyle = '#FF6B00';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(250, 200);
    ctx.lineTo(width - 250, 200);
    ctx.stroke();

    // Main Content
    ctx.fillStyle = '#666666';
    ctx.font = '22px Arial';
    ctx.fillText('This is to certify that', width / 2, 260);

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 48px Arial';
    ctx.fillText(athleteName, width / 2, 330);

    ctx.fillStyle = '#666666';
    ctx.font = '20px Arial';
    ctx.fillText(achievement, width / 2, 390);

    // Event Details
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(eventName, width / 2, 450);

    ctx.fillStyle = '#666666';
    ctx.font = '18px Arial';
    ctx.fillText(`Date: ${eventDate}`, width / 2, 490);

    // Performance Stats
    let yPos = 530;
    if (finishTime) {
      ctx.fillStyle = '#FF6B00';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(`Finish Time: ${finishTime}`, width / 2, yPos);
      yPos += 30;
    }

    if (position) {
      ctx.fillStyle = '#FF6B00';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(`Position: ${position}`, width / 2, yPos);
      yPos += 30;
    }

    if (category) {
      ctx.fillStyle = '#666666';
      ctx.font = '16px Arial';
      ctx.fillText(`Category: ${category}`, width / 2, yPos);
    }

    // Footer
    ctx.fillStyle = '#999999';
    ctx.font = '14px Arial';
    ctx.fillText(`Certificate ID: ${certificateId}`, width / 2, height - 80);
    ctx.fillText('Clublympics - National Fitness Competition', width / 2, height - 50);

    return canvas.toBuffer('image/png');
  } catch (error) {
    logger.error('PNG Certificate generation error:', error);
    throw error;
  }
}

/**
 * Generate certificate (both PDF and PNG)
 * @param {Object} resultData - Result data from race
 * @returns {Promise<Object>} { pdf: Buffer, png: Buffer, certificateId: String }
 */
async function generateCertificate(resultData) {
  try {
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    const certificateData = {
      athleteName: resultData.athleteName,
      eventName: resultData.eventName,
      eventDate: resultData.eventDate || new Date().toLocaleDateString(),
      finishTime: resultData.finishTime || resultData.time,
      position: resultData.position || resultData.rank,
      category: resultData.category || resultData.gender,
      certificateId,
      achievement: resultData.achievement || 'Successfully completed the event'
    };

    // Generate PDF (always available)
    const pdf = await generatePDFCertificate(certificateData);
    
    // Generate PNG if canvas is available
    let png = null;
    if (createCanvas) {
      try {
        png = await generatePNGCertificate(certificateData);
      } catch (pngError) {
        logger.warn(`PNG generation failed: ${pngError.message}. PDF still available.`);
      }
    } else {
      logger.info('PNG generation skipped (canvas not available)');
    }

    logger.info(`Certificate generated for ${certificateData.athleteName}: ${certificateId}`);

    return {
      pdf,
      png,
      certificateId,
      athleteName: certificateData.athleteName
    };
  } catch (error) {
    logger.error('Certificate generation error:', error);
    throw error;
  }
}

/**
 * Save certificate to file system
 * @param {Buffer} buffer - Certificate buffer
 * @param {String} fileName - File name
 * @param {String} format - 'pdf' or 'png'
 * @returns {Promise<String>} File path
 */
async function saveCertificate(buffer, fileName, format) {
  try {
    const uploadsDir = path.join(__dirname, '..', 'uploads', 'certificates');
    
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filePath = path.join(uploadsDir, `${fileName}.${format}`);
    fs.writeFileSync(filePath, buffer);

    logger.info(`Certificate saved: ${filePath}`);
    return filePath;
  } catch (error) {
    logger.error('Certificate save error:', error);
    throw error;
  }
}

module.exports = {
  generateCertificate,
  generatePDFCertificate,
  generatePNGCertificate,
  saveCertificate
};
