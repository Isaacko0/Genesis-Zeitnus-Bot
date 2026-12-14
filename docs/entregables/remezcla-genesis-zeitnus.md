# Remezcla MVP: Genesis-Zeitnus-Bot — Fusión Genesis + Marca-Blanca-Zeitnus

> **Principio:** Qué se queda de cada uno, qué se elimina, qué se mejora. Adaptación cultural LATAM: WhatsApp primero, arquitectura anfibia nativa (ZNU/USDC), tono cercano. Ángulo en una frase.

---

## 1. Qué se queda de GENESIS (Core Mechanics)

| Componente Genesis | Estado en HSCSG | Acción |
|-------------------|-----------------|--------|
| **Skill System** (auto-invocation + metadata) | ✅ `hscsg-orquestador-skills` existe | **Portar a TS**: skills como 𝕮 con `gammaCARMIS` interno + `credoSet` registry |
| **Telegram Compose** (HTML formatting + split + threading) | 🟡 Parcial en `genesis-zeitnus-telegram` | **Completar + WhatsApp**: unified adapter (Telegram + WhatsApp Business) |
| **Genesis Brain** (ingest + hybrid search + capture) | 🟡 `spec-indexer` + `credoSet` existen | **Fusionar**: skill registry + spec-indexer graph + triaxial query |
| **Ralph Orchestration** (presets + loop + human-in-loop) | ✅ `hscsg-orquestador-skills` + `decision-ladder` | **Portar presets**: 26+ presets → HSCSG router + `decision-ladder` timeouts |
| **AME-PC** (FOT + 27 domains + correlation) | 🟡 `gamma-carmis-federated` + `planetary-boundaries` | **Mapear**: FOT → ΣPᵢ monitoring; 27 domains → Ostrom commons governance |
| **3d-force-graph** (WebGL visualization) | 🟡 `genesis-zeitnus-3d` planeado | **Implementar**: React Three Fiber + spec-indexer visualization |
| **Knowledge Graph Pipeline** (SurrealDB + embeddings) | 🟡 `spec-indexer` + `credoSet` | **Reemplazar SurrealDB**: `credoSet` registry + `spec-indexer` graph |

---

## 2. Qué se queda de MARCA-BLANCA-ZEITNUS (Kernel + Deployment)

| Componente Marca-Blanca | Estado | Acción |
|------------------------|--------|--------|
| **HSCSG Kernel** (loopEngine + γ-CARMIS + triaxial + boundaries.ts) | ✅ Core existe | **Base obligatoria** — todo módulo hereda esto |
| **Specs OpenSpec** (frontmatter + funtores + triaxial + anti-rules) | ✅ 19 specs existen | **Formato obligatorio** — todos los specs Genesis-Zeitnus siguen esto |
| **Arquitectura Anfibia** (valueDual.ts ZNU ↔ USDC N3) | ✅ `packages/arm-core` | **Herencia obligatoria** — `nodeMode` en store + `/agencia` toggle |
| **Vercel Deployment** (static SPA + vercel.json) | ✅ `marca-blanca-zeitnus.vercel.app` | **Deployment estándar** — `vercel deploy` automático |
| **Asimilación Pipeline** (8 fases + backup.md + integration.md) | ✅ `hscsg-unified-assimilation-science` | **Metodología obligatoria** — Fase 0-8 para cada proyecto nuevo |
| **Nodos Piloto** (Feria, Samay, Colonya + health checks) | 🟡 3/6 activos | **Activar 6** — ArchiDiagram, Febhouse, Memegen |
| **Skills HSCSG** (orquestador, repo-assimilation, document-architect) | ✅ 15+ skills | **Orquestador principal** — router para skills Genesis-Zeitnus |

---

## 3. Qué se ELIMINA (Disfraz de ambos)

| De Genesis | Por qué | Sustitución |
|------------|---------|-------------|
| Python legacy codebase | Obsoleto, venv hell, no portable | **TypeScript nativo** + pnpm workspaces |
| OpenClaw config/venv | Propietario, complejo | **HSCSG local-first** (pnpm + pnpm workspaces) |
| SurrealDB | Vendor lock-in, hosting cost | `credoSet` registry + `spec-indexer` graph |
| NARS truth values | Propietario, no estándar | **Triaxial verification** (Mental/Sim/Lab) |
| Ralph = Claude only | Vendor lock-in | `hscsg-orquestador-skills` router (model-agnostic) |
| Telegram-only | No LATAM (WhatsApp 90%+ penetración) | **Unified adapter** Telegram + WhatsApp Business |
| "Obsolete" branding | Confunde, no profesional | **Genesis-Zeitnus v1.0** (nueva identidad) |
| Python skills | No portable, no type-safe | **TypeScript skills** con `gammaCARMIS` interno |

