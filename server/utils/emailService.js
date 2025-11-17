const nodemailer = require('nodemailer');
const logger = require('./logger');
const { EMAIL_TEMPLATES } = require('../config/constants');

/**
 * Email service configuration and functions
 */
class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransporter({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Verify connection configuration
    this.transporter.verify((error, success) => {
      if (error) {
        logger.error('Email service configuration error:', error);
      } else {
        logger.info('Email service is ready to send messages');
      }
    });
  }

  /**
   * Send email with basic options
   * @param {Object} options - Email options
   * @param {string} options.to - Recipient email
   * @param {string} options.subject - Email subject
   * @param {string} options.html - HTML content
   * @param {string} options.text - Plain text content (optional)
   */
  async sendEmail(options) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || '',
      };

      const result = await this.transporter.sendMail(mailOptions);
      logger.info(`Email sent successfully to ${options.to}: ${result.messageId}`);
      return result;
    } catch (error) {
      logger.error('Error sending email:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }

  /**
   * Send registration confirmation email
   * @param {Object} data - User and event data
   * @param {string} data.email - User email
   * @param {string} data.userName - User name
   * @param {string} data.eventName - Event name
   * @param {Date} data.eventDate - Event date
   */
  async sendRegistrationConfirmation(data) {
    const html = this.generateRegistrationTemplate(data);
    
    return this.sendEmail({
      to: data.email,
      subject: 'Registration Confirmation - Clublympics',
      html,
    });
  }

  /**
   * Send event reminder email
   * @param {Object} data - Event data
   * @param {string} data.email - User email
   * @param {string} data.userName - User name
   * @param {string} data.eventName - Event name
   * @param {Date} data.eventDate - Event date
   * @param {string} data.eventLocation - Event location
   */
  async sendEventReminder(data) {
    const html = this.generateReminderTemplate(data);
    
    return this.sendEmail({
      to: data.email,
      subject: 'Event Reminder - Clublympics',
      html,
    });
  }

  /**
   * Send result notification email
   * @param {Object} data - Result data
   * @param {string} data.email - User email
   * @param {string} data.userName - User name
   * @param {string} data.eventName - Event name
   * @param {number} data.position - User's position
   * @param {string} data.certificateUrl - Certificate download URL
   */
  async sendResultNotification(data) {
    const html = this.generateResultTemplate(data);
    
    return this.sendEmail({
      to: data.email,
      subject: 'Race Results Available - Clublympics',
      html,
    });
  }

  /**
   * Generate HTML template for registration confirmation
   * @param {Object} data - Template data
   * @returns {string} HTML content
   */
  generateRegistrationTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Registration Confirmation</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 5px; }
          .content { padding: 20px 0; }
          .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 5px; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Registration Confirmed!</h1>
            <p>Clublympics - ${data.eventName}</p>
          </div>
          <div class="content">
            <p>Hi ${data.userName},</p>
            <p>Your registration for <strong>${data.eventName}</strong> has been confirmed!</p>
            <p><strong>Event Date:</strong> ${new Date(data.eventDate).toLocaleDateString()}</p>
            <p>Please arrive at the venue at least 30 minutes before the start time. Don't forget to bring your ID and any required equipment.</p>
            <p>We look forward to seeing you there!</p>
          </div>
          <div class="footer">
            <p>© 2024 Clublympics. All rights reserved.</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Generate HTML template for event reminder
   * @param {Object} data - Template data
   * @returns {string} HTML content
   */
  generateReminderTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Event Reminder</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #fff3cd; padding: 20px; text-align: center; border-radius: 5px; }
          .content { padding: 20px 0; }
          .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 5px; font-size: 12px; }
          .details { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Event Reminder</h1>
            <p>Your event is coming up soon!</p>
          </div>
          <div class="content">
            <p>Hi ${data.userName},</p>
            <p>This is a friendly reminder that you're registered for:</p>
            <div class="details">
              <p><strong>Event:</strong> ${data.eventName}</p>
              <p><strong>Date:</strong> ${new Date(data.eventDate).toLocaleDateString()}</p>
              <p><strong>Location:</strong> ${data.eventLocation}</p>
            </div>
            <p>Please make sure to:</p>
            <ul>
              <li>Arrive at least 30 minutes early</li>
              <li>Bring a valid ID</li>
              <li>Wear appropriate athletic attire</li>
              <li>Stay hydrated</li>
            </ul>
          </div>
          <div class="footer">
            <p>© 2024 Clublympics. All rights reserved.</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Generate HTML template for result notification
   * @param {Object} data - Template data
   * @returns {string} HTML content
   */
  generateResultTemplate(data) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Race Results Available</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #d4edda; padding: 20px; text-align: center; border-radius: 5px; }
          .content { padding: 20px 0; }
          .footer { background: #f8f9fa; padding: 20px; text-align: center; border-radius: 5px; font-size: 12px; }
          .result { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center; }
          .button { display: inline-block; padding: 12px 24px; background: #28a745; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Race Results Are In!</h1>
            <p>Congratulations on completing ${data.eventName}</p>
          </div>
          <div class="content">
            <p>Hi ${data.userName},</p>
            <p>Great job! Your results for <strong>${data.eventName}</strong> are now available.</p>
            <div class="result">
              <h2>Your Position: #${data.position}</h2>
              <p>Congratulations on your achievement!</p>
            </div>
            <p>Your certificate is ready for download:</p>
            <div style="text-align: center;">
              <a href="${data.certificateUrl}" class="button">Download Certificate</a>
            </div>
            <p>Thank you for participating in Clublympics!</p>
          </div>
          <div class="footer">
            <p>© 2024 Clublympics. All rights reserved.</p>
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}

module.exports = new EmailService();