---
name: genesis-zeitnus-scaffolding
description: "Scaffolding requirements para Genesis-Zeitnus-Bot: package.json, tsconfig, 6 packages, scripts. Usa cuando necesites inicializar el monorepo TypeScript desde cero."
---

# Genesis-Zeitnus-Bot Scaffolding Requirements

## Objetivo
Crear estructura base runnable para Genesis-Zeitnus-Bot (monorepo TypeScript + pnpm) a partir de los 6 specs OpenSpec ya definidos.

---

## 1. package.json (Raíz)

```json
{
  "name": "genesis-zeitnus-bot",
  "version": "0.1.0",
  "private": true,
  "description": "Fusion Genesis Zero Bot + Marca-Blanca-Zeitnus: autonomous assimilation bot with HSCSG kernel",
  "scripts": {
    "dev": "concurrently \"pnpm:dev:*\"",
    "dev:telegram": "pnpm --filter genesis-zeitnus-telegram dev",
    "dev:brain": "pnpm --filter genesis-zeitnus-brain dev",
    "dev:orchestration": "pnpm --filter genesis-zeitnus-orchestration dev",
    "dev:assimilation": "pnpm --filter genesis-zeitnus-assimilation dev",
    "dev:ame": "pnpm --filter genesis-zeitnus-ame dev",
    "dev:3d": "pnpm --filter genesis-zeitnus-3d dev",
    "build": "pnpm -r build",
    "test": "pnpm -r test",
    "lint": "pnpm -r lint",
    "typecheck": "pnpm -r typecheck",
    "verify:triaxial": "pnpm --filter genesis-zeitnus-telegram verify:triaxial && pnpm --filter genesis-zeitnus-brain verify:triaxial && pnpm --filter genesis-zeitnus-orchestration verify:triaxial && pnpm --filter genesis-zeitnus-assimilation verify:triaxial && pnpm --filter genesis-zeitnus-ame verify:triaxial && pnpm --filter genesis-zeitnus-3d verify:triaxial",
    "db:push": "pnpm --filter genesis-zeitnus-brain db:push",
    "db:studio": "pnpm --filter genesis-zeitnus-brain db:studio"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "concurrently": "^8.2.2",
    "typescript": "^5.3.0",
    "vitest": "^1.0.0",
    "eslint": "^8.55.0",
    "@typescript-eslint/eslint-plugin": "^6.13.0",
    "@typescript-eslint/parser": "^6.13.0"
  },
  "engines": {
    "node": ">=20.0.0",
    "pnpm": ">=8.0.0"
  },
  "packageManager": "pnpm@8.10.0"
}
```

---

## 2. pnpm-workspace.yaml

```yaml
packages:
  - "packages/*"
  - "skills/*"
```

---

## 3. tsconfig.json (Base)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "baseUrl": ".",
    "paths": {
      "@genesis-zeitnus/*": ["packages/*/src"],
      "@genesis-zeitnus/skills/*": ["skills/*/src"]
    }
  },
  "include": ["packages/**/*", "skills/**/*", "src/**/*"],
  "exclude": ["node_modules", "dist", "build"]
}
```

---

## 4. Estructura de Paquetes (6 módulos)

```
packages/
├── genesis-zeitnus-telegram/     # Unified Messaging Adapter
│   ├── src/
│   │   ├── adapter.ts            # UnifiedMessenger class
│   │   ├── formatting.ts         # HTML formatting + WhatsApp strip
│   │   ├── whatsapp.ts           # WhatsApp Business API
│   │   ├── gamma-alerts.ts       # γ-CARMIS alert formatting
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── genesis-zeitnus-brain/        # Skill Registry + Spec-Indexer + Triaxial Query
│   ├── src/
│   │   ├── skill-registry.ts     # SkillRegistry class
│   │   ├── spec-indexer.ts       # SpecIndexer graph
│   │   ├── triaxial-query.ts     # TriaxialQueryEngine
│   │   ├── ingestion-pipeline.ts # IngestionPipeline class
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── genesis-zeitnus-orchestration/ # Router + Presets + Decision Ladder + Arbiter
│   ├── src/
│   │   ├── router.ts             # OrchestrationRouter
│   │   ├── presets/              # 26 preset definitions
│   │   ├── decision-ladder.ts    # DecisionLadderEngine
│   │   ├── triaxial-arbiter.ts   # TriaxialArbiter
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── genesis-zeitnus-assimilation/  # Pipeline 8 Fases
│   ├── src/
│   │   ├── pipeline.ts           # runAssimilationPipeline
│   │   ├── phases.ts             # 8 phase functions
│   │   ├── license-audit.ts      # LicenseAudit class
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── genesis-zeitnus-ame/           # γ-CARMIS Federado + AME-PC Mapping
│   ├── src/
│   │   ├── fot-to-gamma.ts       # FOT → γ-CARMIS overloads
│   │   ├── domain-mapper.ts      # 27 domains → overloads
│   │   ├── correlation-engine.ts # Barn raising / decline warnings
│   │   ├── ostrom-governance.ts  # Nested circles + consent
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
└── genesis-zeitnus-3d/            # Spec-Indexer Visualization (R3F)
    ├── src/
    │   ├── SpecGraph.tsx         # Canvas + Force Layout
    │   ├── CredoGraph.tsx        # CredoSet visualization
    │   ├── FOTGraph.tsx          # FOT/Domain visualization
    │   ├── force-layout.ts       # ForceLayout3D class
    │   ├── progressive-loading.ts # ProgressiveLoader class
    │   ├── DetailPanel.tsx       # Triaxial detail panel
    │   └── index.ts
    ├── package.json
    └── tsconfig.json
