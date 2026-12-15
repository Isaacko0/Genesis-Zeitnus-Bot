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
export type MonetaryMode = "postmonetario" | "conectado";
export interface PriceParityOracle {
    znuToUsd: number;
    caasToUsd?: number;
    at: string;
    source: string;
}
export interface DualValue {
    znu: number;
    usd?: number;
    label: string;
    primary: number;
    primaryUnit: string;
}
export interface DualValueConfig {
    mode: "postmonetario" | "conectado";
    oracle?: {
        znuToUsd: number;
        caasToUsd?: number;
        at: string;
        source: string;
    };
    fallbackRate?: number;
    precision?: number;
}
export declare function toDualValue(znu: number, config: {
    mode: "postmonetario" | "conectado";
    oracle?: {
        znuToUsd: number;
        caasToUsd?: number;
        at: string;
        source: string;
    };
    fallbackRate?: number;
    precision?: number;
}): {
    znu: number;
    usd?: number;
    label: string;
    primary: number;
    primaryUnit: string;
};
export declare function usdToZnu(usd: number, oracle?: {
    znuToUsd: number;
    caasToUsd?: number;
    at: string;
    source: string;
}, fallbackRate?: number): number;
export declare function caasToZnu(caas: number, oracle?: {
    znuToUsd: number;
    caasToUsd?: number;
    at: string;
    source: string;
}): number;
export declare function formatDual(value: number, config: {
    mode: "postmonetario" | "conectado";
    oracle?: {
        znuToUsd: number;
        caasToUsd?: number;
        at: string;
        source: string;
    };
    fallbackRate?: number;
    precision?: number;
}, options?: {
    showBoth?: boolean;
}): string;
export declare const MOCK_ORACLE: {
    znuToUsd: number;
    caasToUsd: number;
    at: string;
    source: string;
};
export declare function detectModeFromEnv(): "postmonetario" | "conectado";
export declare function createDualConfig(mode: "postmonetario" | "conectado", oracle?: {
    znuToUsd: number;
    caasToUsd?: number;
    at: string;
    source: string;
}): {
    mode: "postmonetario" | "conectado";
    oracle: {
        znuToUsd: number;
        caasToUsd?: number;
        at: string;
        source: string;
    } | undefined;
    fallbackRate: number;
    precision: number;
};
//# sourceMappingURL=valueDual.d.ts.map