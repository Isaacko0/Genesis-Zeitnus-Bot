---
spec: genesis-zeitnus-assimilation
version: 1.0.0
layer: 2
credoSet: C_GZ_Assim
harmony: 0.83
kappa: 0.55
transducesFrom:
  - source: "Genesis Zero Bot — manual assimilation workflow (clone → analyze → backup → integrate → spec)"
    functor: "F_Genesis_Assimilation"
  - source: "HSCSG v15 OS — hscsg-unified-assimilation-science (8 fases metateóricas)"
    functor: "F_HSCSG_Assimilation"
  - source: "HSCSG v15 OS — hscsg-repo-assimilation (7 fases + backup.md + integration.md)"
    functor: "F_HSCSG_RepoAssimilation"
transducesTo:
  - target: "packages/genesis-zeitnus-assimilation/src/pipeline.ts"
    functor: "F_Assimilation_Pipeline"
  - target: "packages/genesis-zeitnus-assimilation/src/phases.ts"
    functor: "F_Assimilation_Phases"
  - target: "packages/genesis-zeitnus-assimilation/src/license-audit.ts"
    functor: "F_Assimilation_License"
  - target: "skills/genesis-zeitnus-assimilation/SKILL.md"
    functor: "F_Assimilation_Skill"
  - target: "openspec/specs/genesis-zeitnus-brain.md (ingestion pipeline)"
    functor: "F_Assimilation_Brain"
  - target: "openspec/specs/genesis-zeitnus-orchestration.md (orchestration)"
    functor: "F_Assimilation_Orchestration"
verification:
  mental: "typescript types compile + 8 phases typed + license audit rules + backup/integration templates"
  simulation: "fast-check: repo → 8 phases → backup.md + integration.md + spec.md (1000+ repos simulated)"
  laboratory: "Asimilación real de 3 repos (ARM, Solarpunk, Gaia) → specs generados + triaxial passed"
antiRules:
  - "FCP: no 'manual assimilation' — pipeline 8 fases automatizado end-to-end"
  - "TAD: no delayed license audit — Fase 2 OBLIGATORIA antes de extraer lógica"
  - "HD: no copiar código sin funtor — Fase 3: funtor válido + spec OpenSpec + triaxial"
  - "L5: no PI violation — pipeline DECLARA incapacidadDeclarada[] (license detection, binary blobs)"
  - "L9: no ΣPᵢ > κ — γ-CARMIS gate en Fase 4 (reconfig si carga > κ)"
---

# GENESIS-ZEITNUS-ASSIMILATION: Pipeline 8 Fases Automatizado

## Propósito
Automatizar la **asimilación de repositorios/proyectos externos** como módulos vivos del Consorcio Alrac, fusionando el workflow manual de Genesis (clone → analyze → backup → integrate → spec) con la **metodología HSCSG v15 OS de 8 fases metateóricas** (Unified Assimilation Science), generando specs OpenSpec verificables triaxialmente.

