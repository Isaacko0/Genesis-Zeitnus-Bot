---
spec: genesis-zeitnus-brain
version: 1.0.0
layer: 2
credoSet: C_GZ_Brain
harmony: 0.82
kappa: 0.55
transducesFrom:
  - source: "Genesis Zero Bot — genesis-brain skill (ingest + hybrid search + capture modes)"
    functor: "F_Genesis_Brain"
  - source: "Genesis Zero Bot — semantic-graph pipeline (SurrealDB + embeddings + NARS)"
    functor: "F_Genesis_SemanticGraph"
  - source: "HSCSG v15 OS — spec-indexer + credoSet.ts + triaxial-verification"
    functor: "F_HSCSG_Brain"
transducesTo:
  - target: "packages/genesis-zeitnus-brain/src/skill-registry.ts"
    functor: "F_Brain_SkillRegistry"
  - target: "packages/genesis-zeitnus-brain/src/spec-indexer.ts"
    functor: "F_Brain_SpecIndexer"
  - target: "packages/genesis-zeitnus-brain/src/triaxial-query.ts"
    functor: "F_Brain_TriaxialQuery"
  - target: "packages/genesis-zeitnus-brain/src/ingestion-pipeline.ts"
    functor: "F_Brain_Ingestion"
  - target: "skills/genesis-zeitnus-brain/SKILL.md"
    functor: "F_Brain_Skill"
  - target: "openspec/specs/genesis-zeitnus-telegram.md (notifications)"
    functor: "F_Brain_Notify"
verification:
  mental: "typescript types compile + skill registry loads + spec-indexer graph valid + triaxial query types"
  simulation: "fast-check: ingest → index → query → triaxial verify (1000+ docs × 3 modes)"
  laboratory: "Ingest PDF/URL → spec-indexer updates → triaxial query returns verified results + telegram notify"
antiRules:
  - "FCP: no 'SurrealDB lock-in' — portable spec-indexer + credoSet registry"
  - "TAD: no delayed indexing — async indexing OK, but query must see latest"
  - "HD: no copiar NARS truth values — triaxial verification (mental/sim/lab) es estándar HSCSG"
  - "L5: no PI violation — brain DECLARA incapacidadDeclarada[] (embedding limits, hallucination risk)"
  - "L14: no 'KnowledgeBrain' como identidad — resolver knowledge-graph, no naming"
---

# GENESIS-ZEITNUS-BRAIN: Skill Registry + Spec-Indexer + Triaxial Query

## Propósito
Fusionar el **genesis-brain** (ingestión documental, hybrid search vector+graph+communities, capture modes) con el **kernel HSCSG** (spec-indexer graph, credoSet registry, triaxial-verification) para crear un **cerebro de asimilación autónoma** que:
- Ingiere proyectos/repos → genera specs OpenSpec + backup.md + integration.md
- Registra skills como 𝕮 con γ-CARMIS interno
- Responde queries con verificación triaxial (mental/sim/lab)
- Notifica via unified messaging (Telegram/WhatsApp)

## 𝕮 Brain / Cerebro de Asimilación (CredoSet)
```typescript
interface BrainCredoSet {
  id: "C_GZ_Brain";
  observer: "Genesis-Zeitnus-Bot / Nodos Piloto";
  domain: "Cerebro de asimilación autónoma (Capa 2 - Interoperabilidad)";
  elements: [
    "SkillRegistry: skills como 𝕮 registradas (credoSet + gammaCARMIS + harmony/kappa)",
    "SpecIndexer: grafo de specs OpenSpec (nodos = specs, edges = funtores + vasos comunicantes)",
    "TriaxialQuery: query mode → mental (spec coherence) + sim (property tests) + lab (deploy metrics)",
    "IngestionPipeline: repo/doc → backup.md + integration.md + Spec OpenSpec (Fase 3 asimilación)",
    "SkillRegistry: auto-discovery de skills en skills/ + skills-archive/ + validación γ-CARMIS",
    "CaptureMode: auto-ingest de decisiones EBD/DV/KPI + vasos comunicantes",
    "TelegramNotify: notifica ingest/query/capture completados via unified adapter"
  ];
  harmony: 0.82;
  kappa: 0.55;
  incapacidadDeclarada: [
    "Embedding quality depende del modelo (OpenRouter API key required)",
    "Hallucination risk en natural language answers → triaxial verification obligatoria",
    "Graph traversal depth limitado a 2 hops para performance",
    "Community detection (Louvain) aproximado, no determinístico",
    "Ingestion de binarios grandes (>50MB) requiere chunking manual"
  ];
  relations: [
    { to: "C_GZ_Telegram", type: "notifies", strength: 0.9 },
    { to: "C_GZ_Assimilation", type: "drives", strength: 0.95 },
    { to: "C_GZ_Assimilation", type: "validates", strength: 0.9 },
    { to: "C_GZ_Orchestration", type: "provides_skills", strength: 0.85 },
    { to: "C_Gamma_Carmis_Federated", type: "reports_overloads", strength: 0.8 }
  ];
}
```

