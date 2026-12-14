# Mapa de Mecánica: Genesis Zero Bot (Obsolete) → Extracción vía Roba-como-Artista

> **Principio:** Se roba la mecánica, nunca el disfraz. Nada de copiar código Python legacy, branding "Genesis", ni estructura obsoleta. Se extrae *cómo funciona*, *por qué persuade* y *qué problema resuelve*, y se reconstruye con identidad propia HSCSG v15 OS (TypeScript, local-first, specs OpenSpec).

---

## 1. Problema que resuelve y para quién

**Problema central:** Orquestación autónoma de agentes IA para tareas complejas, con:
- Sistema de skills modulares y auto-invocables
- Integración Telegram rica (HTML formatting, threading)
- Knowledge graph brain (ingestión, query, capture automático)
- Orquestación multi-agente (Ralph runner, presets)
- Community health sensing (AME-PC: FOT + 27 dominios arquetípicos)

**Para quién:**
- Equipos que necesitan **bot de asimilación autónoma** para Consorcio Alrac
- Nodos piloto (Feria, Samay, Colonya) que requieren notificaciones γ-CARMIS + governance alerts
- Comunidades regenerativas que necesitan **health sensing** (AME-PC adaptado a métricas HSCSG)

---

## 2. Flujo del usuario paso a paso (Core Loops)

| Loop | Componente Genesis | Mecánica extraída | Adaptación HSCSG |
|------|-------------------|-------------------|------------------|
| **Ingest** | `genesis-brain` (ingest mode) | File/URL → save temp → pipeline ingest → embed → graph update | `assimilation-pipeline` Fase 3: backup.md + integration.md + Spec OpenSpec |
| **Query** | `genesis-brain` (query mode) | Hybrid search (vector + graph + communities + chunks) → formatted response | `spec-indexer` + `triaxial-verification` (mental/sim/lab) |
| **Capture** | `genesis-brain` (capture/auto) | "remember this" → inline ingest → silent group ingest | `gamma-carmis` auto-capture overloads + `license-audit` auto-detect |
| **Notify** | `telegram-compose` | Rich HTML formatting → split >4096 chars → curl API → threading | `whatsapp-business` + `telegram` unified, γ-CARMIS alerts formatted |
| **Orchestrate** | `ralph-runner` + presets | Task → preset selection → loop execution → human-in-loop | `hscsg-orquestador-skills` router + `decision-ladder` timeouts |
| **Sense** | `AME-PC` (FOT + 27 domains) | 14 signal types × 5 FOT indicators + 378 domain metrics → correlation | `gamma-carmis-federated` ΣPᵢ monitoring + `planetary-boundaries` κ per 𝕮 |

---

## 3. Funciones núcleo vs. relleno

### Núcleo (extraer y reconstruir en TypeScript/HSCSG)

| Función Genesis | Mecánica pura | Módulo HSCSG destino |
|-----------------|---------------|---------------------|
| **Skill System** | Auto-invocation rules + sub-agent spawning + metadata (openclaw) | `hscsg-orquestador-skills` (router + γ-CARMIS internal per skill) |
| **Telegram Compose** | HTML formatting rules + escaping + 4096 split + threading + curl delivery | `genesis-zeitnus-telegram` + `genesis-zeitnus-whatsapp` (unified adapter) |
| **Genesis Brain** | Ingest (pipeline) + Hybrid search (vector+graph+communities) + Capture modes | `genesis-zeitnus-brain` (semantic-graph + spec-indexer + triaxial) |
| **Ralph Orchestration** | Presets (26+) → loop execution → human-in-loop → config ~/.ralph | `hscsg-orquestador-skills` + `decision-ladder` + `triaxial-arbiter` |
| **AME-PC** | FOT (5 indicators, hologram MIN) + 27 domains × 14 signals × 378 metrics → correlation | `gamma-carmis-federated` (ΣPᵢ) + `planetary-boundaries` (κ per 𝕮) + `ostrom-commons` governance |
| **3d-force-graph** | WebGL force-directed visualization of graph data | `genesis-zeitnus-3d` (React Three Fiber + spec-indexer visualization) |
| **Knowledge Graph Pipeline** | SurrealDB + embeddings + NARS truth values + community detection | `spec-indexer` + `credoSet.ts` (𝕮 registry) + `triaxial-verification` |