## 𝕮 Assimilation Pipeline (CredoSet)
```typescript
interface AssimilationCredoSet {
  id: "C_GZ_Assim";
  observer: "Genesis-Zeitnus-Bot / Nodos Piloto";
  domain: "Pipeline de asimilación autónoma (Capa 2 - Interoperabilidad)";
  elements: [
    "Phase0_Backup: git clone + tar.gz backup (excluye node_modules/dist/.git)",
    "Phase1_Transduction: mapear 𝕮_fuente + αʰ/κ + compatibilidad HSCSG",
    "Phase2_LicenseAudit: SPDX detection → CC BY-NC-ND → isolate en docs/_licencia_incompatible/",
    "Phase2b_LegalSafe: solo lógica pura (tipos, algoritmos, arquitectura) si licencia incompatible",
    "Phase3_Integration: backup.md + integration.md + Spec OpenSpec (funtores + 𝕮 + triaxial)",
    "Phase4_GammaCarmisGate: ΣPᵢ_nueva ≤ κ_HSCSG → safe merge ∨ reconfig ∨ split PRs",
    "Phase5_MJ_Isomorphism: Leyes MJ hard-coded (boundaries.ts) + Daly rules + planetary κ",
    "Phase6_LimitsScan: eslint-plugin-alraico L1,L5,L6,L7,L9,L14,L20 = 0 violations",
    "Phase7_LabVerification: deploy nodo piloto + triaxial passed (mental/sim/lab)",
    "Phase8_CommitTagZenodo: commit + tag feat/v1.0-<modulo> + Zenodo deposit (si paper)",
    "AutoOrchestration: pipeline ejecuta fases 0-8 secuencialmente con gates",
    "BrainIntegration: consulta skill registry + spec-indexer para evitar duplicados",
    "TelegramNotify: notifica cada fase completada + gate decisions via unified adapter"
  ];
  harmony: 0.83;
  kappa: 0.55;
  incapacidadDeclarada: [
    "License detection automatizada ~90% accuracy (SPDX + heuristics)",
    "Binary blobs / minified code no asimilables → requieren manual review",
    "Private repos requieren token/credenciales → no fully automated",
    "Monorepos complejos requieren split manual en submódulos",
    "License CC BY-NC-ND / custom → aislamiento manual requerido"
  ];
  relations: [
    { to: "C_GZ_Brain", type: "driven_by", strength: 0.95 },
    { to: "C_GZ_Orchestration", type: "orchestrated_by", strength: 0.9 },
    { to: "C_GZ_Telegram", type: "notifies", strength: 0.9 },
    { to: "C_Gamma_Carmis_Federated", type: "gated_by", strength: 1.0 },
    { to: "C_GZ_AME", type: "reports_planetary", strength: 0.8 }
  ];
}
```

## 8 Fases Pipeline (Estados + Gates)

