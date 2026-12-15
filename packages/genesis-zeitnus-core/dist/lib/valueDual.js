/**
 * Genesis-Zeitnus-Bot Amphibious Monetary Layer — lib/valueDual.ts
 *
 * Principio de diseño HSCSG (anfibio): al asimilar repos externos con infra
 * monetizada (Stripe/USD/analytics/ad-networks), NO extirpar el dinero —
 * hacer el módulo ANFIBIO. Misma lógica de cálculo opera en modo
 * 'postmonetario' (ZNU/CaaS, default offline) o 'conectado' (USD/USDC vía
 * oráculo priceParity, Nivel 3 ReFi); el render decide la etiqueta, la lógica
 * es agnóstica a la unidad.
 *
 * Adaptado de @hscsg/arm-core/lib/valueDual.ts (Apache-2.0)
 */
export function toDualValue(znu, config) {
    const precision = config.precision ?? 2;
    const mode = config.mode;
    const oracle = config.oracle;
    const fallbackRate = config.fallbackRate ?? 1.0;
    if (mode === "postmonetario" || !oracle) {
        return {
            znu,
            usd: undefined,
            label: `${znu.toLocaleString(undefined, { minimumFractionDigits: precision, maximumFractionDigits: precision })} ZNU`,
            primary: znu,
            primaryUnit: "ZNU",
        };
    }
    const rate = oracle.znuToUsd ?? config.fallbackRate ?? 1.0;
    const usd = znu * rate;
    return {
        znu,
        usd,
        label: `$${usd.toLocaleString(undefined, { minimumFractionDigits: precision, maximumFractionDigits: precision })} USD (${znu.toFixed(precision)} ZNU)`,
        primary: usd,
        primaryUnit: "USD",
    };
}
export function usdToZnu(usd, oracle, fallbackRate = 1.0) {
    const rate = oracle?.znuToUsd ?? fallbackRate;
    return rate > 0 ? usd / rate : usd * fallbackRate;
}
export function caasToZnu(caas, oracle) {
    if (oracle?.caasToUsd && oracle.znuToUsd) {
        const usd = caas * oracle.caasToUsd;
        return usd / oracle.znuToUsd;
    }
    return caas;
}
export function formatDual(value, config, options = {}) {
    const precision = config.precision ?? 2;
    const mode = config.mode;
    const oracle = config.oracle;
    const fallbackRate = config.fallbackRate ?? 1.0;
    if (mode === "postmonetario" || !oracle) {
        const label = `${value.toLocaleString(undefined, { minimumFractionDigits: precision, maximumFractionDigits: precision })} ZNU`;
        return options.showBoth ? `${label} ≈ ${value.toFixed(precision)} ZNU` : label;
    }
    const rate = oracle.znuToUsd ?? fallbackRate;
    const usd = value * rate;
    const label = `$${usd.toLocaleString(undefined, { minimumFractionDigits: precision, maximumFractionDigits: precision })} USD (${value.toFixed(precision)} ZNU)`;
    return options.showBoth ? `${label} ≈ ${value.toFixed(precision)} ZNU` : label;
}
export const MOCK_ORACLE = {
    znuToUsd: 2.5,
    caasToUsd: 1.0,
    at: new Date().toISOString(),
    source: "mock",
};
export function detectModeFromEnv() {
    if (typeof process !== "undefined" && process.env?.ARM_MODE === "conectado") {
        return "conectado";
    }
    if (typeof window !== "undefined") {
        const urlMode = new URLSearchParams(window.location.search).get("mode");
        if (urlMode === "conectado")
            return "conectado";
        const stored = localStorage.getItem("arm:mode");
        if (stored === "conectado")
            return "conectado";
    }
    return "postmonetario";
}
export function createDualConfig(mode, oracle) {
    return {
        mode,
        oracle,
        fallbackRate: 1.0,
        precision: 2,
    };
}
//# sourceMappingURL=valueDual.js.map