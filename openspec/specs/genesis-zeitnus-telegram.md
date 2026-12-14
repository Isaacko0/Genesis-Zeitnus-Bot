---
spec: genesis-zeitnus-telegram
version: 1.0.0
layer: 2
credoSet: C_GZ_Telegram
harmony: 0.85
kappa: 0.55
transducesFrom:
  - source: "Genesis Zero Bot — telegram-compose skill (HTML formatting, split, threading, curl delivery)"
    functor: "F_Genesis_TelegramCompose"
  - source: "Genesis Zero Bot — telegram, gog, summarize, transcribe skills"
    functor: "F_Genesis_TelegramSkills"
  - source: "HSCSG v15 OS — valueDual.ts + WhatsApp Business API"
    functor: "F_HSCSG_UnifiedMessaging"
transducesTo:
  - target: "packages/genesis-zeitnus-telegram/src/adapter.ts"
    functor: "F_Telegram_UnifiedAdapter"
  - target: "packages/genesis-zeitnus-telegram/src/formatting.ts"
    functor: "F_Telegram_Formatting"
  - target: "packages/genesis-zeitnus-telegram/src/whatsapp.ts"
    functor: "F_Telegram_WhatsApp"
  - target: "skills/genesis-zeitnus-telegram/SKILL.md"
    functor: "F_Telegram_Skill"
  - target: "openspec/specs/genesis-zeitnus-brain.md (notifications)"
    functor: "F_Telegram_BrainNotify"
verification:
  mental: "typescript types compile + formatting rules tested + no circular deps"
  simulation: "fast-check: message >4096 splits correctly + HTML escaping valid + threading works (1000+ cases)"
  laboratory: "WhatsApp Business webhook receives + Telegram bot delivers + γ-CARMIS alerts formatted correctly"
antiRules:
  - "FCP: no 'Telegram only' — WhatsApp Business API obligatorio para LATAM"
  - "TAD: no delayed formatting — sync formatting, async delivery only"
  - "HD: no copiar formatting rules sin funtor — F_TELEGRAM_UNIFIED obligatorio"
  - "L5: no PI violation — adapter DECLARA incapacidadDeclarada[] (rate limits, media types)"
  - "L14: no 'TelegramBot' como identidad — resolver messaging, no naming"
---

# GENESIS-ZEITNUS-TELEGRAM: Unified Messaging Adapter (Telegram + WhatsApp Business)

## Propósito
Implementar **adaptador unificado de mensajería** que fusione la mecánica de `telegram-compose` (HTML formatting, 4096 split, threading, curl delivery) con **WhatsApp Business API** para LATAM, manteniendo formatting rules idénticas y delivery async, integrado con γ-CARMIS alerts y HSCSG kernel.

## 𝕮 Unified Messaging (CredoSet)
```typescript
interface TelegramCredoSet {
  id: "C_GZ_Telegram";
  observer: "Genesis-Zeitnus-Bot / Nodos Piloto";
  domain: "Mensajería unificada (Capa 2 - Interoperabilidad)";
  elements: [
    "UnifiedAdapter: sendTelegram() + sendWhatsApp() con mismo formatting",
    "FormattingRules: HTML tags, escaping, 4096 split, structure pattern",
    "ThreadingSupport: message_thread_id (Telegram) + context_id (WhatsApp)",
    "RateLimitHandling: exponential backoff + queue per chat",
    "MediaSupport: photos, documents, location, contacts (both platforms)",
    "WebhookReceiver: WhatsApp Business webhook + Telegram webhook",
    "GammaCarmisIntegration: formatAlert(overload) → sendUnified()"
  ];
  harmony: 0.85;
  kappa: 0.55;
  incapacidadDeclarada: [
    "WhatsApp Business API rate limits (1000 msg/day tier 1, 100k tier 2)",
    "Telegram 4096 char limit hard (split at section boundaries)",
    "WhatsApp media size limit 16MB (Telegram 2GB)",
    "WhatsApp template approval required for outbound notifications",
    "Webhook delivery not guaranteed (retry + dead letter queue needed)"
  ];
  relations: [
    { to: "C_GZ_Brain", type: "notifies", strength: 0.9 },
    { to: "C_GZ_Assimilation", type: "notifies", strength: 0.85 },
    { to: "C_Gamma_Carmis_Federated", type: "alerts", strength: 0.95 },
    { to: "C_GZ_Orchestration", type: "notifies", strength: 0.8 }
  ];
}
```