```typescript
// packages/genesis-zeitnus-assimilation/src/phases.ts

export type PhaseStatus = 'pending' | 'running' | 'passed' | 'failed' | 'blocked' | 'skipped';

export interface PhaseResult {
  phase: number;
  name: string;
  status: PhaseStatus;
  startedAt: string;
  completedAt?: string;
  output?: PhaseOutput;
  error?: string;
  gateDecision?: 'continue' | 'reconfig' | 'split' | 'abort';
}

export interface PhaseOutput {
  artifacts: string[];           // Paths generated
  metrics: Record<string, number>; // αʰ, κ, ΣPᵢ, etc.
  nextPhaseInput?: Record<string, unknown>;
}

export interface AssimilationContext {
  repoUrl: string;
  branch: string;
  targetDir: string;             // Donde generar outputs
  assimilationId: string;
  phases: PhaseResult[];
  currentPhase: number;
  repoAnalysis?: RepoAnalysis;
  licenseDecision?: LicenseDecision;
  skillCredoSet?: SkillCredoSet;
  specMd?: string;
  backupMd?: string;
  integrationMd?: string;
  gammaCarmisReport?: GammaCarmisReport;
  limitsScanReport?: LimitsScanReport;
  labVerificationReport?: LabVerificationReport;
  commitHash?: string;
  tagName?: string;
  zenodoDoi?: string;
}

// Phase 0: Backup
export async function phase0Backup(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Clone repo
    await gitClone(ctx.repoUrl, ctx.branch, ctx.targetDir);
    
    // Create backup tarball (excluye node_modules, dist, .git)
    const backupPath = await createBackup(ctx.targetDir, ctx.assimilationId);
    
    return {
      phase: 0,
      name: 'Backup',
      status: 'passed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { artifacts: [backupPath], metrics: { backupSizeMB: getSizeMB(backupPath) } },
      gateDecision: 'continue'
    };
  } catch (e) {
    return { phase: 0, name: 'Backup', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Phase 1: Transducción Epistémica
export async function phase1Transduction(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Analyze repo structure
    const analysis = await analyzeRepo(ctx.targetDir);
    
    // Mapear 𝕮_fuente
    const credoFuente = extractCredoFuente(analysis);
    const alphaH = calculateHarmony(credoFuente);
    const kappa = credoFuente.kappa || 0.6;
    
    // Verificar compatibilidad HSCSG
    const compatible = alphaH > kappa && credoFuente.harmony > 0.7;
    
    ctx.repoAnalysis = analysis;
    
    return {
      phase: 1,
      name: 'Transducción Epistémica',
      status: compatible ? 'passed' : 'blocked',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['repo-analysis.json', 'credo-fuente.json'],
        metrics: { alphaH, kappa, compatible: compatible ? 1 : 0 }
      },
      gateDecision: compatible ? 'continue' : 'abort'
    };
  } catch (e) {
    return { phase: 1, name: 'Transducción Epistémica', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Phase 2: License Audit (CRÍTICO)
export async function phase2LicenseAudit(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    const licenseResult = await auditLicenses(ctx.targetDir);
    
    // Decisión basada en licencia
    let decision: LicenseDecision;
    if (licenseResult.isCompatible) {
      decision = { action: 'integrate', reason: 'Licencia compatible (MIT, Apache-2.0, CC0, CC-BY)' };
    } else if (licenseResult.isNC || licenseResult.isND) {
      decision = { action: 'isolate', reason: 'CC BY-NC-ND detectado → aislar en docs/_licencia_incompatible/', isolatePath: `docs/_licencia_incompatible/${ctx.assimilationId}/` };
    } else {
      decision = { action: 'extract-logic-only', reason: 'Licencia custom/incompatible → solo lógica pura' };
    }
    
    ctx.licenseDecision = decision;
    
    return {
      phase: 2,
      name: 'License Audit',
      status: 'passed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['license-audit.json', 'license-decision.json'],
        metrics: { compatible: licenseResult.isCompatible ? 1 : 0, nc: licenseResult.isNC ? 1 : 0, nd: licenseResult.isND ? 1 : 0 }
      },
      gateDecision: decision.action === 'integrate' ? 'continue' : 'continue' // Continue pero con action distinta
    };
  } catch (e) {
    return { phase: 2, name: 'License Audit', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Phase 3: Integración por Funtor
export async function phase3Integration(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    const action = ctx.licenseDecision?.action || 'integrate';
    
    // Generar backup.md
    const backupMd = await generateBackupMd(ctx.repoAnalysis!, ctx.targetDir);
    
    // Generar integration.md
    const integrationMd = await generateIntegrationMd(ctx.repoAnalysis!, action, ctx.targetDir);
    
    // Generar Spec OpenSpec
    const specMd = await generateSpecMd(ctx.repoAnalysis!, ctx.targetDir);
    
    // Extraer funtores
    const funtores = await extractFuntores(ctx.repoAnalysis!);
    
    return {
      phase: 3,
      name: 'Integración por Funtor',
      status: 'passed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: [backupMd, integrationMd, specMd, 'funtores.json'],
        metrics: { funtoresCount: funtores.length }
      },
      gateDecision: 'continue'
    };
  } catch (e) {
    return { phase: 3, name: 'Integración por Funtor', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Phase 4: γ-CARMIS Gate
export async function phase4GammaCarmisGate(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Calcular ΣPᵢ_nueva
    const sigmaPi = calculateSigmaPi(ctx);
    
    const gammaReport = await ctx.gammaCarmis.evaluateGate({
      sigmaPi,
      kappa: 0.6, // κ_HSCSG
      module: ctx.assimilationId,
      phases: ctx.phases
    });
    
    ctx.gammaCarmisReport = gammaReport;
    
    let gateDecision: 'continue' | 'reconfig' | 'split' = 'continue';
    if (gammaReport.requiresReconfig) gateDecision = 'reconfig';
    else if (gammaReport.requiresSplit) gateDecision = 'split';
    
    return {
      phase: 4,
      name: 'γ-CARMIS Gate',
      status: 'passed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['gamma-carmis-report.json'],
        metrics: { sigmaPi, kappa: 0.6, reconfig: gammaReport.requiresReconfig ? 1 : 0, split: gammaReport.requiresSplit ? 1 : 0 }
      },
      gateDecision
    };
  } catch (e) {
    return { phase: 4, name: 'γ-CARMIS Gate', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Phase 5: Isomorfismo Leyes MJ
export async function phase5MJIsomorphism(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Verificar Leyes MJ en boundaries.ts
    const mjReport = await verifyMJIsomorphism(ctx.targetDir);
    
    // Verificar Daly rules + planetary boundaries
    const dalyReport = await verifyDalyRules(ctx.targetDir);
    const planetaryReport = await verifyPlanetaryBoundaries(ctx.targetDir);
    
    return {
      phase: 5,
      name: 'Isomorfismo Leyes MJ',
      status: mjReport.passed && dalyReport.passed && planetaryReport.passed ? 'passed' : 'failed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['mj-isomorphism.json', 'daly-rules.json', 'planetary-boundaries.json'],
        metrics: { mj: mjReport.passed ? 1 : 0, daly: dalyReport.passed ? 1 : 0, planetary: planetaryReport.passed ? 1 : 0 }
      },
      gateDecision: mjReport.passed && dalyReport.passed && planetaryReport.passed ? 'continue' : 'reconfig'
    };
  } catch (e) {
    return { phase: 5, name: 'Isomorfismo Leyes MJ', status: 'failed', startedAt: started, error: String(e), gateDecision: 'reconfig' };
  }
}

// Phase 6: 20-Límites Scan
export async function phase6LimitsScan(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    const limitsReport = await runLimitsScan(ctx.targetDir);
    
    // L1,L5,L6,L7,L9,L14,L20 = 0 violations (ERROR level)
    const criticalViolations = limitsReport.violations.filter(v => 
      ['L1','L5','L6','L7','L9','L14','L20'].includes(v.ruleId)
    );
    
    return {
      phase: 6,
      name: '20-Límites Scan',
      status: criticalViolations.length === 0 ? 'passed' : 'failed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['limits-scan-report.json'],
        metrics: { totalViolations: limitsReport.violations.length, criticalViolations: criticalViolations.length }
      },
      gateDecision: criticalViolations.length === 0 ? 'continue' : 'reconfig'
    };
  } catch (e) {
    return { phase: 6, name: '20-Límites Scan', status: 'failed', startedAt: started, error: String(e), gateDecision: 'reconfig' };
  }
}

// Phase 7: Nodo Piloto Lab Verification
export async function phase7LabVerification(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Deploy en nodo piloto asignado
    const labReport = await deployAndVerify(ctx.targetDir, ctx.assignedNode);
    
    // Triaxial verification passed
    const triaxialPassed = labReport.mental && labReport.simulation && labReport.laboratory;
    
    return {
      phase: 7,
      name: 'Nodo Piloto Lab Verification',
      status: triaxialPassed ? 'passed' : 'failed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['lab-verification-report.json'],
        metrics: { mental: labReport.mental ? 1 : 0, simulation: labReport.simulation ? 1 : 0, laboratory: labReport.laboratory ? 1 : 0 }
      },
      gateDecision: triaxialPassed ? 'continue' : 'reconfig'
    };
  } catch (e) {
    return { phase: 7, name: 'Nodo Piloto Lab Verification', status: 'failed', startedAt: started, error: String(e), gateDecision: 'reconfig' };
  }
}

// Phase 8: Commit + Tag + Zenodo
export async function phase8CommitTag(ctx: AssimilationContext): Promise<PhaseResult> {
  const started = new Date().toISOString();
  try {
    // Commit con mensaje trazable
    const commitMsg = generateCommitMessage(ctx);
    const commitHash = await gitCommit(ctx.targetDir, commitMsg);
    
    // Tag semver
    const tagName = `feat/v1.0-${ctx.assimilationId}`;
    await gitTag(ctx.targetDir, tagName);
    
    // Push
    await gitPush(ctx.targetDir);
    
    // Zenodo deposit (si paper/doc)
    let zenodoDoi: string | undefined;
    if (ctx.hasPaper) {
      zenodoDoi = await depositZenodo(ctx);
    }
    
    return {
      phase: 8,
      name: 'Commit + Tag + Zenodo',
      status: 'passed',
      startedAt: started,
      completedAt: new Date().toISOString(),
      output: { 
        artifacts: ['commit-hash.txt', 'tag-name.txt', zenodoDoi ? 'zenodo-doi.txt' : ''],
        metrics: { committed: 1, tagged: 1, zenodo: zenodoDoi ? 1 : 0 }
      },
      gateDecision: 'continue'
    };
  } catch (e) {
    return { phase: 8, name: 'Commit + Tag + Zenodo', status: 'failed', startedAt: started, error: String(e), gateDecision: 'abort' };
  }
}

// Pipeline Principal
export async function runAssimilationPipeline(ctx: AssimilationContext): Promise<AssimilationContext> {
  const phases = [
    phase0Backup,
    phase1Transduction,
    phase2LicenseAudit,
    phase3Integration,
    phase4GammaCarmisGate,
    phase5MJIsomorphism,
    phase6LimitsScan,
    phase7LabVerification,
    phase8CommitTag
  ];
  
  for (let i = 0; i < phases.length; i++) {
    ctx.currentPhase = i;
    const result = await phases[i](ctx);
    ctx.phases[i] = result;
    
    // Notificar fase completada
    await ctx.messenger.send({
      chatId: process.env.GENESIS_NOTIFY_CHAT_ID!,
      platform: 'telegram',
      content: formatPhaseNotification(result, ctx),
      parseMode: 'HTML',
      disablePreview: true
    });
    
    // Manejar gate decision
    if (result.gateDecision === 'abort') {
      ctx.status = 'aborted';
      break;
    } else if (result.gateDecision === 'reconfig') {
      // Ejecutar reconfiguración γ-CARMIS
      await ctx.gammaCarmis.executeReconfig(ctx);
      // Re-evaluar fase actual
      i--; // Reintentar fase
    } else if (result.gateDecision === 'split') {
      // Split en sub-PRs (implementar lógica)
      await handleSplit(ctx);
    }
  }
  
  return ctx;
}
```

