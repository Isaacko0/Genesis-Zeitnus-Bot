/**
 * Genesis-Zeitnus Unified Messaging Adapter
 * Adapted from genesis-zero-bot telegram-compose skill + HSCSG valueDual
 * Supports Telegram Bot API + WhatsApp Business API (LATAM primary)
 */

import { toDualValue, formatDual, createDualConfig, MOCK_ORACLE } from "@genesis-zeitnus/core/lib/valueDual";
import type { DualValueConfig, PriceParityOracle, DualValue } from "@genesis-zeitnus/core/lib/valueDual";

export interface UnifiedMessage {
  chatId: string;
  platform: "telegram" | "whatsapp";
  threadId?: string;
  content: string;
  parseMode: "HTML";
  disablePreview: boolean;
  media?: MediaAttachment[];
  gammaCarmisAlert?: GammaCarmisAlert;
}

export interface MediaAttachment {
  type: "photo" | "document" | "video" | "audio" | "location" | "contact";
  url: string;
  caption?: string;
  filename?: string;
}

export interface DeliveryResult {
  success: boolean;
  messageId?: string;
  platform: "telegram" | "whatsapp";
  error?: DeliveryError;
  retryAfter?: number;
  dualCost?: DualValue;
}

export interface DeliveryError {
  code: string;
  message: string;
  retryable: boolean;
}

export interface GammaCarmisAlert {
  type: "overload" | "reconfig" | "resonance" | "planetary" | "sovereignty";
  severity: "info" | "warning" | "critical";
  module: string;
  nodeId: string;
  details: Record<string, unknown>;
  timestamp: string;
  telegramChatId?: string;
  telegramThreadId?: string;
  whatsappPhoneId?: string;
  whatsappContextId?: string;
}

export interface MessengerConfig {
  telegramBotToken: string;
  whatsappAccessToken?: string;
  whatsappPhoneNumberId?: string;
  whatsappWebhookVerifyToken?: string;
  dualConfig: DualValueConfig;
  rateLimits: {
    telegram: { messagesPerSecond: number };
    whatsapp: { messagesPerSecond: number };
  };
}

interface QueuedMessage {
  message: UnifiedMessage;
  resolve: (result: DeliveryResult) => void;
  reject: (error: Error) => void;
  attempts: number;
  nextRetry: number;
}

export class GenesisZeitnusMessenger {
  private config: MessengerConfig;
  private telegramQueue: QueuedMessage[] = [];
  private whatsappQueue: QueuedMessage[] = [];
  private processingTelegram = false;
  private processingWhatsApp = false;
  private messageIdCounter = 0;

  constructor(config: MessengerConfig) {
    this.config = {
      ...config,
      dualConfig: config.dualConfig || { mode: "postmonetario", precision: 2 },
      rateLimits: config.rateLimits || {
        telegram: { messagesPerSecond: 30 },
        whatsapp: { messagesPerSecond: 10 },
      },
    };
  }

  // ==================== PUBLIC API ====================

  async send(message: UnifiedMessage): Promise<DeliveryResult> {
    // Validate content
    const validation = this.validateMessage(message);
    if (!validation.valid) {
      return { success: false, platform: message.platform, error: validation.error };
    }

    // Check length and split if needed
    const chunks = this.splitMessage(message.content);
    if (chunks.length > 1) {
      return this.sendChunks(message, chunks);
    }

    // Queue for delivery
    return this.queueMessage(message);
  }

  async sendGammaCarmisAlert(alert: GammaCarmisAlert): Promise<DeliveryResult[]> {
    const formatted = this.formatGammaCarmisAlert(alert);
    const results: DeliveryResult[] = [];

    // Send to Telegram (primary for dev/ops)
    if (alert.telegramChatId) {
      results.push(await this.send({
        chatId: alert.telegramChatId,
        platform: "telegram",
        threadId: alert.telegramThreadId,
        content: formatted,
        parseMode: "HTML",
        disablePreview: true,
        gammaCarmisAlert: alert,
      }));
    }

    // Send to WhatsApp (primary for LATAM users)
    if (alert.whatsappPhoneId && this.config.whatsappAccessToken) {
      results.push(await this.send({
        chatId: alert.whatsappPhoneId,
        platform: "whatsapp",
        threadId: alert.whatsappContextId,
        content: this.stripHtmlForWhatsApp(formatted),
        parseMode: "HTML",
        disablePreview: true,
        gammaCarmisAlert: alert,
      }));
    }

    return results;
  }