### Relleno (desechar o solo inspirar)

- Python legacy codebase (obsoleto, migrar a TypeScript)
- OpenClaw config/venv management (reemplazar por HSCSG local-first + pnpm)
- SurrealDB specific (reemplazar por `credoSet` registry + `spec-indexer` graph)
- NARS epistemic truth values (reemplazar por `triaxial-verification` mental/sim/lab)
- Telegram-only (añadir WhatsApp Business API para LATAM)
- "Obsolete" branding (reconstruir como Genesis-Zeitnus v1.0)

---

## 4. Mecánica de persuasión y monetización (adaptada a Consorcio Alrac)

| Elemento Genesis | Mecánica extraída | Adaptación Consorcio Alrac |
|------------------|-------------------|----------------------------|
| **Gancho** | "Tu cerebro externo autónomo" | "Bot de asimilación autónoma para Consorcio Alrac" |
| **Autoridad** | Skills auto-invocables + knowledge graph propio | Specs OpenSpec verificables triaxialmente + γ-CARMIS |
| **Prueba social** | Regen Tribes usage + 26 presets Ralph | Nodos piloto reales (Feria, Samay, Colonya) + 8 specs EBR |
| **Escasez/Urgen** | Auto-capture en grupo Regen Tribes | γ-CARMIS alerts en tiempo real (WhatsApp/Telegram) |
| **Monetización** | Open source (MIT/AGPL mix) | **Arquitectura anfibia**: ZNU postmonetario (default) ↔ USDC Nivel 3 (opcional) |
| **Retención** | Knowledge graph personal + auto-capture | AUT/CDS tracking + revenue split Amid (αʰ-weighted) |

---

## 5. Stack y piezas técnicas detectadas

| Componente | Tecnología Genesis | Extracción para HSCSG |
|------------|-------------------|----------------------|
| **Skills** | Python + OpenClaw metadata | TypeScript skills con `gammaCARMIS` interno + `credoSet` registry |
| **Telegram** | curl + HTML formatting + threading | Unified adapter (Telegram + WhatsApp Business) |
| **Brain** | SurrealDB + embeddings + NARS | `spec-indexer` graph + `credoSet` + `triaxial-verification` |
| **Orchestration** | Ralph (Claude backend) + 26 presets | `hscsg-orquestador-skills` router + `decision-ladder` |
| **AME-PC** | TypeScript/React + TTGM geometry | `gamma-carmis-federated` + `planetary-boundaries` κ per 𝕮 |
| **Visualization** | 3d-force-graph (Three.js) | `genesis-zeitnus-3d` (React Three Fiber + spec-indexer) |
| **Pipeline** | Python + SurrealDB + embeddings | TypeScript + `spec-indexer` + `triaxial-verification` |
| **Config** | OpenClaw ~/.openclaw/ | HSCSG local-first (pnpm workspaces) |
| **Deployment** | Manual + Telegram bot | Vercel (como Marca-Blanca) + nodos piloto |

---

## 6. Debilidades y huecos del original (oportunidades HSCSG)

| Debilidad Genesis | Hueco | Mejora Genesis-Zeitnus |
|-------------------|-------|------------------------|
| **Python legacy** (obsoleto) | No portable, venv hell | **TypeScript nativo** + pnpm workspaces |
| **Solo Telegram** | No LATAM (WhatsApp) | **Unified adapter** Telegram + WhatsApp Business |
| **SurrealDB lock-in** | Vendor lock-in, hosting | `credoSet` registry + `spec-indexer` graph (portable) |
| **NARS truth values** | Propietario, no estándar | **Triaxial verification** (Mental/Sim/Lab) = estándar HSCSG |
| **Ralph = Claude only** | Vendor lock-in | `hscsg-orquestador-skills` router (model-agnostic) |
| **AME-PC = comunidad** | No nodos soberanos | **γ-CARMIS federado** + trustlines simétricas |
| **Sin specs formales** | No verificable | **OpenSpec** + triaxial verification (Definition of Done) |
| **Sin arquitectura anfibia** | Solo post-monetario implícito | **valueDual.ts** ZNU ↔ USDC N3 via priceParity |
| **Sin γ-CARMIS** | No auto-reconfig | **γ-CARMIS federado** ΣPᵢ monitoring + reconfig auto |
| **Sin license audit** | Riesgo legal | `license-audit` Fase 2 obligatoria en asimilación |