## Verificación Triaxial (Específica Assimilation)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + 8 phases typed + license audit rules + templates valid | 0 errores, all phases compile |
| **Simulación** | `fast-check`: 1000 repos simulados → 8 phases → backup.md + integration.md + spec.md generated | 100% repos: pipeline completes, gates work, artifacts generated |
| **Laboratorio** | Asimilación real 3 repos (ARM, Solarpunk, Gaia) → specs generados + triaxial passed | Métricas reales: pipeline < 30min/repo, specs pass triaxial |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-assimilation`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `pipeline_duration` | < 30 min/repo | Pipeline logs |
| `license_detection_accuracy` | > 90% | Audit logs |
| `gamma_carmis_gate_accuracy` | 100% (split/reconfig decisions) | γ-CARMIS logs |
| `limits_scan_critical_violations` | 0 | Scan logs |
| `lab_verification_pass_rate` | 100% (mental+sim+lab) | Lab logs |
| `commit_tag_zenodo_rate` | 100% | Git/Zenodo logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[hscsg:unified-assimilation-science] → 8 fases metateóricas
[hscsg:repo-assimilation] → 7 fases + backup.md/integration.md
[spec:genesis-zeitnus-brain] → ingestion pipeline driven by brain
[spec:genesis-zeitnus-orchestration] → pipeline orchestrated
[spec:genesis-zeitnus-telegram] → phase notifications
[spec:genesis-zeitnus-ame] → planetary boundaries + γ-CARMIS
[alraico:gamma-carmis] → gate Fase 4 + reconfig
[alraico:loopEngine] → pipeline execution loops
[capa:2] → Interoperabilidad
[boundary:deny] → license incompatible sin isolate, ΣPᵢ > κ sin reconfig
[mj:LeyI] → license audit Fase 2 obligatoria
[mj:LeyIII] → triaxial verification Fase 7 obligatoria
[pi:incapacidad] → license detection ~90%, binary blobs no asimilables
[canvas:20limites] → Fase 6 scan
```

## Referencias
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.3 (Pipeline automatizado)
- `hscsg-unified-assimilation-science` skill (8 fases metateóricas)
- `hscsg-repo-assimilation` skill (7 fases + backup.md/integration.md)
- `skills/genesis-zeitnus-brain/src/ingestion-pipeline.ts` (Fase 3 driven by brain)
- `skills/hscsg-orquestador-skills/` (orchestration)
- `src/core/lib/gamma-carmis.ts` (gate + reconfig)