## Tipos Principales

```typescript
// Skill como 𝕮 (extendiendo credoSet base)
export interface SkillCredoSet {
  skillId: string;              // ej: "genesis-zeitnus-telegram"
  name: string;
  description: string;
  credoSet: CredoSet;           // harmony, kappa, elements[], relations[]
  gammaCARMIS: GammaCarmisConfig; // overload thresholds, reconfig actions
  verification: VerificationConfig; // mental/sim/lab commands
  metadata: SkillMetadata;      // version, author, license, dependencies
  verified: boolean;            // Triaxial passed
}

// Spec-Indexer Graph Node
export interface SpecNode {
  specId: string;               // ej: "genesis-zeitnus-telegram"
  specPath: string;             // "openspec/specs/genesis-zeitnus-telegram.md"
  credoSet: CredoSet;           // Parsed from frontmatter
  funtores: Funtor[];           // transducesFrom/To parsed
  verification: VerificationStatus; // mental/sim/lab status
  vasosComunicantes: Vaso[];    // Cross-references extracted
  lastVerified: string;         // ISO timestamp
  hash: string;                 // Content hash for change detection
}

// Spec-Indexer Graph Edge (Funtor)
export interface SpecEdge {
  from: string;                 // source specId
  to: string;                   // target specId
  functor: string;              // ej: "F_TELEGRAM_UNIFIED"
  creedoSet: string;            // € creedoSet
  strength: number;             // 0-1
  verified: boolean;            // Triaxial verified
}

// Triaxial Query Result
export interface TriaxialQueryResult {
  query: string;
  mode: 'mental' | 'simulation' | 'laboratory' | 'full';
  mental?: MentalResult;
  simulation?: SimulationResult;
  laboratory?: LaboratoryResult;
  synthesis: string;            // Natural language synthesis
  confidence: number;           // 0-1 fused score
  sources: SourceRef[];         // Specs, skills, docs referenced
  vasosComunicantes: Vaso[];    // Cross-references
}

export interface MentalResult {
  specCoherence: boolean;       // OpenSpec frontmatter valid
  typeChecking: boolean;        // TypeScript compiles
  circularDeps: boolean;        // No circular dependencies
  funtorValidity: boolean;      // Funtors reference valid specs
  specCompleteness: number;     // 0-1 score
}

export interface SimulationResult {
  propertyTestsPassed: number;
  propertyTestsTotal: number;
  agentScenariosPassed: number;
  agentScenariosTotal: number;
  chaosTestsPassed: boolean;
}

export interface LaboratoryResult {
  deployStatus: 'success' | 'failed' | 'partial';
  healthChecks: HealthCheck[];
  gammaCarmisMetrics: GammaCarmisMetrics;
  triaxialVerificationLogs: string[];
}
```

## Skill Registry (Auto-discovery + Validation)

```typescript
// packages/genesis-zeitnus-brain/src/skill-registry.ts

export class SkillRegistry {
  private skills: Map<string, SkillCredoSet> = new Map();
  private gammaCarmis: GammaCarmisFederated;
  
  constructor(gammaCarmis: GammaCarmisFederated) {
    this.gammaCarmis = gammaCarmis;
  }
  
  // Auto-discover skills en skills/ + skills-archive/
  async discoverSkills(skillsDir: string): Promise<SkillCredoSet[]> {
    const skillDirs = await fs.readdir(skillsDir, { withFileTypes: true });
    const skills: SkillCredoSet[] = [];
    
    for (const dir of skillDirs.filter(d => d.isDirectory())) {
      const skillPath = path.join(skillsDir, dir.name);
      const skill = await this.loadSkill(skillPath);
      if (skill) {
        // Validar γ-CARMIS interno
        const validation = await this.validateGammaCarmis(skill);
        if (validation.passed) {
          this.skills.set(skill.skillId, skill);
          skills.push(skill);
        } else {
          // Report overload to γ-CARMIS federado
          this.gammaCarmis.reportOverload({
            module: `skill-${skill.skillId}`,
            kappa: skill.credoSet.kappa,
            alphaH: skill.credoSet.harmony,
            trigger: 'skill-validation-failed',
            details: validation.errors
          });
        }
      }
    }
    
    return skills;
  }
  
  // Validar skill contra γ-CARMIS interno
  private async validateGammaCarmis(skill: SkillCredoSet): Promise<ValidationResult> {
    const errors: string[] = [];
    
    // Verificar harmony > kappa
    if (skill.credoSet.harmony <= skill.credoSet.kappa) {
      errors.push(`Harmony (${skill.credoSet.harmony}) must exceed kappa (${skill.credoSet.kappa})`);
    }
    
    // Verificar γ-CARMIS config presente
    if (!skill.gammaCARMIS || !skill.gammaCARMIS.overloadThresholds) {
      errors.push('Missing gammaCARMIS config with overloadThresholds');
    }
    
    // Verificar verification config
    if (!skill.verification || !skill.verification.mental) {
      errors.push('Missing verification.mental command');
    }
    
    return { passed: errors.length === 0, errors };
  }
  
  // Obtener skill por ID
  getSkill(skillId: string): SkillCredoSet | undefined {
    return this.skills.get(skillId);
  }
  
  // Listar skills disponibles para orquestador
  getAvailableSkills(): SkillCredoSet[] {
    return Array.from(this.skills.values()).filter(s => s.verified);
  }
}
```

