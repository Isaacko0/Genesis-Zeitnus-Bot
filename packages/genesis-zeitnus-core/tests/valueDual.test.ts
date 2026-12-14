import { describe, it, expect } from "vitest";
import { toDualValue, usdToZnu, formatDual, createDualConfig, MOCK_ORACLE } from "../src/lib/valueDual.js";

describe("valueDual", () => {
  it("converts ZNU to dual value in postmonetario mode", () => {
    const config = createDualConfig("postmonetario");
    const result = toDualValue(100, config);
    
    expect(result.znu).toBe(100);
    expect(result.usd).toBeUndefined();
    expect(result.label).toBe("100.00 ZNU");
    expect(result.primary).toBe(100);
    expect(result.primaryUnit).toBe("ZNU");
  });

  it("converts ZNU to dual value in conectado mode with oracle", () => {
    const config = createDualConfig("conectado", { znuToUsd: 2.5, at: new Date().toISOString(), source: "mock" });
    const result = toDualValue(100, config);
    
    expect(result.znu).toBe(100);
    expect(result.usd).toBe(250);
    expect(result.label).toBe("$250.00 USD (100.00 ZNU)");
    expect(result.primary).toBe(250);
    expect(result.primaryUnit).toBe("USD");
  });

  it("converts USD to ZNU", () => {
    const result = usdToZnu(250, { znuToUsd: 2.5, at: new Date().toISOString(), source: "mock" });
    expect(result).toBe(100);
  });

  it("formats dual value with both units", () => {
    const config = createDualConfig("conectado", { znuToUsd: 2.5, at: new Date().toISOString(), source: "mock" });
    const formatted = formatDual(100, config, { showBoth: true });
    expect(formatted).toContain("USD");
    expect(formatted).toContain("ZNU");
  });
});