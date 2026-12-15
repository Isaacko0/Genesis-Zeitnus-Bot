/**
 * Genesis-Zeitnus Unified Messaging Adapter
 * Adapted from genesis-zero-bot telegram-compose skill + HSCSG valueDual
 * Supports Telegram Bot API + WhatsApp Business API (LATAM primary)
 */
import type { DualValueConfig, DualValue } from "@genesis-zeitnus/core/lib/valueDual";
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
        telegram: {
            messagesPerSecond: number;
        };
        whatsapp: {
            messagesPerSecond: number;
        };
    };
}
export declare class GenesisZeitnusMessenger {
    private config;
    private telegramQueue;
    private whatsappQueue;
    private processingTelegram;
    private processingWhatsApp;
    private messageIdCounter;
    constructor(config: MessengerConfig);
    send(message: UnifiedMessage): Promise<DeliveryResult>;
    sendGammaCarmisAlert(alert: GammaCarmisAlert): Promise<DeliveryResult[]>;
    private readonly ALLOWED_TAGS;
    escapeHtml(text: string): string;
    formatStructure(heading: string, fields: Record<string, string>, sections?: {
        title: string;
        content: string;
        expandable?: boolean;
    }[], quote?: string, actionLink?: {
        text: string;
        url: string;
    }): string;
    formatStats(stats: Record<string, string | number>): string;
    formatGammaCarmisAlert(alert: GammaCarmisAlert): string;
    private stripHtmlForWhatsApp;
    splitMessage(content: string, maxLen?: number): string[];
    private queueMessage;
    private processQueue;
    private deliver;
    private sendTelegram;
    private sendWhatsApp;
    private httpPost;
    private parseTelegramResponse;
    private parseWhatsAppResponse;
    private validateMessage;
    private sendChunks;
    private calculateMessageCost;
    getQueueStats(): {
        telegram: number;
        whatsapp: number;
    };
    shutdown(): Promise<void>;
}
export declare function createMessenger(config: Partial<MessengerConfig> & {
    telegramBotToken: string;
}): GenesisZeitnusMessenger;
//# sourceMappingURL=adapter.d.ts.map