## Unified Adapter API

```typescript
// packages/genesis-zeitnus-telegram/src/adapter.ts
interface UnifiedMessage {
  chatId: string;              // Telegram chat_id OR WhatsApp phone_id
  platform: 'telegram' | 'whatsapp';
  threadId?: string;           // Telegram message_thread_id OR WhatsApp context_id
  content: string;             // Pre-formatted HTML (validated)
  parseMode: 'HTML';           // Only HTML supported
  disablePreview: boolean;     // link_preview_options.is_disabled
  media?: MediaAttachment[];   // Optional media
}

interface MediaAttachment {
  type: 'photo' | 'document' | 'video' | 'audio' | 'location' | 'contact';
  url: string;                 // Publicly accessible URL
  caption?: string;            // HTML formatted, max 1024 chars
  filename?: string;           // For documents
}

interface DeliveryResult {
  success: boolean;
  messageId?: string;          // Telegram message_id OR WhatsApp message_id
  platform: 'telegram' | 'whatsapp';
  error?: DeliveryError;
  retryAfter?: number;         // Seconds if rate limited
}

interface DeliveryError {
  code: string;
  message: string;
  retryable: boolean;
}

// Main adapter class
export class GenesisZeitnusMessenger {
  private telegramToken: string;
  private whatsappToken: string;
  private whatsappPhoneId: string;
  private queue: Map<string, UnifiedMessage[]> = new Map();
  
  constructor(config: MessengerConfig) {
    this.telegramToken = config.telegramBotToken;
    this.whatsappToken = config.whatsappAccessToken;
    this.whatsappPhoneId = config.whatsappPhoneNumberId;
  }
  
  // Unified send — same API for both platforms
  async send(message: UnifiedMessage): Promise<DeliveryResult> {
    // 1. Validate content (HTML + length)
    const validation = validateMessage(message);
    if (!validation.valid) {
      return { success: false, platform: message.platform, error: validation.error };
    }
    
    // 2. Split if >4096 chars (Telegram limit)
    const chunks = splitMessage(message.content);
    if (chunks.length > 1) {
      return this.sendChunks(message, chunks);
    }
    
    // 3. Route to platform
    if (message.platform === 'telegram') {
      return this.sendTelegram(message);
    } else {
      return this.sendWhatsApp(message);
    }
  }
  
  // Telegram delivery via curl (porting telegram-compose logic)
  private async sendTelegram(message: UnifiedMessage): Promise<DeliveryResult> {
    const url = `https://api.telegram.org/bot${this.telegramToken}/sendMessage`;
    const payload = {
      chat_id: message.chatId,
      text: message.content,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: message.disablePreview },
      message_thread_id: message.threadId ? parseInt(message.threadId) : undefined
    };
    
    const response = await this.httpPost(url, payload);
    return this.parseTelegramResponse(response);
  }
  
  // WhatsApp Business API delivery
  private async sendWhatsApp(message: UnifiedMessage): Promise<DeliveryResult> {
    const url = `https://graph.facebook.com/v18.0/${this.whatsappPhoneId}/messages`;
    const payload = {
      messaging_product: 'whatsapp',
      to: message.chatId,
      type: 'text',
      text: { body: stripHtmlForWhatsApp(message.content) }, // WhatsApp uses limited formatting
      context: message.threadId ? { message_id: message.threadId } : undefined
    };
    
    const response = await this.httpPost(url, payload, {
      'Authorization': `Bearer ${this.whatsappToken}`
    });
    return this.parseWhatsAppResponse(response);
  }
  
  // Format γ-CARMIS alert for unified delivery
  async sendGammaCarmisAlert(alert: GammaCarmisAlert): Promise<DeliveryResult[]> {
    const formatted = formatGammaCarmisAlert(alert); // Uses formatting.ts rules
    const results: DeliveryResult[] = [];
    
    // Send to Telegram (primary for dev/ops)
    if (alert.telegramChatId) {
      results.push(await this.send({
        chatId: alert.telegramChatId,
        platform: 'telegram',
        threadId: alert.telegramThreadId,
        content: formatted,
        parseMode: 'HTML',
        disablePreview: true
      }));
    }
    
    // Send to WhatsApp (primary for LATAM users)
    if (alert.whatsappPhoneId) {
      results.push(await this.send({
        chatId: alert.whatsappPhoneId,
        platform: 'whatsapp',
        threadId: alert.whatsappContextId,
        content: stripHtmlForWhatsApp(formatted),
        parseMode: 'HTML',
        disablePreview: true
      }));
    }
    
    return results;
  }
}
```

## Formatting Rules (Ported from telegram-compose)

```typescript
// packages/genesis-zeitnus-telegram/src/formatting.ts

