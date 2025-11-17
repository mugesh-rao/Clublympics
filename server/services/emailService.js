
const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

// Create reusable transporter with lazy initialization
let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: process.env.EMAIL_PORT || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }
  return transporter;
}

/**
 * Send email
 * @param {Object} options - Email options
 * @returns {Promise}
 */
async function sendEmail(options) {
  const { to, subject, html, text, attachments } = options;

  try {
    const mailOptions = {
      from: `"Clublympics" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>?/gm, ''), // Strip HTML for text version
      attachments
    };

    const info = await getTransporter().sendMail(mailOptions);
    logger.info(`Email sent to ${to}: ${info.messageId}`);
    return info;
  } catch (error) {
    logger.error(`Email send error to ${to}:`, error);
    throw error;
  }
}

/**
 * Send registration confirmation email
 * @param {Object} userData - User data
 * @param {Object} eventData - Event data
 */
async function sendRegistrationConfirmation(userData, eventData) {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #FF6B00 0%, #FF8533 100%); color: white; padding: 30px; text-align: center; }
        .content { background: #f9f9f9; padding: 30px; }
        .button { display: inline-block; background: #FF6B00; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏆 Registration Confirmed!</h1>
        </div>
        <div class="content">
          <h2>Welcome to Clublympics, ${userData.name}!</h2>
          <p>Your registration for <strong>${eventData.name}</strong> has been confirmed.</p>
          
          <h3>Event Details:</h3>
          <ul>
            <li><strong>Event:</strong> ${eventData.name}</li>
            <li><strong>Date:</strong> ${eventData.date}</li>
            <li><strong>Time:</strong> ${eventData.time}</li>
            <li><strong>Venue:</strong> ${eventData.venue}</li>
            <li><strong>City:</strong> ${eventData.city}</li>
          </ul>

          <p><strong>Registration ID:</strong> ${userData.registrationId || 'Will be sent shortly'}</p>

          <a href="https://clublympics.com/athlete/events" class="button">View My Events</a>

          <h3>What's Next?</h3>
          <ol>
            <li>You will receive event reminders before the race</li>
            <li>Download the Clublympics app for race tracking</li>
            <li>Check your dashboard for race updates</li>
            <li>Certificates will be available after the event</li>
          </ol>

          <p>Good luck with your training! 💪</p>
        </div>
        <div class="footer">
          <p>Clublympics - National Fitness Competition</p>
          <p>Questions? Contact us at support@clublympics.com</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: userData.email,
    subject: `Registration Confirmed - ${eventData.name}`,
    html
  });
}

/**
 * Send event reminder email
 * @param {Object} userData - User data
 * @param {Object} eventData - Event data
 * @param {Number} daysBeforeEvent - Days before event
 */
async function sendEventReminder(userData, eventData, daysBeforeEvent = 1) {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #FF6B00 0%, #FF8533 100%); color: white; padding: 30px; text-align: center; }
        .content { background: #f9f9f9; padding: 30px; }
        .highlight { background: #FFF3E0; border-left: 4px solid #FF6B00; padding: 15px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⏰ Event Reminder</h1>
        </div>
        <div class="content">
          <h2>Hi ${userData.name},</h2>
          <p>Your event <strong>${eventData.name}</strong> is ${daysBeforeEvent === 0 ? 'TODAY' : `in ${daysBeforeEvent} day${daysBeforeEvent > 1 ? 's' : ''}`}!</p>
          
          <div class="highlight">
            <h3>📍 Event Details:</h3>
            <p><strong>Date:</strong> ${eventData.date}<br>
            <strong>Time:</strong> ${eventData.time}<br>
            <strong>Venue:</strong> ${eventData.venue}, ${eventData.city}</p>
          </div>

          <h3>Checklist:</h3>
          <ul>
            <li>✅ Valid ID for verification</li>
            <li>✅ Comfortable running shoes</li>
            <li>✅ Water bottle</li>
            <li>✅ Registration confirmation</li>
          </ul>

          <p><strong>Arrive 30 minutes early for check-in!</strong></p>
          
          <p>Good luck! 🏃‍♂️💨</p>
        </div>
        <div class="footer">
          <p>Clublympics - National Fitness Competition</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: userData.email,
    subject: `Reminder: ${eventData.name} - ${daysBeforeEvent === 0 ? 'TODAY!' : `${daysBeforeEvent} days to go!`}`,
    html
  });
}

/**
 * Send results notification email with certificate
 * @param {Object} userData - User data
 * @param {Object} resultData - Result data
 * @param {Buffer} certificatePDF - Certificate PDF buffer (optional)
 */
async function sendResultsNotification(userData, resultData, certificatePDF = null) {
  const attachments = [];
  
  if (certificatePDF) {
    attachments.push({
      filename: `Certificate-${userData.name.replace(/\s+/g, '-')}.pdf`,
      content: certificatePDF,
      contentType: 'application/pdf'
    });
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #FF6B00 0%, #FF8533 100%); color: white; padding: 30px; text-align: center; }
        .content { background: #f9f9f9; padding: 30px; }
        .stats { background: white; border-radius: 10px; padding: 20px; margin: 20px 0; }
        .stat-item { padding: 10px 0; border-bottom: 1px solid #eee; }
        .button { display: inline-block; background: #FF6B00; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🏆 Your Results Are Here!</h1>
        </div>
        <div class="content">
          <h2>Congratulations, ${userData.name}!</h2>
          <p>Your official results for <strong>${resultData.eventName}</strong> are now available.</p>
          
          <div class="stats">
            <h3>Your Performance:</h3>
            <div class="stat-item">
              <strong>Finish Time:</strong> ${resultData.finishTime || resultData.time}
            </div>
            <div class="stat-item">
              <strong>Position:</strong> ${resultData.position || resultData.rank}
            </div>
            ${resultData.category ? `<div class="stat-item"><strong>Category:</strong> ${resultData.category}</div>` : ''}
            ${resultData.points ? `<div class="stat-item"><strong>Points Earned:</strong> ${resultData.points}</div>` : ''}
          </div>

          ${certificatePDF ? '<p>📄 Your certificate is attached to this email!</p>' : ''}

          <a href="https://clublympics.com/athlete/results" class="button">View Full Results</a>

          <p>Share your achievement on social media and tag us @clublympics!</p>
        </div>
        <div class="footer">
          <p>Clublympics - National Fitness Competition</p>
          <p>View leaderboards at clublympics.com/leaderboards</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: userData.email,
    subject: `Results Published - ${resultData.eventName}`,
    html,
    attachments
  });
}

/**
 * Send contact form inquiry notification to admin
 * @param {Object} formData - Contact form data
 */
async function sendContactFormNotification(formData) {
  const { name, email, phone, message, purpose } = formData;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
        .content { background: white; padding: 30px; border-radius: 10px; }
        .field { padding: 10px 0; border-bottom: 1px solid #eee; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="content">
          <h2>New Contact Form Submission</h2>
          
          <div class="field">
            <strong>Name:</strong> ${name}
          </div>
          <div class="field">
            <strong>Email:</strong> ${email}
          </div>
          <div class="field">
            <strong>Phone:</strong> ${phone || 'Not provided'}
          </div>
          <div class="field">
            <strong>Purpose:</strong> ${purpose || 'General Inquiry'}
          </div>
          <div class="field">
            <strong>Message:</strong><br>${message}
          </div>
          
          <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: process.env.ADMIN_EMAIL || 'admin@clublympics.com',
    subject: `New Contact Inquiry from ${name}`,
    html
  });

  // Send auto-reply to user
  const userReply = `
    <!DOCTYPE html>
    <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2>Thank you for contacting Clublympics!</h2>
        <p>Hi ${name},</p>
        <p>We've received your message and will get back to you within 24-48 hours.</p>
        <p>Your inquiry has been logged with the following details:</p>
        <ul>
          <li><strong>Purpose:</strong> ${purpose || 'General Inquiry'}</li>
          <li><strong>Reference ID:</strong> INQ-${Date.now()}</li>
        </ul>
        <p>Best regards,<br>Clublympics Team</p>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: 'We received your message - Clublympics',
    html: userReply
  });
}

module.exports = {
  sendEmail,
  sendRegistrationConfirmation,
  sendEventReminder,
  sendResultsNotification,
  sendContactFormNotification
};
