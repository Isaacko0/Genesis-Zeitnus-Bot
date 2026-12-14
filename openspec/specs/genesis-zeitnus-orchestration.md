---
spec: genesis-zeitnus-orchestration
version: 1.0.0
layer: 2
credoSet: C_GZ_Orch
harmony: 0.80
kappa: 0.60
transducesFrom:
  - source: "Genesis Zero Bot — ralph-runner + 26 presets (TDD, adversarial-review, socratic, mob-programming, etc.)"
    functor: "F_Genesis_RalphPresets"
  - source: "Genesis Zero Bot — ralph.yml config + Claude backend + human-in-loop"
    functor: "F_Genesis_RalphConfig"
  - source: "HSCSG v15 OS — hscsg-orquestador-skills (router + decision-ladder + triaxial-arbiter)"
    functor: "F_HSCSG_Orchestration"
transducesTo:
  - target: "skills/hscsg-orquestador-skills/presets/"
    functor: "F_Orchestration_Presets"
  - target: "skills/hscsg-orquestador-skills/src/router.ts"
    functor: "F_Orchestration_Router"
  - target: "skills/hscsg-orquestador-skills/src/decision-ladder.ts"
    functor: "F_Orchestration_DecisionLadder"
  - target: "skills/hscsg-orquestador-skills/src/triaxial-arbiter.ts"
    functor: "F_Orchestration_Arbiter"
  - target: "openspec/specs/genesis-zeitnus-brain.md (skill registry)"
    functor: "F_Orchestration_SkillRegistry"
  - target: "openspec/specs/genesis-zeitnus-telegram.md (notifications)"
    functor: "F_Orchestration_Notify"
verification:
  mental: "typescript types compile + presets load + router resolves + decision-ladder timeouts + arbiter types"
  simulation: "fast-check: task → preset selection → loop execution → human-in-loop → timeout escalation (1000+ scenarios)"
  laboratory: "Deploy task → preset auto-selected → loop runs → human-in-loop at decision points → γ-CARMIS monitors"
antiRules:
  - "FCP: no 'Claude only' — router model-agnostic (OpenRouter, local, etc.)"
  - "TAD: no delayed human-in-loop — decision-ladder timeouts hard-coded (48h/72h/168h)"
  - "HD: no copiar ralph.yml sin funtor — F_RALPH_PRESETS obligatorio"
  - "L5: no PI violation — router DECLARA incapacidadDeclarada[] (task complexity estimation)"
  - "L14: no 'Orchestrator' como identidad — resolver task-routing, no naming"
---

# GENESIS-ZEITNUS-ORCHESTRATION: Router + Presets + Decision Ladder + Triaxial Arbiter

## Propósito
Fusionar la **orquestación Ralph** (26 presets: TDD, adversarial-review, socratic, mob-programming, etc. + config YAML + human-in-loop) con el **orquestador HSCSG** (router + decision-ladder + triaxial-arbiter + skill registry) para crear un **router de tareas autónomo** que:
- Selecciona preset óptimo según task type + complexity
- Ejecuta loop con decision-ladder timeouts (48h/72h/168h)
- Escala a triaxial-arbiter para disputas binding
- Registra skills disponibles desde brain registry
- Notifica via unified messaging (Telegram/WhatsApp)