---

## 7. Ángulo de diferenciación en una frase

> **Genesis-Zeitnus-Bot = Bot de asimilación autónoma que combina skills auto-invocables (Genesis) + kernel HSCSG verificable (triaxial/γ-CARMIS) + arquitectura anfibia (ZNU/USDC) + deployment Vercel — para que cada nodo del Consorcio Alrac asimile, verifique y despliegue proyectos de forma autónoma.**

---

## 8. Nombre y propuesta de valor propios (voz HSCSG)

**Nombre:** `Genesis-Zeitnus-Bot` (repo) / `genesis-zeitnus-*` (paquetes `@hscsg/*`)

**Propuesta de valor:**
> "El primer bot de asimilación autónoma post-monetario: clona un repo, detecta su mecánica vía skills auto-invocables, genera specs OpenSpec verificables triaxialmente, y lo despliega en tu nodo del Consorcio Alrac con arquitectura anfibia (ZNU por defecto, USDC Nivel 3 opcional) — todo notificado por WhatsApp/Telegram con γ-CARMIS alerts en tiempo real."

---

## 9. Confirmación de alcance MVP (Genesis-Zeitnus-Bot)

### Módulos MVP (Fase 1 - Core Fusion)
- [ ] `genesis-zeitnus-telegram` — Unified adapter (Telegram + WhatsApp Business) + formatting
- [ ] `genesis-zeitnus-brain` — Skill registry + spec-indexer + triaxial query
- [ ] `genesis-zeitnus-orchestration` — Router + presets (portados de Ralph) + decision-ladder
- [ ] `genesis-zeitnus-assimilation` — Pipeline 8 fases + backup.md + integration.md + Spec OpenSpec
- [ ] `genesis-zeitnus-ame` — γ-CARMIS federado + planetary boundaries κ + Ostrom commons
- [ ] `genesis-zeitnus-3d` — Spec-indexer visualization (React Three Fiber)

### Módulos MVP (Fase 2 - Integración Kernel)
- [ ] `packages/hscsg-kernel` — loopEngine + γ-CARMIS + triaxial + boundaries.ts (ya existe)
- [ ] `packages/genesis-zeitnus-core` — Fusion adapter (skills → HSCSG modules)
- [ ] `openspec/specs/genesis-zeitnus-*.md` — 6 specs con funtores + 𝕮 + triaxial
- [ ] `vercel.json` + `vercel deploy` — Deployment automático

### Módulos MVP (Fase 3 - Pilotos)
- [ ] Deploy Vercel + dominio `genesis-zeitnus.vercel.app`
- [ ] Nodos piloto: Feria (inventory alerts), Samay (governance alerts), Colonya (allocation alerts)
- [ ] `scripts/lab-verify.sh` automatizado con γ-CARMIS + triaxial

---

## 10. Vasos Comunicantes Obligatorios (Cross-Repo Genesis-Zeitnus)

| Contexto | Formato de cita | Ejemplo |
|----------|-----------------|---------|
| Skill Genesis | `[gen:skill:<nombre>]` | `[gen:skill:telegram-compose]` |
| Brain Query | `[gen:brain:query]` | `[gen:brain:hybrid-search]` |
| Orchestration | `[gen:ralph:preset:<nombre>]` | `[gen:ralph:preset:tdd]` |
| AME-PC | `[gen:ame:fot|domain:<id>]` | `[gen:ame:fot:psychological-safety]` |
| Skill HSCSG | `[hscsg:<skill>]` | `[hscsg:orquestador-skills]` |
| Kernel | `[alraico:loopEngine]` | `[alraico:gamma-carmis]` |
| Spec OpenSpec | `[spec:genesis-zeitnus-<modulo>]` | `[spec:genesis-zeitnus-telegram]` |
| Vaso común | `[repo:genesis-zeitnus-bot]` | `[repo:genesis-zeitnus-bot]` |

---

*Documento generado aplicando metodología **roba-como-artista** (Paso 2 Desarme) sobre **Genesis Zero Bot Obsolete** + **Marca-Blanca-Zeitnus**. Mecánica extraída, disfraz descartado. Reconstruido para **Genesis-Zeitnus-Bot** con arquitectura HSCSG v15 OS.*