// HTML Tags allowed (Telegram subset)
const ALLOWED_TAGS = [
  'b', 'i', 'u', 's', 'code', 'pre', 'tg-spoiler', 
  'blockquote', 'a'
] as const;

// Escaping: & → &amp; FIRST, then < → &lt;, > → &gt;
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Structure Pattern
export function formatStructure(
  heading: string,
  fields: Record<string, string>,
  sections?: { title: string; content: string; expandable?: boolean }[],
  quote?: string,
  actionLink?: { text: string; url: string }
): string {
  let output = `📋 <b>${heading.toUpperCase()}</b>\n\n`;
  
  for (const [label, value] of Object.entries(fields)) {
    output += `<b>${escapeHtml(label)}:</b> ${escapeHtml(value)}\n`;
  }
  
  if (sections) {
    for (const section of sections) {
      output += `\n<b>${section.title.toUpperCase()}</b>\n\n`;
      if (section.expandable) {
        output += `<blockquote expandable>${escapeHtml(section.content)}</blockquote>\n`;
      } else {
        output += `<blockquote>${escapeHtml(section.content)}</blockquote>\n`;
      }
    }
  }
  
  if (quote) {
    output += `\n<blockquote>${escapeHtml(quote)}</blockquote>\n`;
  }
  
  if (actionLink) {
    output += `\n<a href="${escapeHtml(actionLink.url)}">${escapeHtml(actionLink.text)} →</a>\n`;
  }
  
  return output;
}

// Mobile-friendly data display (NO <pre> for stats)
export function formatStats(stats: Record<string, string | number>): string {
  return Object.entries(stats)
    .map(([key, value]) => `• <b>${escapeHtml(key)}:</b> ${escapeHtml(String(value))}`)
    .join('\n');
}

// Split at section boundaries (blank lines between <b>HEADING</b> blocks)
export function splitMessage(content: string, maxLen = 4096): string[] {
  if (content.length <= maxLen) return [content];
  
  const sections = content.split(/\n\s*\n/);
  const chunks: string[] = [];
  let currentChunk = '';
  
  for (const section of sections) {
    if ((currentChunk + section).length > maxLen) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = section;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + section;
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());
  
  // Add continuation indicator to chunks 2+
  return chunks.map((chunk, i) => 
    i === 0 ? chunk : `<i>(continued)</i>\n\n${chunk}`
  );
}

// WhatsApp formatting: strip most HTML, keep basic bold/italic
export function stripHtmlForWhatsApp(html: string): string {
  return html
    .replace(/<b>(.*?)<\/b>/g, '*$1*')
    .replace(/<i>(.*?)<\/i>/g, '_$1_')
    .replace(/<u>(.*?)<\/u>/g, '_$1_')
    .replace(/<s>(.*?)<\/s>/g, '~$1~')
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    .replace(/<pre>(.*?)<\/pre>/g, '```\n$1\n```')
    .replace(/<blockquote[^>]*>(.*?)<\/blockquote>/g, '> $1')
    .replace(/<a href="([^"]+)">(.*?)<\/a>/g, '$2 ($1)')
    .replace(/<[^>]+>/g, ''); // Remove any remaining tags
}
```

## γ-CARMIS Alert Formatting

```typescript
// packages/genesis-zeitnus-telegram/src/gamma-alerts.ts