| De Marca-Blanca | Por qué | Sustitución |
|-----------------|---------|-------------|
| Sin bot de notificaciones | No real-time alerts | **Genesis-Zeitnus-Bot** (Telegram + WhatsApp) |
| Asimilación manual | Lenta, propensa a errores | **Bot autónomo** que ejecuta pipeline 8 fases |
| Solo Vercel deployment | No nodos piloto locales | **Nodos piloto reales** (ESP32, Pi, Server) + health checks |
| Specs sin skill system | No auto-ejecutables | **Skills = 𝕮 con γ-CARMIS interno** auto-ejecutables |

---

## 4. Qué se MEJORA (Fusión + Adaptación LATAM)

### 4.1 Arquitectura Híbrida: Genesis Skills → HSCSG Modules

```mermaid
graph TB
    subgraph "Genesis Layer (Skills Auto-invocables)"
        G1[telegram-compose] --> G2[genesis-brain]
        G2 --> G3[ralph-orchestration]
        G3 --> G4[ame-pc-sensing]
    end
    
    subgraph "HSCSG Kernel (Verificable)"
        H1[loopEngine + γ-CARMIS]
        H2[triaxial-verification]
        H3[boundaries.ts fail-closed]
        H4[credoSet registry]
    end
    
    subgraph "Genesis-Zeitnus Modules (𝕮 con γ-CARMIS)"
        M1[genesis-zeitnus-telegram]
        M2[genesis-zeitnus-brain]
        M3[genesis-zeitnus-orchestration]
        M4[genesis-zeitnus-assimilation]
        M5[genesis-zeitnus-ame]
        M6[genesis-zeitnus-3d]
    end
    
    G1 -.->|port to TS| M1
    G2 -.->|fusion| M2
    G3 -.->|port presets| M3
    G4 -.->|map to ΣPᵢ| M5
    
    H1 -.->|base| M1
    H1 -.->|base| M2
    H1 -.->|base| M3
    H1 -.->|base| M4
    H1 -.->|base| M5
    H1 -.->|base| M6
```

### 4.2 Adaptación Cultural LATAM

| Aspecto | Genesis | Marca-Blanca | Genesis-Zeitnus |
|---------|---------|--------------|-----------------|
| **Comunicación** | Solo Telegram | Web only | **WhatsApp Business API (primario) + Telegram (secundario)** |
| **Moneda** | Implícito post-monetario | ZNU/USDC anfibio | **Arquitectura anfibia nativa** (valueDual.ts) |
| **Pagos** | N/A | Crypto/USDC | **Pagos locales**: SPEI (MX), PIX (BR), transferencias (AR/CO/CL), efectivo OXXO/7-Eleven |
| **Tono** | Técnico/Inglés | Académico/ES | **Cercano, directo, español neutro latino**: "asimila", "verifica", "despliega" |
| **Onboarding** | Manual OpenClaw | Git clone + npm | **5 min**: `git clone` → `pnpm i` → `pnpm dev` → bot activo |
| **Comunidad** | Regen Tribes (Telegram) | Consorcio Alrac | **Federación Consorcio** + nodos piloto reales |

### 4.3 Mejoras Técnicas Clave

| Mejora | Implementación |
|--------|----------------|
| **Unified Messaging Adapter** | `GenesisZeitnusMessenger` class → `sendTelegram()` + `sendWhatsApp()` con mismo formatting |
| **Skill = 𝕮 con γ-CARMIS** | Cada skill declara `credoSet`, `harmony`, `kappa`, `gammaCARMIS` interno |
| **Presets Ralph → HSCSG Router** | 26 presets mapeados a `hscsg-orquestador-skills` router con `decision-ladder` |
| **AME-PC → γ-CARMIS Federado** | FOT indicators → ΣPᵢ monitoring; 27 domains → Ostrom commons governance |
| **SurrealDB → credoSet + spec-indexer** | Graph portable, sin vendor lock-in, triaxial verified |
| **Ralph Presets → HSCSG Router** | 26 presets mapeados: TDD, adversarial-review, socratic, mob-programming, etc. |
| **WhatsApp Business Integration** | `whatsapp-business` adapter con mismo formatting que Telegram |

---

## 5. Plan de Módulos Genesis-Zeitnus (6 paquetes `@hscsg/genesis-zeitnus-*`)