## 𝕮 Orchestration (CredoSet)
```typescript
interface OrchestrationCredoSet {
  id: "C_GZ_Orch";
  observer: "Genesis-Zeitnus-Bot / Nodos Piloto";
  domain: "Orquestación autónoma de tareas (Capa 2 - Interoperabilidad)";
  elements: [
    "PresetRegistry: 26+ presets portados de Ralph (TDD, adversarial-review, socratic, mob, etc.)",
    "Router: task analysis → preset selection → loop execution (model-agnostic)",
    "DecisionLadder: proposal → 48h consent → execute ∨ escalate parent ∨ triaxial arbiter",
    "TriaxialArbiter: disputas → mental (spec) + sim (agent) + lab (real) = binding resolution",
    "SkillRegistryIntegration: consulta brain registry para skills disponibles + γ-CARMIS status",
    "GammaCarmisMonitoring: ΣPᵢ task load → overload detection → reconfig",
    "TelegramNotify: notifica task start/complete/escalation via unified adapter"
  ];
  harmony: 0.80;
  kappa: 0.60;
  incapacidadDeclarada: [
    "Task complexity estimation heurística — puede subestimar/sobreestimar",
    "Preset selection no determinística — depende de LLM classification",
    "Human-in-loop availability no garantizada — timeouts pueden expirar",
    "Triaxial arbiter requiere 3 expertos disponibles — bottleneck potencial",
    "Model-agnostic routing: different models → different preset selections"
  ];
  relations: [
    { to: "C_GZ_Brain", type: "queries_skills", strength: 0.95 },
    { to: "C_GZ_Telegram", type: "notifies", strength: 0.9 },
    { to: "C_GZ_Assimilation", type: "drives", strength: 0.9 },
    { to: "C_Gamma_Carmis_Federated", type: "monitors", strength: 0.85 },
    { to: "C_Triaxial_Arbiter", type: "escalates_to", strength: 1.0 }
  ];
}
```

## 26 Presets Portados (Ralph → HSCSG)

| Preset Ralph | Propósito | Mapeo HSCSG |
|--------------|-----------|-------------|
| **TDD** | Test-Driven Development loop | `hscsg-tdd-preset` → `npm run test:watch` + `triaxial-verification` |
| **Adversarial Review** | Crítica cruzada de código/design | `hscsg-adversarial-review` → dual agent + triaxial arbiter |
| **Socratic Learning** | Preguntas guiadas para descubrimiento | `hscsg-socratic` → question-driven skill execution |
| **Mob Programming** | Ensemble programming remoto | `hscsg-mob` → multi-agent coordination via skill registry |
| **Code Review** | Revisión sistemática + patterns | `hscsg-code-review` → automated + human-in-loop |
| **Architecture Decision** | ADR generation + trade-offs | `hscsg-arch-decision` → decision-ladder + arbiter |
| **Security Audit** | Threat modeling + vulnerability scan | `hscsg-security-audit` → automated tools + triaxial |
| **Performance Profiling** | Benchmark + bottleneck detection | `hscsg-perf-profile` → chaos testing + metrics |
| **Documentation Sync** | Docs ↔ code synchronization | `hscsg-doc-sync` → spec-indexer update |
| **Dependency Audit** | License + vulnerability + update check | `hscsg-dep-audit` → legal-safe + license-audit |
| **Refactoring Assistant** | Safe refactoring + verification | `hscsg-refactor` → triaxial verification per step |
| **API Design** | OpenSpec generation + contract testing | `hscsg-api-design` → spec generation + validation |
| **Database Migration** | Schema changes + rollback plan | `hscsg-db-migration` → backup + verification |
| **Feature Flag Rollout** | Gradual release + monitoring | `hscsg-flag-rollout` → γ-CARMIS monitoring |
| **Incident Response** | Debug + fix + postmortem | `hscsg-incident` → decision-ladder + arbiter |
| **Onboarding Guide** | New contributor walkthrough | `hscsg-onboarding` → skill registry tour |
| **Retrospective** | Sprint/iteration review + actions | `hscsg-retro` → γ-CARMIS metrics analysis |
| **Spike Investigation** | Time-boxed research + decision | `hscsg-spike` → timeboxed + triaxial arbiter |
| **Technical Debt** | Identify + prioritize + paydown | `hscsg-tech-debt` → γ-CARMIS overload detection |
| **Release Engineering** | Version + changelog + deploy | `hscsg-release` → triaxial verification + deploy |
| **Cross-Repo Sync** | Multi-repo coordination | `hscsg-cross-repo` → trustlines + federation |
| **Skill Creation** | New skill scaffold + validation | `hscsg-skill-create` → γ-CARMIS validation |
| **Spec Generation** | OpenSpec from code/docs | `hscsg-spec-gen` → spec-indexer update |
| **License Compliance** | Legal-safe check + attribution | `hscsg-license-check` → legal-safe workflow |
| **Governance Proposal** | Decision-ladder + consent | `hscsg-governance` → liquid-holocracy + arbiter |
| **Chaos Engineering** | Failure injection + resilience | `hscsg-chaos` → chaos testing + γ-CARMIS |

