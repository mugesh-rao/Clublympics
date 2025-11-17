const pdf = require("html-pdf");
const logger = require('./logger');
const fileService = require('./fileService');
const path = require('path');

/**
 * PDF service for generating certificates and other PDF documents
 */
class PdfService {
  /**
   * Generate certificate PDF
   * @param {Object} data - Certificate data
   * @param {string} data.userName - Participant name
   * @param {string} data.eventName - Event name
   * @param {number} data.position - Position/rank
   * @param {Date} data.date - Event date
   * @param {string} data.city - Event city
   * @param {string} data.totalTime - Completion time
   * @param {string} data.certificateType - Type of certificate
   * @returns {Promise<Buffer>} PDF buffer
   */
  async generateCertificate(data) {
    try {
      // Generate HTML content
      const htmlContent = this.generateCertificateHTML(data);

      // PDF options for html-pdf
      const options = {
        format: 'A4',
        border: {
          top: '20px',
          right: '20px',
          bottom: '20px',
          left: '20px'
        },
        type: 'pdf',
        quality: '75'
      };

      // Generate PDF using html-pdf
      return new Promise((resolve, reject) => {
        pdf.create(htmlContent, options).toBuffer((err, buffer) => {
          if (err) {
            logger.error('Error generating certificate:', err);
            reject(new Error(`Failed to generate certificate: ${err.message}`));
          } else {
            logger.info(`Certificate generated for ${data.userName}`);
            resolve(buffer);
          }
        });
      });
    } catch (error) {
      logger.error('Error generating certificate:', error);
      throw new Error(`Failed to generate certificate: ${error.message}`);
    }
  }