```

---

## 5. Package.json Template (por paquete)

```json
{
  "name": "@genesis-zeitnus/<module-name>",
  "version": "0.1.0",
  "type": "module",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc && tsc -p tsconfig.build.json",
    "test": "vitest run",
    "lint": "eslint src --ext .ts,.tsx",
    "typecheck": "tsc --noEmit",
    "verify:triaxial": "vitest run --config vitest.triaxial.config.ts"
  },
  "dependencies": {
    "zod": "^3.22.0",
    "fast-check": "^3.15.0"
  },
  "devDependencies": {
    "@genesis-zeitnus/types": "workspace:*",
    "typescript": "^5.3.0",
    "vitest": "^1.0.0",
    "tsx": "^4.7.0"
  }
}
```

---

## 6. Pasos de Ejecución (Orden)

```bash
# 1. Crear archivos base
# (copiar package.json, pnpm-workspace.yaml, tsconfig.json a raíz)

# 2. Crear estructura de carpetas
mkdir -p packages/genesis-zeitnus-{telegram,brain,orchestration,assimilation,ame,3d}/src
mkdir -p skills/genesis-zeitnus-{telegram,brain,orchestration,assimilation,ame,3d}/src

# 3. Crear package.json y tsconfig.json en cada paquete
# (usar template arriba)

# 4. Instalar dependencias
pnpm install

# 5. Verificar TypeScript compila
pnpm typecheck

# 6. Correr tests
pnpm test

# 7. Desarrollo (levantar todos los servicios)
pnpm dev
```

---

## 7. Variables de Entorno Requeridas (.env.example)

```bash
# Telegram
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
TELEGRAM_THREAD_ID=optional_thread_id

# WhatsApp Business
WHATSAPP_ACCESS_TOKEN=your_access_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_id
WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_verify_token

# OpenRouter (para LLM classification en router)
OPENROUTER_API_KEY=your_key

# SurrealDB (para genesis-brain legacy, opcional)
SURREAL_PASS=your_pass

# GitHub (para asimilación de repos)
GITHUB_TOKEN=your_token

# Notificaciones
GENESIS_NOTIFY_CHAT_ID=your_notify_chat_id
```

---

## 8. Comandos de Verificación Triaxial

```bash
# Verificar todos los módulos
pnpm verify:triaxial

# Verificar módulo específico
pnpm --filter genesis-zeitnus-telegram verify:triaxial
pnpm --filter genesis-zeitnus-brain verify:triaxial
pnpm --filter genesis-zeitnus-orchestration verify:triaxial
pnpm --filter genesis-zeitnus-assimilation verify:triaxial
pnpm --filter genesis-zeitnus-ame verify:triaxial
pnpm --filter genesis-zeitnus-3d verify:triaxial
```

---

## 9. Próximos Pasos Post-Scaffolding

1. **Implementar unified messaging adapter** (`packages/genesis-zeitnus-telegram/src/adapter.ts`)
2. **Portar 26 presets Ralph** → `skills/hscsg-orquestador-skills/presets/`
3. **Implementar force layout + R3F components** (`packages/genesis-zeitnus-3d/src/`)
4. **Configurar Vercel + WhatsApp Business webhook** (`vercel.json`)
5. **Deploy nodos piloto** (Feria, Samay, Colonya) con γ-CARMIS alerts

---

*Skill generada para documentar requirements de scaffolding antes de implementar Genesis-Zeitnus-Bot.*