## Router (Task → Preset Selection)

```typescript
// skills/hscsg-orquestador-skills/src/router.ts

export interface TaskAnalysis {
  taskId: string;
  description: string;
  type: TaskType;
  complexity: ComplexityLevel;
  requiredSkills: string[];
  estimatedDuration: number;  // minutes
  requiresHumanInLoop: boolean;
  priority: 'low' | 'medium' | 'high' | 'critical';
  context: Record<string, unknown>;
}

export type TaskType = 
  | 'development' | 'review' | 'research' | 'architecture' 
  | 'security' | 'performance' | 'documentation' | 'deployment'
  | 'incident' | 'governance' | 'learning' | 'maintenance';

export type ComplexityLevel = 'trivial' | 'simple' | 'moderate' | 'complex' | 'extreme';

export interface PresetMatch {
  presetId: string;
  confidence: number;           // 0-1
  reasoning: string;
  estimatedDuration: number;
  requiredSkills: string[];
  humanInLoopRequired: boolean;
}

export class OrchestrationRouter {
  private presets: Map<string, PresetDefinition> = new Map();
  private brain: BrainClient;  // Consulta skill registry
  
  constructor(brain: BrainClient) {
    this.brain = brain;
    this.loadPresets();
  }
  
  async analyzeTask(task: string, context?: Record<string, unknown>): Promise<TaskAnalysis> {
    // 1. Clasificar task usando LLM (model-agnostic via OpenRouter)
    const classification = await this.classifyTask(task, context);
    
    // 2. Estimar complejidad
    const complexity = this.estimateComplexity(classification);
    
    // 3. Identificar skills requeridas
    const requiredSkills = await this.identifyRequiredSkills(classification);
    
    // 4. Verificar skills disponibles en brain registry
    const availableSkills = await this.brain.getAvailableSkills();
    const missingSkills = requiredSkills.filter(s => !availableSkills.some(a => a.skillId === s));
    
    return {
      taskId: `task-${Date.now()}`,
      description: task,
      type: classification.type,
      complexity,
      requiredSkills,
      missingSkills,
      estimatedDuration: this.estimateDuration(complexity, requiredSkills.length),
      requiresHumanInLoop: complexity === 'complex' || complexity === 'extreme',
      priority: this.determinePriority(complexity, context),
      context: { ...context, classification }
    };
  }
  
  async selectPreset(analysis: TaskAnalysis): Promise<PresetMatch> {
    // Filtrar presets compatibles con task type
    const compatiblePresets = Array.from(this.presets.values())
      .filter(p => p.compatibleTypes.includes(analysis.type))
      .filter(p => p.maxComplexity >= analysis.complexity);
    
    if (compatiblePresets.length === 0) {
      // Fallback: generic development preset
      return this.getFallbackPreset(analysis);
    }
    
    // Scoring: confidence basado en skills match + complexity fit + historical success
    const scored = compatiblePresets.map(p => ({
      preset: p,
      score: this.calculatePresetScore(p, analysis)
    }));
    
    scored.sort((a, b) => b.score - a.score);
    const best = scored[0];
    
    return {
      presetId: best.preset.presetId,
      confidence: best.score,
      reasoning: this.generateReasoning(best.preset, analysis),
      estimatedDuration: best.preset.estimatedDuration,
      requiredSkills: best.preset.requiredSkills,
      humanInLoopRequired: best.preset.humanInLoopRequired
    };
  }
  
  // Ejecutar preset seleccionado
  async executePreset(match: PresetMatch, task: TaskAnalysis): Promise<ExecutionResult> {
    const preset = this.presets.get(match.presetId)!;
    
    // 1. Notificar inicio
    await this.notifyTaskStart(task, match);
    
    // 2. Verificar skills requeridas disponibles
    const skills = await this.verifySkills(match.requiredSkills);
    
    // 3. Ejecutar loop del preset
    const result = await this.runPresetLoop(preset, task, match);
    
    // 4. Manejar decision-ladder si requiere human-in-loop
    if (match.humanInLoopRequired) {
      const ladderResult = await this.runDecisionLadder(task, result);
      if (ladderResult.escalated) {
        // Escalar a triaxial arbiter
        const arbiterResult = await this.escalateToArbiter(task, ladderResult);
        return { ...result, arbiterResult };
      }
    }
    
    // 5. Notificar completado
    await this.notifyTaskComplete(task, result);
    
    return result;
  }
}
```