  /**
   * Generate and upload certificate to Firebase Storage
   * @param {Object} data - Certificate data
   * @returns {Promise<string>} Public URL of uploaded certificate
   */
  async generateAndUploadCertificate(data) {
    try {
      // Generate PDF buffer
      const pdfBuffer = await this.generateCertificate(data);

      // Create file object for upload
      const fileName = `certificates/${data.eventName.replace(/\s+/g, '_')}_${data.userName.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
      
      const file = {
        buffer: pdfBuffer,
        mimetype: 'application/pdf',
        originalname: `${data.userName}_certificate.pdf`,
      };

      // Upload to Firebase Storage
      const certificateUrl = await fileService.uploadToFirebase(file, fileName);

      logger.info(`Certificate uploaded: ${certificateUrl}`);
      return certificateUrl;
    } catch (error) {
      logger.error('Error generating and uploading certificate:', error);
      throw new Error(`Failed to generate and upload certificate: ${error.message}`);
    }
  }

  /**
   * Generate HTML content for certificate
   * @param {Object} data - Certificate data
   * @returns {string} HTML content
   */
  generateCertificateHTML(data) {
    const certificateType = data.certificateType || 'participation';
    const title = this.getCertificateTitle(certificateType);
    const badgeColor = this.getBadgeColor(certificateType);

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Clublympics Certificate</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Open+Sans:wght@400;600&display=swap');
          
          body {
            margin: 0;
            padding: 0;
            font-family: 'Open Sans', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          
          .certificate {
            width: 800px;
            height: 600px;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            position: relative;
            overflow: hidden;
            padding: 40px;
            box-sizing: border-box;
          }
          
          .certificate::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 10px;
            background: linear-gradient(90deg, #667eea, #764ba2);
          }
          
          .certificate::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 10px;
            background: linear-gradient(90deg, #667eea, #764ba2);
          }
          
          .header {
            text-align: center;
            margin-bottom: 30px;
          }
          
          .logo {
            font-size: 32px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
            font-family: 'Playfair Display', serif;
          }
          
          .title {
            font-size: 48px;
            font-weight: bold;
            color: #333;
            margin: 20px 0;
            font-family: 'Playfair Display', serif;
          }
          
          .subtitle {
            font-size: 18px;
            color: #666;
            margin-bottom: 40px;
          }
          
          .content {
            text-align: center;
            margin: 40px 0;
          }
          
          .recipient {
            font-size: 36px;
            font-weight: 600;
            color: #333;
            margin: 20px 0;
            padding: 10px;
            border-bottom: 3px solid #667eea;
            display: inline-block;
          }
          
          .description {
            font-size: 16px;
            color: #555;
            line-height: 1.6;
            margin: 30px 0;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .event-details {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin: 30px 0;
            display: flex;
            justify-content: space-around;
          }
          
          .detail-item {
            text-align: center;
          }
          
          .detail-label {
            font-size: 12px;
            color: #888;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .detail-value {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-top: 5px;
          }
          
          .badge {
            display: inline-block;
            padding: 10px 20px;
            background: ${badgeColor};
            color: white;
            border-radius: 50px;
            font-weight: 600;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 20px 0;
          }
          
          .footer {
            position: absolute;
            bottom: 40px;
            left: 40px;
            right: 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .signature {
            text-align: center;
          }
          
          .signature-line {
            width: 200px;
            height: 1px;
            background: #ccc;
            margin: 10px 0;
          }
          
          .signature-text {
            font-size: 12px;
            color: #888;
          }
          
          .date {
            font-size: 14px;
            color: #666;
          }
          
          .seal {
            position: absolute;
            bottom: 60px;
            right: 60px;
            width: 100px;
            height: 100px;
            border: 3px solid #667eea;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            color: #667eea;
            font-weight: bold;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="header">
            <div class="logo">CLYMPICS</div>
            <div class="title">${title}</div>
            <div class="subtitle">This is to certify that</div>
          </div>
          
          <div class="content">
            <div class="recipient">${data.userName}</div>
            <div class="description">
              has successfully participated in the ${data.eventName} held in ${data.city} on ${new Date(data.date).toLocaleDateString()}.
              ${data.totalTime ? `Completed with a time of ${data.totalTime}.` : ''}
              ${data.position ? `Achieved position #${data.position}.` : ''}
            </div>
            
            <div class="badge">${certificateType.toUpperCase()}</div>
            
            <div class="event-details">
              <div class="detail-item">
                <div class="detail-label">Event</div>
                <div class="detail-value">${data.eventName}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Date</div>
                <div class="detail-value">${new Date(data.date).toLocaleDateString()}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Location</div>
                <div class="detail-value">${data.city}</div>
              </div>
              ${data.position ? `
              <div class="detail-item">
                <div class="detail-label">Position</div>
                <div class="detail-value">#${data.position}</div>
              </div>
              ` : ''}
            </div>
          </div>
          
          <div class="footer">
            <div class="signature">
              <div class="signature-line"></div>
              <div class="signature-text">Event Director</div>
            </div>
            <div class="date">Issued on ${new Date().toLocaleDateString()}</div>
          </div>
          
          <div class="seal">
            CLUBLYMPICS<br>OFFICIAL
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Get certificate title based on type
   * @param {string} type - Certificate type
   * @returns {string} Certificate title
   */
  getCertificateTitle(type) {
    switch (type) {
      case 'winner':
        return 'Certificate of Achievement';
      case 'completion':
        return 'Certificate of Completion';
      default:
        return 'Certificate of Participation';
    }
  }

  /**
   * Get badge color based on certificate type
   * @param {string} type - Certificate type
   * @returns {string} CSS color
   */
  getBadgeColor(type) {
    switch (type) {
      case 'winner':
        return '#28a745'; // Green
      case 'completion':
        return '#007bff'; // Blue
      default:
        return '#6c757d'; // Gray
    }
  }

  /**
   * Generate event report PDF
   * @param {Object} data - Report data
   * @param {Array} data.results - Event results
   * @param {string} data.eventName - Event name
   * @param {Date} data.eventDate - Event date
   * @returns {Promise<Buffer>} PDF buffer
   */
  async generateEventReport(data) {
    try {
      // Generate HTML content
      const htmlContent = this.generateEventReportHTML(data);

      // PDF options for html-pdf
      const options = {
        format: 'A4',
        border: {
          top: '20px',
          right: '20px',
          bottom: '20px',
          left: '20px'
        },
        type: 'pdf',
        quality: '75'
      };

      // Generate PDF using html-pdf
      return new Promise((resolve, reject) => {
        pdf.create(htmlContent, options).toBuffer((err, buffer) => {
          if (err) {
            logger.error('Error generating event report:', err);
            reject(new Error(`Failed to generate event report: ${err.message}`));
          } else {
            logger.info(`Event report generated for ${data.eventName}`);
            resolve(buffer);
          }
        });
      });
    } catch (error) {
      logger.error('Error generating event report:', error);
      throw new Error(`Failed to generate event report: ${error.message}`);
    }
  }

  /**
   * Generate HTML content for event report
   * @param {Object} data - Report data
   * @returns {string} HTML content
   */
  generateEventReportHTML(data) {
    const results = data.results || [];
    
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Event Report - ${data.eventName}</title>
        <style>
          body {
            font-family: 'Open Sans', sans-serif;
            margin: 0;
            padding: 20px;
            background: #f5f5f5;
          }
          
          .report {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          }
          
          .header {
            text-align: center;
            margin-bottom: 40px;
            border-bottom: 2px solid #667eea;
            padding-bottom: 20px;
          }
          
          .title {
            font-size: 32px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
          }
          
          .subtitle {
            font-size: 16px;
            color: #666;
          }
          
          .event-info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
          }
          
          .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
          }
          
          .info-label {
            font-weight: 600;
            color: #333;
          }
          
          .info-value {
            color: #666;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          
          th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
          }
          
          th {
            background: #667eea;
            color: white;
            font-weight: 600;
          }
          
          tr:nth-child(even) {
            background: #f8f9fa;
          }
          
          .footer {
            margin-top: 40px;
            text-align: center;
            color: #888;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="report">
          <div class="header">
            <div class="title">Event Report</div>
            <div class="subtitle">${data.eventName}</div>
          </div>
          
          <div class="event-info">
            <div class="info-row">
              <span class="info-label">Event Date:</span>
              <span class="info-value">${new Date(data.eventDate).toLocaleDateString()}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Total Participants:</span>
              <span class="info-value">${results.length}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Report Generated:</span>
              <span class="info-value">${new Date().toLocaleDateString()}</span>
            </div>
          </div>
          
          <table>
            <thead>
              <tr>
                <th>Position</th>
                <th>Name</th>
                <th>Club</th>
                <th>Total Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${results.map((result, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${result.userName}</td>
                  <td>${result.clubName || 'N/A'}</td>
                  <td>${result.totalTime || 'N/A'}</td>
                  <td>${result.status || 'Completed'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          
          <div class="footer">
            <p>Generated by Clublympics Event Management System</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

module.exports = new PdfService();