  // ==================== FORMATTING (ported from telegram-compose) ====================

  private readonly ALLOWED_TAGS = [
    "b", "i", "u", "s", "code", "pre", "tg-spoiler",
    "blockquote", "a"
  ] as const;

  escapeHtml(text: string): string {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  formatStructure(
    heading: string,
    fields: Record<string, string>,
    sections?: { title: string; content: string; expandable?: boolean }[],
    quote?: string,
    actionLink?: { text: string; url: string }
  ): string {
    let output = `📋 <b>${heading.toUpperCase()}</b>\n\n`;

    for (const [label, value] of Object.entries(fields)) {
      output += `<b>${this.escapeHtml(label)}:</b> ${this.escapeHtml(value)}\n`;
    }

    if (sections) {
      for (const section of sections) {
        output += `\n<b>${section.title.toUpperCase()}</b>\n\n`;
        if (section.expandable) {
          output += `<blockquote expandable>${this.escapeHtml(section.content)}</blockquote>\n`;
        } else {
          output += `<blockquote>${this.escapeHtml(section.content)}</blockquote>\n`;
        }
      }
    }

    if (quote) {
      output += `\n<blockquote>${this.escapeHtml(quote)}</blockquote>\n`;
    }

    if (actionLink) {
      output += `\n<a href="${this.escapeHtml(actionLink.url)}">${this.escapeHtml(actionLink.text)} →</a>\n`;
    }

    return output;
  }

  formatStats(stats: Record<string, string | number>): string {
    return Object.entries(stats)
      .map(([key, value]) => `• <b>${this.escapeHtml(key)}:</b> ${this.escapeHtml(String(value))}`)
      .join("\n");
  }

  formatGammaCarmisAlert(alert: GammaCarmisAlert): string {
    const emoji = {
      info: "ℹ️",
      warning: "⚠️",
      critical: "🚨",
    }[alert.severity];

    const typeEmoji = {
      overload: "📈",
      reconfig: "🔄",
      resonance: "🎵",
      planetary: "🌍",
      sovereignty: "🏛️",
    }[alert.type];

    return this.formatStructure(
      `${emoji} γ-CARMIS ${alert.type.toUpperCase()}`,
      {
        "Módulo": alert.module,
        "Nodo": alert.nodeId,
        "Severidad": alert.severity.toUpperCase(),
        "Timestamp": alert.timestamp,
      },
      [
        {
          title: "Detalles",
          content: Object.entries(alert.details)
            .map(([k, v]) => `• <b>${k}:</b> ${JSON.stringify(v)}`)
            .join("\n"),
          expandable: true,
        },
      ],
      `γ-CARMIS detectó ${alert.type} en ${alert.module}. ${alert.severity === "critical" ? "Reconfiguración automática iniciada." : "Monitoreo activo."}`
    );
  }

  // Mobile-friendly data display (NO <pre> for stats)
  private stripHtmlForWhatsApp(html: string): string {
    return html
      .replace(/<b>(.*?)<\/b>/g, "*$1*")
      .replace(/<i>(.*?)<\/i>/g, "_$1_")
      .replace(/<u>(.*?)<\/u>/g, "_$1_")
      .replace(/<s>(.*?)<\/s>/g, "~$1~")
      .replace(/<code>(.*?)<\/code>/g, "`$1`")
      .replace(/<pre>(.*?)<\/pre>/g, "```\n$1\n```")
      .replace(/<blockquote[^>]*>(.*?)<\/blockquote>/g, "> $1")
      .replace(/<a href="([^"]+)">(.*?)<\/a>/g, "$2 ($1)")
      .replace(/<[^>]+>/g, "");
  }

  // ==================== MESSAGE SPLITTING ====================

  splitMessage(content: string, maxLen = 4096): string[] {
    if (content.length <= maxLen) return [content];

    const sections = content.split(/\n\s*\n/);
    const chunks: string[] = [];
    let currentChunk = "";

    for (const section of sections) {
      if ((currentChunk + section).length > maxLen) {
        if (currentChunk) chunks.push(currentChunk.trim());
        currentChunk = section;
      } else {
        currentChunk += (currentChunk ? "\n\n" : "") + section;
      }
    }
    if (currentChunk) chunks.push(currentChunk.trim());

    return chunks.map((chunk, i) =>
      i === 0 ? chunk : `<i>(continued)</i>\n\n${chunk}`
    );
  }

  // ==================== QUEUE PROCESSING ====================