## Decision Ladder (Timeouts Hard-coded)

```typescript
// skills/hscsg-orquestador-skills/src/decision-ladder.ts

export interface DecisionLadder {
  taskId: string;
  currentRung: number;
  maxRung: 4;
  proposal: Proposal;
  history: LadderStep[];
  timeoutAt: string;
  status: 'climbing' | 'resolved' | 'stalled' | 'escalated';
}

export const DECISION_LADDER_RUNGS = [
  { 
    rung: 0, 
    name: 'proposal', 
    timeout: 'immediate',
    action: 'submit_proposal'
  },
  { 
    rung: 1, 
    name: 'circle_consent', 
    timeout: '48h',      // HARD: 48 horas para consentimiento círculo
    action: 'collect_consent',
    threshold: 0.8        // 80% weighted consent
  },
  { 
    rung: 2, 
    name: 'parent_circle', 
    timeout: '72h',      // HARD: 72 horas para círculo padre
    action: 'escalate_parent',
    threshold: 0.75
  },
  { 
    rung: 3, 
    name: 'triaxial_arbiter', 
    timeout: '168h',     // HARD: 1 semana para arbitraje triaxial
    action: 'escalate_arbiter',
    binding: true
  },
  { 
    rung: 4, 
    name: 'execution', 
    timeout: 'immediate',
    action: 'execute'
  }
] as const;

export class DecisionLadderEngine {
  async processLadder(ladder: DecisionLadder): Promise<DecisionLadder> {
    const now = new Date();
    const timeout = new Date(ladder.timeoutAt);
    
    if (now > timeout) {
      return this.autoEscalate(ladder);
    }
    
    // Verificar si rung actual completado
    const rungConfig = DECISION_LADDER_RUNGS[ladder.currentRung];
    const isComplete = await this.checkRungComplete(ladder, rungConfig);
    
    if (isComplete) {
      if (ladder.currentRung === 4) {
        return { ...ladder, status: 'resolved' };
      }
      return this.advanceRung(ladder);
    }
    
    return ladder;
  }
  
  private async autoEscalate(ladder: DecisionLadder): Promise<DecisionLadder> {
    const nextRung = ladder.currentRung + 1;
    if (nextRung > 4) {
      return { ...ladder, status: 'stalled' };
    }
    
    const escalation = await this.createEscalation(ladder, nextRung);
    return {
      ...ladder,
      currentRung: nextRung,
      timeoutAt: this.calculateTimeout(nextRung),
      status: nextRung === 3 ? 'escalated' : 'climbing',
      history: [...ladder.history, {
        rung: ladder.currentRung,
        action: 'auto_escalated',
        timestamp: new Date().toISOString(),
        details: { reason: 'timeout', nextRung }
      }]
    };
  }
}
```

## Triaxial Arbiter (Binding Resolution)

