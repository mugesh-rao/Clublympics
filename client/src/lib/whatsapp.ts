import { delay, messageQueue } from "./queue";

const API_KEY = "";

export interface SendMessageOptions {
  /** Number of retry attempts when the API fails (default: 1 retry) */
  retryAttempts?: number;
  /** Delay between retries in milliseconds (default: 5000ms) */
  retryDelayMs?: number;
}

const DEFAULT_RETRY_ATTEMPTS = 1;
const DEFAULT_RETRY_DELAY = 5000;

const executeSendMessage = async (to: string, text: string) => {
  const response = await fetch("https://wasenderapi.com/api/send-message", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ to, text }),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(
      `Failed to send WhatsApp message (${response.status}): ${errorBody || response.statusText}`,
    );
  }

  return response.json();
};

export const sendMessage = async (
  to: string,
  text: string,
  options: SendMessageOptions = {},
) => {
  const retryAttempts = options.retryAttempts ?? DEFAULT_RETRY_ATTEMPTS;
  const retryDelayMs = options.retryDelayMs ?? DEFAULT_RETRY_DELAY;

  return messageQueue.enqueue(async () => {
    let attempt = 0;
    let lastError: unknown;

    while (attempt <= retryAttempts) {
      try {
        return await executeSendMessage(to, text);
      } catch (error) {
        lastError = error;
        attempt += 1;

        if (attempt > retryAttempts) {
          throw lastError instanceof Error
            ? lastError
            : new Error("Failed to send WhatsApp message");
        }

        await delay(retryDelayMs);
      }
    }

    throw lastError instanceof Error
      ? lastError
      : new Error("Failed to send WhatsApp message");
  });
};


export const connectWhatsAppSession = async (_whatsappSession: string) => {
  const response = await fetch(
    `https://wasenderapi.com/api/whatsapp-sessions/InteriorOs/connect`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`, // Replace with your actual API key
        "Content-Type": "application/json",
      },
    }
    
  );

  if (!response.ok) {
    throw new Error("Failed to connect WhatsApp session");
  }
console.log(response.json());
  return response.json();
};

export const getWhatsAppSessionQRCode = async (_whatsappSession: string) => {
  const response = await fetch(
    `https://wasenderapi.com/api/whatsapp-sessions/InteriorOs/qrcode`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${API_KEY}`, // Replace with your actual API key
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to get QR code");
  }

  return response.json();
};

export const deleteWhatsAppSession = async (_whatsappSession: string) => {
  const response = await fetch(
    `https://wasenderapi.com/api/whatsapp-sessions/InteriorOs`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${API_KEY}`, // Replace with your actual API key
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete WhatsApp session");
  }

  return response.json();
};

export const disconnectWhatsAppSession = async (_whatsappSession: string) => {
  const response = await fetch(
    `https://wasenderapi.com/api/whatsapp-sessions/InteriorOs/disconnect`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`, // Replace with your actual API key
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to disconnect WhatsApp session");
  }

  return response.json();
};

export const getWhatsAppSessionStatus = async () => {
  const response = await fetch("https://wasenderapi.com/api/status", {
    method: "GET",
    headers: {
        Authorization: `Bearer ${API_KEY}`, // Replace with your actual API key
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to get WhatsApp session status");
  }

  return response.json();
};