  private async queueMessage(message: UnifiedMessage): Promise<DeliveryResult> {
    return new Promise((resolve, reject) => {
      const queue = message.platform === "telegram" ? this.telegramQueue : this.whatsappQueue;
      queue.push({
        message,
        resolve,
        reject,
        attempts: 0,
        nextRetry: Date.now(),
      });
      this.processQueue(message.platform);
    });
  }

  private async processQueue(platform: "telegram" | "whatsapp"): Promise<void> {
    const isProcessing = platform === "telegram" ? this.processingTelegram : this.processingWhatsApp;
    if (isProcessing) return;

    const queue = platform === "telegram" ? this.telegramQueue : this.whatsappQueue;
    if (queue.length === 0) return;

    if (platform === "telegram") this.processingTelegram = true;
    else this.processingWhatsApp = true;

    const rateLimit = this.config.rateLimits[platform].messagesPerSecond;
    const minInterval = 1000 / rateLimit;

    while (queue.length > 0) {
      const now = Date.now();
      const queued = queue[0]!;
      if (queued.nextRetry > now) {
        await new Promise(r => setTimeout(r, queued.nextRetry - now));
        continue;
      }

      const item = queue.shift()!;
      item.attempts++;

      try {
        const result = await this.deliver(item.message);
        
        // Calculate dual cost for the message
        const dualCost = this.calculateMessageCost(item.message);
        
        item.resolve({ ...result, dualCost });
        
        // Rate limiting
        await new Promise(r => setTimeout(r, minInterval));
      } catch (error) {
        if (item.attempts >= 3) {
          item.reject(error as Error);
        } else {
          // Exponential backoff
          item.nextRetry = Date.now() + Math.pow(2, item.attempts) * 1000;
          queue.unshift(item);
        }
      }
    }

    if (platform === "telegram") this.processingTelegram = false;
    else this.processingWhatsApp = false;
  }

  // ==================== DELIVERY ====================

  private async deliver(message: UnifiedMessage): Promise<DeliveryResult> {
    if (message.platform === "telegram") {
      return this.sendTelegram(message);
    } else {
      return this.sendWhatsApp(message);
    }
  }

  private async sendTelegram(message: UnifiedMessage): Promise<DeliveryResult> {
    if (!this.config.telegramBotToken) {
      return { success: false, platform: "telegram", error: { code: "NO_TOKEN", message: "Telegram bot token not configured", retryable: false } };
    }

    const url = `https://api.telegram.org/bot${this.config.telegramBotToken}/sendMessage`;
    const payload: Record<string, unknown> = {
      chat_id: message.chatId,
      text: message.content,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: message.disablePreview },
    };

    if (message.threadId) {
      payload.message_thread_id = parseInt(message.threadId);
    }