## Ingestion Pipeline (Fase 3 Asimilación Automatizada)

```typescript
// packages/genesis-zeitnus-brain/src/ingestion-pipeline.ts

export interface IngestionInput {
  source: 'github' | 'local' | 'url' | 'file';
  url?: string;
  path?: string;
  branch?: string;
  targetDir: string;           // Donde generar backup.md + integration.md + spec
}

export interface IngestionOutput {
  backupMd: string;            // Path to generated backup.md
  integrationMd: string;       // Path to generated integration.md
  specMd: string;              // Path to generated Spec OpenSpec
  skillCredoSet: SkillCredoSet; // Extracted skill credoSet
  funtores: Funtor[];          // Transductions identified
  verification: VerificationStatus; // Mental/sim/lab status
}

export class IngestionPipeline {
  private specIndexer: SpecIndexer;
  private skillRegistry: SkillRegistry;
  private messenger: GenesisZeitnusMessenger;
  
  async ingest(input: IngestionInput): Promise<IngestionOutput> {
    // 1. Clone/Download source
    const sourcePath = await this.prepareSource(input);
    
    // 2. Analyze repo structure (package.json, specs, skills, docs)
    const analysis = await this.analyzeRepo(sourcePath);
    
    // 3. Generate backup.md (Fase 3 output)
    const backupMd = await this.generateBackupMd(analysis, input.targetDir);
    
    // 4. Generate integration.md (Fase 3 output)
    const integrationMd = await this.generateIntegrationMd(analysis, input.targetDir);
    
    // 5. Generate Spec OpenSpec (Fase 3 output)
    const specMd = await this.generateSpecMd(analysis, input.targetDir);
    
    // 6. Extract skill credoSet + funtores
    const { skillCredoSet, funtores } = await this.extractSkillInfo(analysis);
    
    // 7. Register in spec-indexer
    await this.specIndexer.registerSpec({
      specId: path.basename(input.targetDir),
      specPath: path.join(input.targetDir, 'spec.md'),
      funtores: funtores,
      credoSet: analysis.credoSet
    });
    
    // 8. Register skill if applicable
    if (skillCredoSet) {
      await this.skillRegistry.registerSkill(skillCredoSet);
    }
    
    // 9. Notify via Telegram
    await this.messenger.send({
      chatId: process.env.GENESIS_NOTIFY_CHAT_ID!,
      platform: 'telegram',
      content: this.formatIngestionNotification(analysis, input.targetDir),
      parseMode: 'HTML',
      disablePreview: true
    });
    
    return {
      backupMd,
      integrationMd,
      specMd,
      skillCredoSet,
      funtores,
      verification: { mental: 'pending', simulation: 'pending', laboratory: 'pending' }
    };
  }
}
```

## Triaxial Query Engine

