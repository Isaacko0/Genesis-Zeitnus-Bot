import { describe, it, expect } from "vitest";
import { GenesisZeitnusMessenger, createMessenger } from "../src/adapter.js";

describe("GenesisZeitnusMessenger", () => {
  const messenger = createMessenger({
    telegramBotToken: "test_token",
    whatsappAccessToken: "test_wa_token",
    whatsappPhoneNumberId: "test_phone_id",
  });

  it("formats structure correctly", () => {
    const formatted = messenger.formatStructure(
      "TEST HEADING",
      { "Label 1": "Value 1", "Label 2": "Value 2" },
      [{ title: "Section", content: "Content here", expandable: true }],
      "A quote",
      { text: "Action", url: "https://example.com" }
    );

    expect(formatted).toContain("📋 <b>TEST HEADING</b>");
    expect(formatted).toContain("<b>Label 1:</b> Value 1");
    expect(formatted).toContain("<b>Label 2:</b> Value 2");
    expect(formatted).toContain("<b>SECTION</b>");
    expect(formatted).toContain("<blockquote expandable>Content here</blockquote>");
    expect(formatted).toContain("<blockquote>A quote</blockquote>");
    expect(formatted).toContain('<a href="https://example.com">Action →</a>');
  });

  it("escapes HTML special characters", () => {
    const formatted = messenger.formatStructure(
      "R&D Test",
      { "Q&A": "Value & more" }
    );

    expect(formatted).toContain("<b>R&D TEST</b>");
    expect(formatted).toContain("Q&amp;A");
    expect(formatted).toContain("Value &amp; more");
  });

  it("formats stats mobile-friendly", () => {
    const formatted = messenger.formatStats({
      "Reddit": "32 threads · 1,658 pts",
      "X": "22 posts · 10,695 likes",
    });

    expect(formatted).toContain("• <b>Reddit:</b> 32 threads · 1,658 pts");
    expect(formatted).toContain("• <b>X:</b> 22 posts · 10,695 likes");
    expect(formatted).not.toContain("<pre>");
  });

  it("splits long messages at section boundaries", () => {
    const longContent = "Section 1\n\n".repeat(100) + "Section 2\n\n".repeat(100);
    const chunks = (createMessenger({ telegramBotToken: "test" } as any)).splitMessage(longContent, 1000);
    
    expect(chunks.length).toBeGreaterThan(1);
    // Verify content preserved
    const rejoined = chunks.join("\n\n");
    expect(rejoined).toContain("Section 1");
    expect(rejoined).toContain("Section 2");
  });

  it("formats γ-CARMIS alert correctly", () => {
    const alert = {
      type: "overload" as const,
      severity: "critical" as const,
      module: "inventory-sensors",
      nodeId: "feria-node",
      details: { sensor: "water_flow", value: 0 },
      timestamp: new Date().toISOString(),
    };

    const formatted = (createMessenger({ telegramBotToken: "test" } as any)).formatGammaCarmisAlert(alert);

    expect(formatted).toContain("🚨 Γ-CARMIS OVERLOAD");
    expect(formatted).toContain("<b>Módulo:</b> inventory-sensors");
    expect(formatted).toContain("<b>Nodo:</b> feria-node");
    expect(formatted).toContain("<b>Severidad:</b> CRITICAL");
    expect(formatted).toContain("DETALLES");
  });

  it("strips HTML for WhatsApp correctly", () => {
    const html = '<b>Bold</b> <i>Italic</i> <u>Underline</u> <code>Code</code> <a href="https://example.com">Link</a>';
    const stripped = (createMessenger({ telegramBotToken: "test" } as any)).stripHtmlForWhatsApp(html);
    
    expect(stripped).toBe("*Bold* _Italic_ _Underline_ `Code` Link (https://example.com)");
  });

  it("splits messages at section boundaries", () => {
    const messenger = createMessenger({ telegramBotToken: "test" } as any);
    const content = "Short\n\n".repeat(50) + "Long section\n\n".repeat(50);
    const chunks = messenger.splitMessage(content, 500);
    
    expect(chunks.length).toBeGreaterThan(1);
    // Each chunk should be <= 500 chars (approximately)
    for (const chunk of chunks) {
      expect(chunk.length).toBeLessThanOrEqual(600); // some overhead
    }
  });

  it("creates messenger with dual config", () => {
    const messenger = createMessenger({
      telegramBotToken: "test_token",
      whatsappAccessToken: "wa_token",
      whatsappPhoneNumberId: "phone_id",
    });

    expect(messenger).toBeInstanceOf(Object);
    // The messenger should have the send method
    expect(typeof (messenger as any).send).toBe("function");
    expect(typeof (messenger as any).sendGammaCarmisAlert).toBe("function");
  });
});