    const response = await this.httpPost(url, payload);
    return this.parseTelegramResponse(response);
  }

  private async sendWhatsApp(message: UnifiedMessage): Promise<DeliveryResult> {
    if (!this.config.whatsappAccessToken || !this.config.whatsappPhoneNumberId) {
      return { success: false, platform: "whatsapp", error: { code: "NO_CONFIG", message: "WhatsApp Business API not configured", retryable: false } };
    }

    const url = `https://graph.facebook.com/v18.0/${this.config.whatsappPhoneNumberId}/messages`;
    const payload = {
      messaging_product: "whatsapp",
      to: message.chatId,
      type: "text",
      text: { body: message.content },
      context: message.threadId ? { message_id: message.threadId } : undefined,
    };

    const response = await this.httpPost(url, payload, {
      "Authorization": `Bearer ${this.config.whatsappAccessToken}`,
    });
    return this.parseWhatsAppResponse(response);
  }

  private async httpPost(url: string, payload: Record<string, unknown>, headers?: Record<string, string>): Promise<unknown> {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      return { raw: text, status: response.status };
    }
  }

  private parseTelegramResponse(response: unknown): DeliveryResult {
    const resp = response as { ok?: boolean; result?: { message_id: number }; error_code?: number; description?: string; parameters?: { retry_after: number } };
    
    if (resp.ok && resp.result) {
      return { success: true, platform: "telegram", messageId: String(resp.result.message_id) };
    }

    if (resp.error_code === 400 && resp.description?.includes("can't parse entities")) {
      return { success: false, platform: "telegram", error: { code: "PARSE_ERROR", message: "HTML malformed, retrying as plain text", retryable: true } };
    }
    if (resp.error_code === 400 && resp.description?.includes("message is too long")) {
      return { success: false, platform: "telegram", error: { code: "TOO_LONG", message: "Message too long", retryable: false } };
    }
    if (resp.error_code === 400 && resp.description?.includes("message thread not found")) {
      return { success: false, platform: "telegram", error: { code: "THREAD_NOT_FOUND", message: "Thread not found", retryable: false } };
    }
    if (resp.error_code === 429) {
      const retryAfter = resp.parameters?.retry_after || 5;
      return { success: false, platform: "telegram", error: { code: "RATE_LIMIT", message: "Too many requests", retryable: true }, retryAfter };
    }

    return { success: false, platform: "telegram", error: { code: "UNKNOWN", message: resp.description || "Unknown error", retryable: false } };
  }

  private parseWhatsAppResponse(response: unknown): DeliveryResult {
    const resp = response as { messages?: Array<{ id: string }>; error?: { message: string; code: number }; status?: number };
    
    if (resp.messages?.[0]?.id) {
      return { success: true, platform: "whatsapp", messageId: resp.messages[0].id };
    }

    if (resp.error) {
      const retryable = resp.error.code >= 500 || resp.error.code === 429;
      return { 
        success: false, 
        platform: "whatsapp", 
        error: { code: `WA_${resp.error.code}`, message: resp.error.message, retryable },
        retryAfter: retryable ? 5 : undefined,
      };
    }

    return { success: false, platform: "whatsapp", error: { code: "UNKNOWN", message: "Unknown error", retryable: false } };
  }

  // ==================== VALIDATION ====================

  private validateMessage(message: UnifiedMessage): { valid: boolean; error?: DeliveryError } {
    if (!message.content || message.content.trim().length === 0) {
      return { valid: false, error: { code: "EMPTY_MESSAGE", message: "Message content is empty", retryable: false } };
    }

    if (message.content.length > 4096 && message.platform === "telegram") {
      return { valid: false, error: { code: "TOO_LONG", message: "Telegram message exceeds 4096 chars", retryable: false } };
    }

    // WhatsApp has 4096 char limit too for text messages
    if (message.content.length > 4096 && message.platform === "whatsapp") {
      return { valid: false, error: { code: "TOO_LONG", message: "WhatsApp message exceeds 4096 chars", retryable: false } };
    }

    return { valid: true };
  }

  private async sendChunks(message: UnifiedMessage, chunks: string[]): Promise<DeliveryResult> {
    const results: DeliveryResult[] = [];

    for (let i = 0; i < chunks.length; i++) {
      const chunkMessage: UnifiedMessage = { ...message, content: chunks[i]! };
      const result = await this.queueMessage(chunkMessage);
      results.push(result);
      
      if (!result.success) {
        return { success: false, platform: message.platform, error: result.error };
      }
      
      // Small delay between chunks
      await new Promise(r => setTimeout(r, 1000));
    }

    return { success: true, platform: message.platform, messageId: results.map(r => r.messageId).join(",") };
  }

  // ==================== COST CALCULATION (Dual Mode) ====================

  private calculateMessageCost(message: UnifiedMessage): DualValue {
    // Base cost: 1 ZNU per message (configurable)
    const baseCostZnu = 1;
    return toDualValue(baseCostZnu, this.config.dualConfig);
  }

  // ==================== UTILITIES ====================

  getQueueStats(): { telegram: number; whatsapp: number } {
    return {
      telegram: this.telegramQueue.length,
      whatsapp: this.whatsappQueue.length,
    };
  }

  async shutdown(): Promise<void> {
    // Wait for queues to drain
    while (this.telegramQueue.length > 0 || this.whatsappQueue.length > 0) {
      await new Promise(r => setTimeout(r, 100));
    }
  }
}

// Factory function for easy setup
export function createMessenger(config: Partial<MessengerConfig> & { telegramBotToken: string }): GenesisZeitnusMessenger {
  const { telegramBotToken, ...rest } = config;
  const defaultConfig: MessengerConfig = {
    telegramBotToken,
    whatsappAccessToken: rest.whatsappAccessToken,
    whatsappPhoneNumberId: rest.whatsappPhoneNumberId,
    whatsappWebhookVerifyToken: rest.whatsappWebhookVerifyToken,
    dualConfig: { mode: "postmonetario", precision: 2 },
    rateLimits: {
      telegram: { messagesPerSecond: 30 },
      whatsapp: { messagesPerSecond: 10 },
    },
    ...rest,
  };

  return new GenesisZeitnusMessenger(defaultConfig);
}