| # | Paquete | 𝕮_fuente | αʰ | κ | Capa | Spec OpenSpec |
|---|---------|----------|-----|---|------|---------------|
| 1 | `genesis-zeitnus-telegram` | `C_GZ_Telegram` | 0.85 | 0.55 | 2 | `genesis-zeitnus-telegram.md` |
| 2 | `genesis-zeitnus-brain` | `C_GZ_Brain` | 0.82 | 0.55 | 2 | `genesis-zeitnus-brain.md` |
| 3 | `genesis-zeitnus-orchestration` | `C_GZ_Orch` | 0.80 | 0.60 | 2 | `genesis-zeitnus-orchestration.md` |
| 4 | `genesis-zeitnus-assimilation` | `C_GZ_Assim` | 0.83 | 0.55 | 2 | `genesis-zeitnus-assimilation.md` |
| 5 | `genesis-zeitnus-ame` | `C_GZ_AME` | 0.81 | 0.50 | 0/1/4 | `genesis-zeitnus-ame.md` |
| 6 | `genesis-zeitnus-3d` | `C_GZ_3D` | 0.78 | 0.60 | 0 | `genesis-zeitnus-3d.md` |

### Funtores de Transducción (Genesis → HSCSG)

| Funtor | Genesis Source | € | HSCSG Target | Spec |
|--------|----------------|---|--------------|------|
| `F_TELEGRAM_UNIFIED` | telegram-compose | `C_Messaging` | genesis-zeitnus-telegram | `genesis-zeitnus-telegram.md` |
| `F_BRAIN_REGISTRY` | genesis-brain | `C_Knowledge` | genesis-zeitnus-brain + spec-indexer | `genesis-zeitnus-brain.md` |
| `F_RALPH_PRESETS` | ralph presets | `C_Orchestration` | hscsg-orquestador-skills | `genesis-zeitnus-orchestration.md` |
| `F_ASSIMILATION_PIPE` | manual → bot | `C_Assimilation` | genesis-zeitnus-assimilation | `genesis-zeitnus-assimilation.md` |
| `F_AME_GAMMA` | AME-PC FOT | `C_Health` | γ-CARMIS federado | `genesis-zeitnus-ame.md` |
| `F_3D_SPEC_INDEXER` | 3d-force-graph | `C_Visualization` | genesis-zeitnus-3d | `genesis-zeitnus-3d.md` |

---

## 6. Checklist Lanzamiento Genesis-Zeitnus-Bot (MVP)

### Core Fusion (6 módulos)
- [ ] 6 specs OpenSpec creadas en `openspec/specs/genesis-zeitnus-*.md`
- [ ] 6 módulos TypeScript en `packages/genesis-zeitnus-*` + `skills/genesis-zeitnus-*`
- [ ] Unified messaging adapter (Telegram + WhatsApp Business) funcional
- [ ] 26 presets Ralph mapeados a `hscsg-orquestador-skills` router
- [ ] AME-PC FOT → γ-CARMIS federado ΣPᵢ monitoring
- [ ] Spec-indexer visualization (React Three Fiber) básico

### Verificación Triaxial
- [ ] **Mental**: `npx tsc --noEmit` + `madge --circular` + `openspec validate` → 0 errores
- [ ] **Simulación**: `fast-check` property tests + 4-agent scenarios (Genesis-Zeitnus scenarios)
- [ ] **Laboratorio**: Deploy Vercel + 3 nodos piloto con health checks + γ-CARMIS alerts

### 20-Límites + Leyes MJ
- [ ] `npx eslint --plugin alraico src/` → 0 violations L1,L5,L6,L7,L9,L14,L20
- [ ] `verifyAutCds()` → true para cada módulo
- [ ] `boundaries.ts` deny rules pass (incluyendo nuevos módulos)

### Despliegue
- [ ] Vercel deploy automático (`vercel.json` + GitHub Actions)
- [ ] Dominio `genesis-zeitnus.vercel.app` activo
- [ ] 3 nodos piloto recibiendo γ-CARMIS alerts (WhatsApp + Telegram)
- [ ] Bot ejecutando asimilación autónoma de un proyecto de prueba

---

## 7. Próximos Pasos Inmediatos

1. **Crear 6 specs OpenSpec** → `openspec/specs/genesis-zeitnus-*.md`
2. **Implementar unified messaging adapter** → `packages/genesis-zeitnus-telegram/src/adapter.ts`
3. **Portar 26 presets Ralph** → `skills/hscsg-orquestador-skills/presets/`
4. **Mapear AME-PC → γ-CARMIS** → `packages/genesis-zeitnus-ame/src/fot-to-gamma.ts`
5. **Crear skill registry** → `packages/genesis-zeitnus-core/src/skill-registry.ts`
6. **Configurar Vercel + WhatsApp Business** → `vercel.json` + webhook endpoints

---

*Remezcla generada aplicando **roba-como-artista** (Paso 3) sobre **mapa-mecanica-genesis.md** + **Marca-Blanca-Zeitnus architecture** + **HSCSG v15 OS**. Listo para confirmar alcance MVP y construir specs OpenSpec + módulos TypeScript.*