```typescript
// skills/hscsg-orquestador-skills/src/triaxial-arbiter.ts

export interface TriaxialArbiterCase {
  caseId: string;
  type: 'preset_dispute' | 'skill_conflict' | 'resource_allocation' | 'governance' | 'technical';
  parties: string[];              // nodeIds o skillIds en disputa
  proposal: Proposal;             // Propuesta original
  evidence: ArbiterEvidence[];
  status: 'filed' | 'mental' | 'simulation' | 'laboratory' | 'deliberation' | 'decided';
  decision: ArbiterDecision | null;
  filedAt: string;
  deadline: string;               // Max 168h (1 semana)
}

export interface ArbiterEvidence {
  source: 'mental' | 'simulation' | 'laboratory';
  type: 'spec' | 'code' | 'test_result' | 'metric' | 'log' | 'expert_testimony';
  content: string;
  submittedBy: string;
  verified: boolean;
  submittedAt: string;
}

export interface ArbiterDecision {
  ruling: 'uphold' | 'reject' | 'modify' | 'remand';
  reasoning: string;
  bindingOn: string[];
  executionPlan: ExecutionStep[];
  appealable: boolean;           // Solo si new evidence
  decidedAt: string;
  decidedBy: 'triaxial_panel';
}

export class TriaxialArbiter {
  async adjudicate(caseData: TriaxialArbiterCase): Promise<ArbiterDecision> {
    // FASE 1: Mental (Spec coherence + license audit)
    const mentalResult = await this.mentalPhase(caseData);
    
    // FASE 2: Simulación (Agent scenarios + property tests)
    const simResult = await this.simulationPhase(caseData);
    
    // FASE 3: Laboratorio (Real data from nodes)
    const labResult = await this.laboratoryPhase(caseData);
    
    // FASE 4: Deliberación panel (3 experts: mental, sim, lab)
    const panel = await this.convenePanel(caseData);
    const ruling = await panel.deliberate(mentalResult, simResult, labResult);
    
    return {
      ruling,
      reasoning: `Mental: ${mentalResult.summary}. Sim: ${simResult.summary}. Lab: ${labResult.summary}. Panel: ${ruling.rationale}`,
      bindingOn: caseData.parties,
      executionPlan: ruling.executionPlan,
      appealable: true,
      decidedAt: new Date().toISOString(),
      decidedBy: 'triaxial_panel'
    };
  }
}
```

## Verificación Triaxial (Específica Orchestration)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + presets load + router resolves + decision-ladder timeouts + arbiter types | 0 errores, presets loaded, ladder timeouts work |
| **Simulación** | `fast-check`: 1000 scenarios `task → preset → loop → decision-ladder → arbiter` | 100% scenarios: preset selected, ladder timeouts respected, arbiter binding |
| **Laboratorio** | Deploy real task → preset auto-selected → loop executes → human-in-loop at decision points → γ-CARMIS monitors | Métricas reales: preset selection accuracy > 90%, ladder timeouts work, arbiter binding |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-orchestration`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `preset_selection_accuracy` | > 90% | Router logs vs manual |
| `decision_ladder_timeout_rate` | < 5% | Ladder logs |
| `triaxial_arbiter_binding_rate` | 100% | Arbiter logs |
| `human_in_loop_availability` | > 80% (when required) | Ladder logs |
| `task_completion_rate` | > 95% | Execution logs |
| `gamma_carmis_overload_detection` | 100% (ΣPᵢ > κ) | γ-CARMIS logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[gen:skill:ralph-runner] → [spec:genesis-zeitnus-orchestration]
[gen:skill:ralph-presets] → presets portados (26+)
[spec:genesis-zeitnus-brain] → skill registry consulta
[spec:genesis-zeitnus-telegram] → notificaciones task start/complete/escalation
[spec:genesis-zeitnus-assimilation] → orchestration drives pipeline
[spec:genesis-zeitnus-ame] → γ-CARMIS monitoring task load
[alraico:loopEngine] → task execution loops
[capa:2] → Interoperabilidad
[boundary:deny] → human-in-loop bypass, decision-ladder timeout override
[mj:LeyIII] → Lucidez: triaxial arbiter = binding verification
[decision:ladder] → timeouts 48h/72h/168h hard-coded
```

## Referencias
- `docs/entregables/mapa-mecanica-genesis.md` §3 (Ralph Runner, Presets, Decision Ladder)
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.3 (Presets Ralph → HSCSG Router)
- `skills/ralph-runner/SKILL.md` (Original Ralph runner)
- `skills-archive/ralph-runner/SKILL.md` (Ralph runner archived)
- `src/core/lib/triaxial-arbiter.ts` (HSCSG triaxial arbiter base)
- `src/core/lib/decision-ladder.ts` (HSCSG decision ladder base)
- `skills/hscsg-orquestador-skills/` (HSCSG orquestador existente)