```typescript
// packages/genesis-zeitnus-brain/src/triaxial-query.ts

export class TriaxialQueryEngine {
  private specIndexer: SpecIndexer;
  private skillRegistry: SkillRegistry;
  
  async query(query: string, mode: 'mental' | 'simulation' | 'laboratory' | 'full' = 'full'): Promise<TriaxialQueryResult> {
    // 1. Hybrid search en spec-indexer (vector + graph traversal + communities)
    const searchResults = await this.specIndexer.hybridSearch(query, 10);
    
    // 2. Ejecutar modo(s) solicitado(s)
    const results: Partial<TriaxialQueryResult> = {};
    
    if (mode === 'mental' || mode === 'full') {
      results.mental = await this.executeMental(query, searchResults);
    }
    
    if (mode === 'simulation' || mode === 'full') {
      results.simulation = await this.executeSimulation(query, searchResults);
    }
    
    if (mode === 'laboratory' || mode === 'full') {
      results.laboratory = await this.executeLaboratory(query, searchResults);
    }
    
    // 3. Synthesis + confidence
    const synthesis = await this.synthesize(query, results);
    const confidence = this.calculateConfidence(results);
    const vasos = this.extractVasos(searchResults);
    
    return {
      query,
      mode,
      ...results,
      synthesis,
      confidence,
      sources: searchResults.map(r => ({ specId: r.specId, relevance: r.score })),
      vasosComunicantes: vasos
    };
  }
  
  private async executeMental(query: string, results: SearchResult[]): Promise<MentalResult> {
    // Verificar specs relevantes
    const specs = results.map(r => r.specId);
    const coherence = await this.verifySpecCoherence(specs);
    const typeChecking = await this.runTypeCheck(specs);
    const circularDeps = await this.checkCircularDeps(specs);
    const funtorValidity = await this.verifyFuntors(specs);
    
    return {
      specCoherence: coherence,
      typeChecking,
      circularDeps: !circularDeps,
      funtorValidity,
      specCompleteness: this.calculateCompleteness(specs)
    };
  }
  
  private async executeSimulation(query: string, results: SearchResult[]): Promise<SimulationResult> {
    // Ejecutar property tests + agent scenarios para specs relevantes
    const specs = results.map(r => r.specId);
    const propertyTests = await this.runPropertyTests(specs);
    const agentScenarios = await this.runAgentScenarios(specs);
    const chaosTests = await this.runChaosTests(specs);
    
    return {
      propertyTestsPassed: propertyTests.passed,
      propertyTestsTotal: propertyTests.total,
      agentScenariosPassed: agentScenarios.passed,
      agentScenariosTotal: agentScenarios.total,
      chaosTestsPassed: chaosTests
    };
  }
  
  private async executeLaboratory(query: string, results: SearchResult[]): Promise<LaboratoryResult> {
    // Verificar deploy status de specs relevantes
    const specs = results.map(r => r.specId);
    const deployStatus = await this.checkDeployStatus(specs);
    const healthChecks = await this.runHealthChecks(specs);
    const gammaMetrics = await this.getGammaCarmisMetrics(specs);
    
    return {
      deployStatus,
      healthChecks,
      gammaCarmisMetrics,
      triaxialVerificationLogs: await this.getVerificationLogs(specs)
    };
  }
}
```

## Verificación Triaxial (Específica Brain)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + skill registry loads + spec-indexer graph valid + funtores valid | 0 errores, graph connected, funtores valid |
| **Simulación** | `fast-check`: ingest → index → query cycle (1000 docs) + property tests skill registry | 1000+ cycles pass, registry consistent |
| **Laboratorio** | Ingest real repo → backup.md + integration.md + spec generated → triaxial query returns verified results + telegram notify | Métricas reales: ingestion < 5min, query < 2s, notify delivered |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-brain`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `ingestion_time` | < 5 min/repo | Pipeline logs |
| `query_latency` | < 2s (full triaxial) | Query logs |
| `spec_indexer_accuracy` | > 95% (funtores correctly extracted) | Manual audit |
| `skill_registry_accuracy` | 100% skills validated γ-CARMIS | Registry logs |
| `triaxial_query_accuracy` | > 90% (synthesis matches manual) | Manual audit |
| `notification_delivery` | 100% (Telegram + WhatsApp) | Messenger logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[gen:skill:genesis-brain] → [spec:genesis-zeitnus-brain]
[gen:skill:telegram-compose] → notificaciones via unified adapter
[spec:genesis-zeitnus-telegram] → notificaciones ingest/query
[spec:genesis-zeitnus-assimilation] → Fase 3 driven by brain
[spec:genesis-zeitnus-telegram] → notificaciones resultados
[spec:genesis-zeitnus-ame] → overloads de skills reportados
[spec:genesis-zeitnus-orchestration] → skills disponibles
[capa:2] → Interoperabilidad
[boundary:deny] → ingestion sin license audit, skill sin γ-CARMIS
[mj:LeyIII] → Lucidez: triaxial verification obligatoria en query
[pi:incapacidad] → embedding limits, hallucination risk declarados
```

## Referencias
- `docs/entregables/mapa-mecanica-genesis.md` §3 (Genesis Brain, Ingest/Query/Capture modes)
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.1 (Fusión Skills → HSCSG Modules)
- `skills/genesis-brain/SKILL.md` (Original Genesis brain skill)
- `skills/genesis-brain/scripts/` (pipeline.py, query.sh, live_server.py)
- `src/core/lib/spec-indexer.ts` (HSCSG spec-indexer)
- `src/core/lib/credoSet.ts` (HSCSG credoSet registry)