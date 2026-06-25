export interface TelegramConfig {
  botToken: string;
  chatId: string;
}

export function getTelegramConfig(): TelegramConfig {
  // Load from localStorage or fallback to environment variables
  const botToken = localStorage.getItem('vte_telegram_bot_token') || 
                   (typeof process !== 'undefined' && process?.env ? (process.env.VITE_TELEGRAM_BOT_TOKEN as string) : '') || 
                   (import.meta.env?.VITE_TELEGRAM_BOT_TOKEN as string) || 
                   '';
  const chatId = localStorage.getItem('vte_telegram_chat_id') || 
                 (typeof process !== 'undefined' && process?.env ? (process.env.VITE_TELEGRAM_CHAT_ID as string) : '') || 
                 (import.meta.env?.VITE_TELEGRAM_CHAT_ID as string) || 
                 '';
  return { botToken, chatId };
}

export function saveTelegramConfig(botToken: string, chatId: string): void {
  localStorage.setItem('vte_telegram_bot_token', botToken.trim());
  localStorage.setItem('vte_telegram_chat_id', chatId.trim());
}

export interface TelegramUpdate {
  chatId: string;
  username: string;
  firstName: string;
  text: string;
  date: number;
}

export async function fetchTelegramUpdates(botToken: string): Promise<TelegramUpdate[]> {
  const token = botToken.trim();
  if (!token) {
    throw new Error('Bot token is empty');
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates?timeout=10`);
  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.description || `HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  if (!data.ok) {
    throw new Error(data.description || 'Failed to fetch updates');
  }

  const updates: TelegramUpdate[] = [];
  const results = data.result || [];

  for (const update of results) {
    const message = update.message || update.edited_message || update.channel_post;
    if (message && message.chat) {
      updates.push({
        chatId: String(message.chat.id),
        username: message.chat.username || '',
        firstName: message.chat.first_name || message.chat.title || 'Unknown',
        text: message.text || '',
        date: message.date,
      });
    }
  }

  // Return updates, sorted by date descending (latest first)
  return updates.sort((a, b) => b.date - a.date);
}

export async function sendTelegramMessage(messageText: string): Promise<boolean> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) {
    console.warn('Telegram bot token or chat ID is not configured');
    return false;
  }

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: messageText,
      parse_mode: 'HTML'
    })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.description || `Failed to send Telegram message: ${response.status}`);
  }

  const data = await response.json();
  return data.ok === true;
}

export async function sendTelegramDocument(file: File, captionText: string): Promise<boolean> {
  const { botToken, chatId } = getTelegramConfig();
  if (!botToken || !chatId) {
    console.warn('Telegram bot token or chat ID is not configured');
    return false;
  }

  const formData = new FormData();
  formData.append('chat_id', chatId);
  formData.append('document', file);
  formData.append('caption', captionText);
  formData.append('parse_mode', 'HTML');

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendDocument`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.description || `Failed to send Telegram document: ${response.status}`);
  }

  const data = await response.json();
  return data.ok === true;
}