export interface GammaCarmisAlert {
  type: 'overload' | 'reconfig' | 'resonance' | 'planetary' | 'sovereignty';
  severity: 'info' | 'warning' | 'critical';
  module: string;
  nodeId: string;
  details: Record<string, unknown>;
  timestamp: string;
  telegramChatId?: string;
  telegramThreadId?: string;
  whatsappPhoneId?: string;
  whatsappContextId?: string;
}

export function formatGammaCarmisAlert(alert: GammaCarmisAlert): string {
  const emoji = {
    info: 'ℹ️',
    warning: '⚠️',
    critical: '🚨'
  }[alert.severity];
  
  const typeEmoji = {
    overload: '📈',
    reconfig: '🔄',
    resonance: '🎵',
    planetary: '🌍',
    sovereignty: '🏛️'
  }[alert.type];
  
  return formatStructure(
    `${emoji} γ-CARMIS ${alert.type.toUpperCase()}`,
    {
      'Módulo': alert.module,
      'Nodo': alert.nodeId,
      'Severidad': alert.severity.toUpperCase(),
      'Timestamp': alert.timestamp
    },
    [
      {
        title: 'Detalles',
        content: Object.entries(alert.details)
          .map(([k, v]) => `• <b>${k}:</b> ${JSON.stringify(v)}`)
          .join('\n'),
        expandable: true
      }
    ],
    `γ-CARMIS detectó ${alert.type} en ${alert.module}. ${alert.severity === 'critical' ? 'Reconfiguración automática iniciada.' : 'Monitoreo activo.'}`
  );
}
```

## Verificación Triaxial

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + formatting tests (escapeHtml, splitMessage, stripHtmlForWhatsApp) | 0 errores, 100% formatting tests pass |
| **Simulación** | `fast-check`: property tests `escapeHtml(escapeHtml(x)) === escapeHtml(x)`, `splitMessage` preserves content, `stripHtmlForWhatsApp` removes tags | 1000+ cases pass |
| **Laboratorio** | WhatsApp Business webhook recibe mensaje + Telegram bot entrega + γ-CARMIS alert formateado correctamente en ambos | Métricas reales: delivery rate > 99%, formatting preserved |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-telegram`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `delivery_rate_telegram` | > 99.5% | Telegram API logs |
| `delivery_rate_whatsapp` | > 99% (accounting for template approval) | WhatsApp Business API logs |
| `formatting_preservation` | 100% (HTML → WhatsApp conversion) | Lab tests |
| `split_accuracy` | 100% content preserved after split/join | Property tests |
| `gamma_carmis_alert_latency` | < 2s (format + deliver) | Monitoring logs |
| `rate_limit_handling` | 0 dropped messages (queue + retry) | Queue metrics |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[gen:skill:telegram-compose] → [spec:genesis-zeitnus-telegram]
[gen:skill:telegram] → [spec:genesis-zeitnus-telegram]
[gen:skill:gog] → [spec:genesis-zeitnus-telegram] (Google Drive integration)
[hscsg:orquestador-skills] → notifica via unified adapter
[alraico:gamma-carmis] → sendGammaCarmisAlert()
[spec:genesis-zeitnus-brain] → notifica ingest/query completados
[spec:genesis-zeitnus-assimilation] → notifica fases completadas
[spec:genesis-zeitnus-ame] → alertas γ-CARMIS federado
[capa:2] → Interoperabilidad
[boundary:deny] → rate limit exceeded sin retry, media > limits
[mj:LeyIII] → Lucidez: alerts formateados, no raw JSON
[mon:ZNU] → cost tracking por mensaje (ZNU/tick)
```

## Referencias
- `docs/entregables/mapa-mecanica-genesis.md` §3 (Telegram Compose, Skills)
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.3 (Unified Messaging Adapter)
- `packages/arm-core/src/lib/valueDual.ts` (Arquitectura anfibia)
- `skills/telegram-compose/SKILL.md` (Original Genesis formatting rules)
- `skills/telegram-compose/send_bridges.py` (Original Python delivery)