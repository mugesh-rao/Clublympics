const logger = require('../utils/logger');

// Simple in-memory queue (should be replaced with Redis in production)
class MessageQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
    this.rateLimitDelay = 1000; // 1 second between messages
  }

  async enqueue(message) {
    this.queue.push(message);
    if (!this.processing) {
      await this.processQueue();
    }
  }

  async processQueue() {
    if (this.queue.length === 0) {
      this.processing = false;
      return;
    }

    this.processing = true;
    const message = this.queue.shift();

    try {
      await this.sendMessage(message);
      logger.info(`WhatsApp message sent to ${message.to}`);
    } catch (error) {
      logger.error(`WhatsApp message failed for ${message.to}:`, error);
      
      // Retry logic (max 3 attempts)
      if (!message.attempts) message.attempts = 0;
      message.attempts++;
      
      if (message.attempts < 3) {
        this.queue.unshift(message); // Requeue at front
        logger.info(`Retrying message to ${message.to} (attempt ${message.attempts})`);
      }
    }

    // Rate limiting
    setTimeout(() => {
      this.processQueue();
    }, this.rateLimitDelay);
  }

  async sendMessage(message) {
    const { to, text, apiKey } = message;

    const response = await fetch('https://wasenderapi.com/api/send-message', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ to, text }),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      throw new Error(`WhatsApp API error (${response.status}): ${errorBody || response.statusText}`);
    }

    return response.json();
  }
}

const messageQueue = new MessageQueue();

/**
 * Send WhatsApp message via queue
 * @param {string} to - Phone number with country code
 * @param {string} text - Message text
 */
async function sendWhatsAppMessage(to, text) {
  try {
    const apiKey = process.env.WHATSAPP_API_KEY;
    
    if (!apiKey) {
      throw new Error('WHATSAPP_API_KEY not configured');
    }

    await messageQueue.enqueue({
      to,
      text,
      apiKey,
      timestamp: new Date(),
    });

    return { success: true, message: 'Message queued successfully' };
  } catch (error) {
    logger.error('WhatsApp send error:', error);
    throw error;
  }
}

/**
 * Send OTP via WhatsApp
 * @param {string} phoneNumber - Phone number with country code
 * @param {string} otp - One-time password
 */
async function sendOTP(phoneNumber, otp) {
  const message = `Your Clublympics verification code is: ${otp}. This code expires in 10 minutes. Do not share this code with anyone.`;
  return sendWhatsAppMessage(phoneNumber, message);
}

/**
 * Send event reminder
 * @param {string} phoneNumber - Phone number
 * @param {Object} eventData - Event details
 */
async function sendEventReminder(phoneNumber, eventData) {
  const message = `🏃 Event Reminder: ${eventData.name} starts on ${eventData.date} at ${eventData.time}. Location: ${eventData.venue}. Good luck!`;
  return sendWhatsAppMessage(phoneNumber, message);
}

/**
 * Send race result notification
 * @param {string} phoneNumber - Phone number
 * @param {Object} resultData - Result details
 */
async function sendResultNotification(phoneNumber, resultData) {
  const message = `🏆 Results Published! Your time: ${resultData.time}. Position: ${resultData.position}. View full results at clublympics.com/results`;
  return sendWhatsAppMessage(phoneNumber, message);
}

/**
 * Send bulk messages (for announcements)
 * @param {Array} recipients - Array of { phoneNumber, message }
 */
async function sendBulkMessages(recipients) {
  try {
    logger.info(`Queuing ${recipients.length} WhatsApp messages`);
    
    const promises = recipients.map(({ phoneNumber, message }) => {
      return sendWhatsAppMessage(phoneNumber, message);
    });

    await Promise.all(promises);
    
    return {
      success: true,
      queued: recipients.length,
      message: 'All messages queued successfully'
    };
  } catch (error) {
    logger.error('Bulk message error:', error);
    throw error;
  }
}

/**
 * Get queue statistics
 */
function getQueueStats() {
  return {
    queueLength: messageQueue.queue.length,
    processing: messageQueue.processing,
    rateLimitDelay: messageQueue.rateLimitDelay,
  };
}

module.exports = {
  sendWhatsAppMessage,
  sendOTP,
  sendEventReminder,
  sendResultNotification,
  sendBulkMessages,
  getQueueStats,
};
