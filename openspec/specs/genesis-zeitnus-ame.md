---
spec: genesis-zeitnus-ame
version: 1.0.0
layer: 0
credoSet: C_GZ_AME
harmony: 0.81
kappa: 0.50
transducesFrom:
  - source: "Genesis Zero Bot — AME-PC (FOT 5 indicators + 27 domains × 14 signals × 378 metrics + TTGM geometry + correlation engine)"
    functor: "F_Genesis_AME"
  - source: "Genesis Zero Bot — AME-PC Manual v0.1.0-seed (FOT hologram MIN, 9 triads, 4 critical aspects)"
    functor: "F_Genesis_AME_Manual"
  - source: "HSCSG v15 OS — γ-CARMIS federado (ΣPᵢ monitoring + reconfig auto) + planetary boundaries κ per 𝕮"
    functor: "F_HSCSG_AME"
  - source: "HSCSG v15 OS — Ostrom commons governance (nested circles, consent, accountability)"
    functor: "F_HSCSG_Ostrom"
transducesTo:
  - target: "packages/genesis-zeitnus-ame/src/fot-to-gamma.ts"
    functor: "F_AME_FOTtoGamma"
  - target: "packages/genesis-zeitnus-ame/src/domain-mapper.ts"
    functor: "F_AME_DomainMapper"
  - target: "packages/genesis-zeitnus-ame/src/correlation-engine.ts"
    functor: "F_AME_Correlation"
  - target: "packages/genesis-zeitnus-ame/src/ostrom-governance.ts"
    functor: "F_AME_OstromGovernance"
  - target: "skills/genesis-zeitnus-ame/SKILL.md"
    functor: "F_AME_Skill"
  - target: "openspec/specs/genesis-zeitnus-telegram.md (alerts)"
    functor: "F_AME_Notify"
  - target: "openspec/specs/genesis-zeitnus-assimilation.md (planetary reporting)"
    functor: "F_AME_AssimilationReport"
verification:
  mental: "typescript types compile + FOT hologram MIN + 27 domains mapped + correlation engine + Ostrom governance"
  simulation: "fast-check: FOT signals → γ-CARMIS overloads → reconfig (1000+ community scenarios)"
  laboratory: "Deploy Samay/Feria: community health sensing → γ-CARMIS triggers → Ostrom governance decisions"
antiRules:
  - "FCP: no 'community health' como métrica simple — FOT hologram MIN (si 1 indicador bajo, todo bajo)"
  - "TAD: no delayed correlation — γ-CARMIS tick 1000ms correlaciona FOT + dominios"
  - "HD: no copiar 27 dominios sin funtor — F_AME_DomainMapper obligatorio"
  - "L5: no PI violation — AME DECLARA incapacidadDeclarada[] (signal noise, cultural bias)"
  - "L14: no 'AME' como identidad — resolver health-sensing + governance, no naming"
---

# GENESIS-ZEITNUS-AME: γ-CARMIS Federado + AME-PC Mapping

## Propósito
Mapear el **AME-PC (Affinity Mapping Engine Profiler Correlator)** de Genesis —con su **FOT Layer (5 indicadores, holograma MIN)**, **27 dominios arquetípicos (9 tríadas)**, **378 métricas secundarias**, **motor de correlación FOT→Dominios**, y **gobernanza Ostrom (círculos anidados, consentimiento, accountability)**— al **kernel HSCSG** como **γ-CARMIS federado** que monitorea **ΣPᵢ por nodo**, dispara **reconfiguración automática**, y gobierna via **principios Ostrom (círculos anidados, consentimiento parametrizado, accountability)**.

## 𝕮 AME / Community Health + Governance (CredoSet)
```typescript
interface AMECredoSet {
  id: "C_GZ_AME";
  observer: "Nodos Samay/Feria/Colonya + Genesis-Zeitnus-Bot";
  domain: "Community health sensing + γ-CARMIS federado + Ostrom governance (Transversal Capa 0/1/4)";
  elements: [
    "FOTLayer: 5 indicadores (Psychological Safety, Trust, Coherence, Attunement, Openness) → hologram MIN",
    "TTGMGeometry: 4 vectores (YOD/HE/VAV/HE+) esfera triangular + flujo toroidal",
    "27Domains: 9 tríadas (Nucleic, Nourishment, Daily Living, Cultural, Functional, Trauma, Inter-Relational, Omnipresence)",
    "378Metrics: 14 categorías × 27 dominios (4 primary + 10 secondary + 4 health + 4 warning each)",
    "CorrelationEngine: FOT indicators ↔ Domain metrics → Barn Raising / Decline Warnings / Composite Health",
    "GammaCarmisFederado: ΣPᵢ per nodo (FOT + Domain overloads) → reconfig auto (no patch)",
    "PlanetaryBoundaries: 9 fronteras → κ per 𝕮 recurso (Climate κ=0.35, Biosphere κ=0.30, etc.)",
    "OstromGovernance: 8 design principles → nested circles + parametrized consent + accountability",
    "NestedCircles: nodo = círculo raíz → sub-círculos por dominio → representantes dobles enlaces",
    "ParametrizedConsent: range voting 0-100 + threshold configurable + objection parameters",
    "Accountability: roles revocables + performance metrics + succession plans"
  ];
  harmony: 0.81;
  kappa: 0.50;  // κ global Consorcio: si >0.5 fronteras EXCEEDED → reconfig federada
  incapacidadDeclarada: [
    "FOT sensing variables ruidosas (chat signals, silence duration, language patterns)",
    "Cultural bias en domain metrics (Occidental vs Indígena vs Urbano vs Rural)",
    "Cross-layer correlation no determinística (FOT ↔ Domain mapping aproximado)",
    "Ostrom consent threshold óptimo desconocido por comunidad (calibrar)",
    "Signal latency: chat signals real-time, ecological metrics daily/weekly"
  ];
  relations: [
    { to: "C_GZ_Assimilation", type: "reports_planetary", strength: 0.85 },
    { to: "C_GZ_Telegram", type: "alerts", strength: 0.9 },
    { to: "C_Gamma_Carmis_Federated", type: "feeds", strength: 1.0 },
    { to: "C_GZ_Orchestration", type: "governance_decisions", strength: 0.85 },
    { to: "C_Planetary_Boundaries", type: "constrains", strength: 0.95 }
  ];
}
```

## FOT Layer → γ-CARMIS Mapping

```typescript
// packages/genesis-zeitnus-ame/src/fot-to-gamma.ts

// FOT Indicators (5 core) → γ-CARMIS Overload Types
export interface FOTIndicators {
  psychologicalSafety: number;  // 0-1: comfort with risk, speaking truth
  trust: number;                // 0-1: reliability, vulnerability
  coherence: number;            // 0-1: consistency, integrity
  attunement: number;           // 0-1: awareness, responsiveness
  openness: number;             // 0-1: curiosity, innovation
}

// Hologram Principle: FOT Composite = MIN(indicators), NOT average
export function calculateFOTComposite(fot: FOTIndicators): number {
  return Math.min(
    fot.psychologicalSafety,
    fot.trust,
    fot.coherence,
    fot.attunement,
    fot.openness
  );
}

// FOT Signal Types (14 categories) → γ-CARMIS Overload Triggers
export interface FOTSignal {
  type: FOTSignalType;
  source: 'chat' | 'affinity' | 'action' | 'presence' | 'content';
  indicators: (keyof FOTIndicators)[];
  value: number;      // 0-1 intensity
  timestamp: string;
  nodeId: string;
}

export type FOTSignalType = 
  | 'message_sent'          // chat → Safety, Coherence, Openness
  | 'affinity_witnessed'    // affinity → Trust, Attunement
  | 'support_offered'       // action → Safety, Attunement
  | 'conflict_detected'     // action → Safety↓, Trust↓
  | 'presence_changed'      // presence → Coherence, Openness
  | 'silence_duration'      // presence → Safety↓
  | 'energy_shift'          // action → Coherence↓
  | 'language_pattern'      // content → Trust, Attunement
  | 'engagement_pattern';   // content → Coherence, Attunement

// Mapeo FOT Signal → γ-CARMIS Overload
export function fotSignalToGammaOverload(signal: FOTSignal): Overload | null {
  const indicatorImpact = signal.indicators.map(i => ({
    indicator: i,
    impact: signal.value * (signal.type.includes('conflict') || signal.type.includes('silence') ? -1 : 1)
  }));
  
  // Calcular alphaH impact por indicador
  const maxNegativeImpact = Math.max(...indicatorImpact.filter(i => i.impact < 0).map(i => Math.abs(i.impact)), 0);
  
  if (maxNegativeImpact > 0.3) { // Threshold configurable
    return {
      module: `fot-${signal.type}`,
      kappa: 0.4,  // FOT κ más bajo = más sensible
      alphaH: maxNegativeImpact,
      trigger: 'fot-degradation',
      nodeId: signal.nodeId,
      details: { signalType: signal.type, indicators: signal.indicators }
    };
  }
  
  return null;
}

// FOT Composite → γ-CARMIS Federado (tick 1000ms)
export function evaluateFOTForGammaCarmis(
  nodeId: string,
  fotHistory: FOTIndicators[]
): Overload[] {
  const overloads: Overload[] = [];
  const latest = fotHistory[fotHistory.length - 1];
  if (!latest) return overloads;
  
  const composite = calculateFOTComposite(latest);
  
  // Trigger 1: Composite bajo (hologram MIN)
  if (composite < 0.4) {
    overloads.push({
      module: `fot-composite-${nodeId}`,
      kappa: 0.4,
      alphaH: composite,
      trigger: 'fot-composite-low',
      nodeId
    });
  }
  
  // Trigger 2: Degradación rápida (derivada negativa)
  if (fotHistory.length >= 3) {
    const trend = calculateTrend(fotHistory.slice(-3).map(f => calculateFOTComposite(f)));
    if (trend < -0.15) { // Degradación > 15% en 3 ticks
      overloads.push({
        module: `fot-trend-${nodeId}`,
        kappa: 0.3,
        alphaH: Math.abs(trend),
        trigger: 'fot-rapid-degradation',
        nodeId
      });
    }
  }
  
  // Trigger 3: Indicador individual crítico (MIN principle)
  const criticalIndicators = Object.entries(latest)
    .filter(([_, v]) => v < 0.3);
  
  for (const [indicator, value] of criticalIndicators) {
    overloads.push({
      module: `fot-${indicator}-${nodeId}`,
      kappa: 0.3,
      alphaH: value,
      trigger: 'fot-indicator-critical',
      nodeId,
      details: { indicator }
    });
  }
  
  return overloads;
}
```

## 27 Dominios → γ-CARMIS Domain Overloads

```typescript
// packages/genesis-zeitnus-ame/src/domain-mapper.ts

// 27 Dominios (9 Tríadas) mapeados a γ-CARMIS
export const DOMAIN_DEFINITIONS: Record<string, DomainDefinition> = {
  // Tríada 1: Nucleic Center
  'd1': { id: 'd1', name: 'Spirituality and Religion', triad: 'Nucleic Center', primarySignals: ['engagement', 'affinity', 'sentiment', 'learning'] },
  'd2': { id: 'd2', name: 'Science and Physics', triad: 'Nucleic Center', primarySignals: ['learning', 'engagement', 'crossDomain', 'activity'] },
  'd3': { id: 'd3', name: 'Arts and Ritual', triad: 'Nucleic Center', primarySignals: ['engagement', 'sentiment', 'affinity', 'ecological'] },
  
  // Tríada 2: Nourishment
  'd4': { id: 'd4', name: 'Resources and Nature', triad: 'Nourishment', primarySignals: ['ecological', 'economic', 'activity', 'health'] },
  'd5': { id: 'd5', name: 'Energy and Power', triad: 'Nourishment', primarySignals: ['economic', 'activity', 'ecological', 'matterDensity'] },
  'd6': { id: 'd6', name: 'Food and Agriculture', triad: 'Nourishment', primarySignals: ['ecological', 'health', 'economic', 'activity'] },
  
  // Tríada 3: Daily Living
  'd7': { id: 'd7', name: 'Habitat and Building', triad: 'Daily Living', primarySignals: ['matterDensity', 'activity', 'ecological', 'governance'] },
  'd8': { id: 'd8', name: 'Transportation and Mobility', triad: 'Daily Living', primarySignals: ['activity', 'economic', 'crossDomain', 'ecological'] },
  'd9': { id: 'd9', name: 'Neighborhoods and Families', triad: 'Daily Living', primarySignals: ['engagement', 'affinity', 'trust', 'health'] },
  
  // Tríada 4: Cultural Advancement
  'd10': { id: 'd10', name: 'Learning and Education', triad: 'Cultural Advancement', primarySignals: ['learning', 'engagement', 'crossDomain', 'diversity'] },
  'd11': { id: 'd11', name: 'Commerce and Business', triad: 'Cultural Advancement', primarySignals: ['economic', 'activity', 'governance', 'matterDensity'] },
  'd12': { id: 'd12', name: 'Governance and Government', triad: 'Cultural Advancement', primarySignals: ['governance', 'engagement', 'trust', 'repair'] },
  
  // Tríada 5: Integrating Confluences
  'd13': { id: 'd13', name: 'Wellness and Medicine', triad: 'Integrating Confluences', primarySignals: ['health', 'engagement', 'repair', 'affinity'] },
  'd14': { id: 'd14', name: 'Populations and Diversity', triad: 'Integrating Confluences', primarySignals: ['diversity', 'engagement', 'crossDomain', 'governance'] },
  'd15': { id: 'd15', name: 'Recreation and Play', triad: 'Integrating Confluences', primarySignals: ['engagement', 'sentiment', 'health', 'affinity'] },
  
  // Tríada 6: Functional Congruence
  'd16': { id: 'd16', name: 'Models and Currencies', triad: 'Functional Congruence', primarySignals: ['economic', 'governance', 'crossDomain', 'learning'] },
  'd17': { id: 'd17', name: 'Tools and Weapons', triad: 'Functional Congruence', primarySignals: ['activity', 'economic', 'matterDensity', 'governance'] },
  'd18': { id: 'd18', name: 'Emergence and Emergency', triad: 'Functional Congruence', primarySignals: ['repair', 'governance', 'health', 'activity'] },
  
  // Tríada 7: Trauma Integration
  'd19': { id: 'd19', name: 'Master and Slave', triad: 'Trauma Integration', primarySignals: ['repair', 'trust', 'governance', 'affinity'] },
  'd20': { id: 'd20', name: 'War and Peace', triad: 'Trauma Integration', primarySignals: ['repair', 'trust', 'governance', 'engagement'] },
  'd21': { id: 'd21', name: 'Individual and Collective', triad: 'Trauma Integration', primarySignals: ['engagement', 'affinity', 'governance', 'trust'] },
  
  // Tríada 8: Inter-Relational
  'd22': { id: 'd22', name: 'Media and Communications', triad: 'Inter-Relational', primarySignals: ['engagement', 'crossDomain', 'learning', 'sentiment'] },
  'd23': { id: 'd23', name: 'Language and Metaphor', triad: 'Inter-Relational', primarySignals: ['learning', 'engagement', 'affinity', 'crossDomain'] },
  'd24': { id: 'd24', name: 'Indigenous Wisdom and Ancestral Healing', triad: 'Inter-Relational', primarySignals: ['affinity', 'trust', 'repair', 'ecological'] },
  
  // Tríada 9: Omnipresence
  'd25': { id: 'd25', name: 'Universal Ecology and Personal Ideology', triad: 'Omnipresence', primarySignals: ['ecological', 'crossDomain', 'learning', 'governance'] },
  'd26': { id: 'd26', name: 'Complexity and Simplicity', triad: 'Omnipresence', primarySignals: ['learning', 'governance', 'crossDomain', 'engagement'] },
  'd27': { id: 'd27', name: 'Consciousness and Awareness', triad: 'Omnipresence', primarySignals: ['engagement', 'affinity', 'sentiment', 'learning'] }
};

export interface DomainDefinition {
  id: string;
  name: string;
  triad: string;
  primarySignals: string[];  // 4 primary signals per domain
}

// Domain Sensing Variables (14 categories) → γ-CARMIS
export const DOMAIN_SIGNAL_CATEGORIES = [
  'engagement',      // Participation: activeMembers, attendanceRate, volunteerHours
  'activity',        // Output: projectsStarted, outputsProduced
  'affinity',        // AME network: clusterDensity, affinityStrength
  'sentiment',       // Feeling: averageSentiment, pulseSurveyScore
  'repair',          // Conflicts: conflictReports, restorativeCircles
  'health',          // Wellbeing: wellbeingIndex, energyLevel
  'diversity',       // Variety: ageDiversity, skillDiversity
  'crossDomain',     // Collaboration: collaborationsInitiated, depth
  'matterDensity',   // Formalization: sharedAssets, legalStructures
  'governance',      // Decision-making: alignmentGatePassRate, decisionLatency
  'learning',        // CLM/education: learningEvents, apprenticeships
  'economic',        // Resource flows: resourceInflows, localTransactions
  'ecological',      // Physical world: foodYield, soilHealth, biodiversity
  'trust'            // Relational: networkDensity, reciprocityRate
] as const;

// Domain → γ-CARMIS Overload (per tick)
export function domainMetricsToGammaOverload(
  nodeId: string,
  domainId: string,
  metrics: Record<string, number>  // 14 categories 0-1
): Overload[] {
  const overloads: Overload[] = [];
  const domain = DOMAIN_DEFINITIONS[domainId];
  if (!domain) return overloads;
  
  // Check primary signals
  for (const signal of domain.primarySignals) {
    const value = metrics[signal] || 0;
    if (value < 0.3) { // Primary signal crítico
      overloads.push({
        module: `domain-${domainId}-${signal}`,
        kappa: 0.35,
        alphaH: value,
        trigger: 'domain-primary-signal-low',
        nodeId,
        details: { domain: domain.name, signal, triad: domain.triad }
      });
    }
  }
  
  // Check warning signs (domain-specific)
  const warningSignals = getWarningSignals(domainId);
  for (const warning of warningSignals) {
    const value = metrics[warning.category] || 0;
    if (warning.condition(value)) {
      overloads.push({
        module: `domain-${domainId}-warning-${warning.name}`,
        kappa: warning.kappa,
        alphaH: value,
        trigger: 'domain-warning',
        nodeId,
        details: { domain: domain.name, warning: warning.name }
      });
    }
  }
  
  return overloads;
}

// Planetary Boundaries → κ per Domain/Resource
export const PLANETARY_KAPPA_MAP: Record<string, number> = {
  // Climate (Frontera 1) — κ = 0.35 (EXCEEDED)
  'energy_solar': 0.35, 'energy_wind': 0.35, 'air_co2': 0.35, 'd5': 0.35,
  
  // Biosphere (Frontera 2) — κ = 0.30 (EXCEEDED)
  'biodiversity_index': 0.30, 'soil_organic': 0.35, 'soil_nutrients': 0.40, 'd4': 0.30, 'd6': 0.30, 'd13': 0.35,
  
  // Land System (Frontera 3) — κ = 0.40 (EXCEEDED)
  'land_use': 0.40, 'soil_moisture': 0.45, 'd7': 0.40, 'd8': 0.40,
  
  // Freshwater (Frontera 4) — κ = 0.60 (SAFE global)
  'water_blue': 0.60, 'water_green': 0.55, 'water_grey': 0.50,
  
  // Nitrogen (Frontera 5) — κ = 0.35 (EXCEEDED 2.4x)
  'air_nox': 0.35, 'soil_nutrients': 0.40,
  
  // Phosphorus (Frontera 6) — κ = 0.30 (EXCEEDED 3.5x)
  'waste_chemical': 0.30, 'd6': 0.30,
  
  // Ocean Acidification (Frontera 7) — κ = 0.55 (CAUTION)
  // (indirecto via CO₂)
  
  // Ozone (Frontera 8) — κ = 0.70 (SAFE)
  
  // Aerosols (Frontera 9) — κ = 0.50 (UNKNOWN)
  'air_particulates': 0.50,
  
  // Novel Entities (Frontera 10) — κ = 0.25 (UNKNOWN, precautionary)
  'waste_hazardous': 0.25, 'waste_recyclable': 0.45, 'waste_organic': 0.55,
  
  'default': 0.50
};

// Planetary Boundary → γ-CARMIS Overload
export function planetaryBoundaryToGammaOverload(
  nodeId: string,
  resourceType: string,
  currentValue: number,
  boundaryLimit: number
): Overload | null {
  const kappa = PLANETARY_KAPPA_MAP[resourceType] || 0.50;
  const ratio = currentValue / boundaryLimit;
  
  if (ratio > 1.0) { // EXCEEDED
    return {
      module: `planetary-${resourceType}`,
      kappa,
      alphaH: ratio,
      trigger: 'planetary-boundary-exceeded',
      nodeId,
      details: { boundary: resourceType, current: currentValue, limit: boundaryLimit }
    };
  } else if (ratio > 0.9) { // CAUTION
    return {
      module: `planetary-${resourceType}`,
      kappa,
      alphaH: ratio,
      trigger: 'planetary-boundary-caution',
      nodeId,
      details: { boundary: resourceType, current: currentValue, limit: boundaryLimit }
    };
  }
  return null;
}
```

## Correlation Engine (FOT ↔ Domains → Barn Raising / Decline Warnings)

```typescript
// packages/genesis-zeitnus-ame/src/correlation-engine.ts

export interface CorrelationResult {
  barnRaisingOpportunities: BarnRaisingOpportunity[];
  declineWarnings: DeclineWarning[];
  compositeHealth: number;  // 0-1
  timestamp: string;
}

export interface BarnRaisingOpportunity {
  domainId: string;
  domainName: string;
  fotIndicator: keyof FOTIndicators;
  fotValue: number;      // High FOT indicator
  domainPotential: number; // Domain capacity underutilized
  recommendation: string;
  confidence: number;
}

export interface DeclineWarning {
  domainId: string;
  domainName: string;
  fotIndicator: keyof FOTIndicators;
  fotValue: number;      // Low FOT indicator
  domainStress: number;  // Domain metric degrading
  urgency: 'low' | 'medium' | 'high' | 'critical';
  recommendedAction: string;
}

export class CorrelationEngine {
  // FOT ↔ Domain Correlations (basadas en AME-PC Manual)
  private static FOT_DOMAIN_CORRELATIONS: Record<keyof FOTIndicators, string[]> = {
    psychologicalSafety: ['d9', 'd13', 'd19', 'd21', 'd24'],  // Neighborhoods, Wellness, Master/Slave, Individual/Collective, Indigenous
    trust: ['d12', 'd19', 'd20', 'd21', 'd24'],               // Governance, Master/Slave, War/Peace, Individual/Collective, Indigenous
    coherence: ['d2', 'd11', 'd12', 'd16', 'd18'],             // Science, Commerce, Governance, Models, Emergency
    attunement: ['d9', 'd13', 'd14', 'd15', 'd22'],           // Neighborhoods, Wellness, Diversity, Play, Media
    openness: ['d3', 'd10', 'd15', 'd25', 'd27']              // Arts, Learning, Play, Universal Ecology, Consciousness
  };
  
  evaluateCorrelation(
    fot: FOTIndicators,
    domainMetrics: Map<string, Record<string, number>>
  ): CorrelationResult {
    const barnRaising: BarnRaisingOpportunity[] = [];
    const declineWarnings: DeclineWarning[] = [];
    
    // Para cada indicador FOT, evaluar dominios correlacionados
    for (const [fotIndicator, fotValue] of Object.entries(fot)) {
      const correlatedDomains = this.FOT_DOMAIN_CORRELATIONS[fotIndicator as keyof FOTIndicators] || [];
      
      for (const domainId of correlatedDomains) {
        const metrics = domainMetrics.get(domainId);
        if (!metrics) continue;
        
        const domainPotential = this.calculateDomainPotential(metrics);
        const domainStress = this.calculateDomainStress(metrics);
        
        // Barn Raising: High FOT + High Domain Potential
        if (fotValue > 0.7 && domainPotential > 0.6) {
          barnRaising.push({
            domainId,
            domainName: DOMAIN_DEFINITIONS[domainId]?.name || domainId,
            fotIndicator: fotIndicator as keyof FOTIndicators,
            fotValue,
            domainPotential,
            recommendation: `Invertir en ${DOMAIN_DEFINITIONS[domainId]?.name} — alta capacidad FOT + potencial`,
            confidence: (fotValue + domainPotential) / 2
          });
        }
        
        // Decline Warning: Low FOT + Domain Stress
        if (fotValue < 0.4 && domainStress > 0.5) {
          declineWarnings.push({
            domainId,
            domainName: DOMAIN_DEFINITIONS[domainId]?.name || domainId,
            fotIndicator: fotIndicator as keyof FOTIndicators,
            fotValue,
            domainStress,
            urgency: domainStress > 0.7 ? 'critical' : domainStress > 0.6 ? 'high' : 'medium',
            recommendedAction: `Atender ${DOMAIN_DEFINITIONS[domainId]?.name} — FOT ${fotIndicator} bajo + estrés dominio`
          });
        }
      }
    }
    
    // Composite Health = MIN(FOT Composite, Domain Health Average)
    const fotComposite = calculateFOTComposite(fot);
    const domainHealthAvg = this.calculateAverageDomainHealth(domainMetrics);
    const compositeHealth = Math.min(fotComposite, domainHealthAvg);
    
    return {
      barnRaisingOpportunities: barnRaising.sort((a, b) => b.confidence - a.confidence),
      declineWarnings: declineWarnings.sort((a, b) => 
        (a.urgency === 'critical' ? 4 : a.urgency === 'high' ? 3 : a.urgency === 'medium' ? 2 : 1) -
        (b.urgency === 'critical' ? 4 : b.urgency === 'high' ? 3 : b.urgency === 'medium' ? 2 : 1)
      ),
      compositeHealth,
      timestamp: new Date().toISOString()
    };
  }
}
```

## Ostrom Governance (Nested Circles + Consent + Accountability)

```typescript
// packages/genesis-zeitnus-ame/src/ostrom-governance.ts

export interface OstromCircle {
  circleId: string;
  name: string;
  parentCircleId: string | null;  // null = círculo raíz (nodo)
  domain: CircleDomain;
  members: CircleMember[];
  roles: CircleRole[];
  policies: PolicyRef[];
  consentThreshold: number;       // 0-1 (ej: 0.8 = 80% weighted consent)
  status: 'active' | 'dormant' | 'archived';
  verified: boolean;              // Triaxial verified
}

export type CircleDomain = 
  | 'water_governance' | 'energy_governance' | 'food_governance'
  | 'land_governance' | 'health_governance' | 'infrastructure'
  | 'knowledge' | 'external_relations' | 'economics' | 'root';

export interface CircleMember {
  nodeId: string;
  role: 'participant' | 'facilitator' | 'secretary' | 'representative';
  joinedAt: string;
  consentWeight: number;      // 0-1 (weight en consent, default 1.0)
  reputationScore: number;    // de C_EBR_Reputation (affects weight)
}

export interface CircleRole {
  roleId: string;
  name: string;
  purpose: string;
  accountabilities: string[];
  domain: CircleDomain;
  assignedTo: string | null;
  term: { start: string; end: string | null };
  selectionMethod: 'consent' | 'election' | 'rotation' | 'volunteer';
  revocable: boolean;         // Siempre true en Ostrom
}

// Parametrized Consent (Range Voting 0-100)
export interface ConsentProcess {
  proposalId: string;
  circleId: string;
  proposal: Proposal;
  threshold: number;           // ej: 0.8 = 80% weighted consent
  votes: ConsentVote[];
  status: 'open' | 'consented' | 'objected' | 'escalated' | 'withdrawn';
  openedAt: string;
  closesAt: string;           // 48h default
  result: ConsentResult | null;
}

export interface ConsentVote {
  voterId: string;
  weight: number;             // consentWeight × reputationScore
  position: number;           // 0-100 (0 = strong objection, 100 = full support)
  objection: ParameterizedObjection | null;
  votedAt: string;
}

export interface ParameterizedObjection {
  parameter: string;
  currentValue: unknown;
  proposedValue: unknown;
  reason: string;
  severity: 'block' | 'concern' | 'suggestion';
}

// Ostrom 8 Design Principles → Implementation
export const OSTROM_PRINCIPLES = [
  {
    id: 1,
    name: 'Clearly Defined Boundaries',
    implementation: 'Circle domain + membership explicit + resource boundaries defined'
  },
  {
    id: 2,
    name: 'Congruence Between Appropriation and Provision',
    implementation: 'Resource allocation (γ-CARMIS) ↔ contribution (AUT/CDS) tracked'
  },
  {
    id: 3,
    name: 'Collective Choice Arrangements',
    implementation: 'Parametrized consent (range voting) + nested circles + double-link reps'
  },
  {
    id: 4,
    name: 'Monitoring',
    implementation: 'γ-CARMIS federado ΣPᵢ + FOT sensing + Domain metrics real-time'
  },
  {
    id: 5,
    name: 'Graduated Sanctions',
    implementation: 'Reputation decay + CDS reduction + circle suspension (not expulsion)'
  },
  {
    id: 6,
    name: 'Conflict Resolution Mechanisms',
    implementation: 'Decision ladder (48h/72h/168h) → triaxial arbiter (binding)'
  },
  {
    id: 7,
    name: 'Minimal Recognition of Rights to Organize',
    implementation: 'Circle creation via consent + federation via trustlines'
  },
  {
    id: 8,
    name: 'Nested Enterprises',
    implementation: 'Root circle (nodo) → sub-círculos (dominios) → federación (trustlines)'
  }
] as const;

// Accountability Mechanism
export interface AccountabilityMechanism {
  type: 'reporting' | 'peer_review' | 'sensor_verified' | 'triaxial_audit';
  frequency: string;          // cron expression
  consequences: string[];     // reputation decay, CDS reduction, role suspension
}
```

## Verificación Triaxial (Específica AME)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + FOT hologram MIN + 27 domains mapped + correlation engine + Ostrom governance types | 0 errores, FOT MIN implemented, 27 domains mapped |
| **Simulación** | `fast-check`: 1000 community scenarios → FOT signals → γ-CARMIS overloads → reconfig + Ostrom decisions | 100%: FOT MIN respected, correlation finds barn raising/decline, Ostrom consent works |
| **Laboratorio** | Deploy Samay/Feria: community health sensing → γ-CARMIS triggers → Ostrom governance decisions recorded | Métricas reales: FOT tracked, γ-CARMIS triggers on degradation, Ostrom consent logged |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-ame`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `fot_composite_accuracy` | MIN(indicators) ± 0.01 | FOT tests |
| `gamma_carmis_fot_trigger_rate` | 100% FOT degradation → overload | γ-CARMIS logs |
| `domain_overload_detection` | 100% primary signals < 0.3 → overload | Domain logs |
| `planetary_boundary_trigger` | 100% EXCEEDED → overload | Planetary logs |
| `correlation_barn_raising` | > 0 opportunities when FOT high + domain potential | Correlation logs |
| `ostrom_consent_threshold` | 100% decisions meet circle threshold | Consent logs |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[gen:skill:ame-pc] → [spec:genesis-zeitnus-ame]
[gen:skill:ame-pc-export] → TS types (ame-correlation-framework.ts, etc.)
[spec:genesis-zeitnus-telegram] → FOT/γ-CARMIS alerts via unified adapter
[spec:genesis-zeitnus-assimilation] → planetary boundaries reporting
[spec:genesis-zeitnus-orchestration] → Ostrom governance decisions
[spec:genesis-zeitnus-brain] → correlation engine queries
[alraico:gamma-carmis] → ΣPᵢ monitoring + reconfig
[alraico:loopEngine] → tick 1000ms FOT/Domain evaluation
[alraico:loopEngine] → detectPlanetaryOverloads FIRST
[capa:0|1|4] → Transversal (Epistémica, Física, Gobernanza)
[boundary:deny] → FOT composite < 0.4 sin reconfig, planetary EXCEEDED sin reconfig
[mj:LeyI] → No dañar base (planetary boundaries = invariantes)
[mj:LeyII] → AUT×CDS: governance participation = CDS score
[mj:LeyIII] → Lucidez: triaxial verification obligatoria
[ostrom:commons] → 8 principles implemented
[planetary:9boundaries] → κ per resource type
[canvas:20limites] → FOT signals as cognitive load triggers
```

## Referencias
- `docs/entregables/mapa-mecanica-genesis.md` §3 (AME-PC, FOT, 27 dominios, correlación, Ostrom)
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.3 (AME-PC → γ-CARMIS + Ostrom)
- `skills-archive/ame-pc-export/AME-PC-Manual.md` (Original AME-PC manual v0.1.0)
- `skills-archive/ame-pc-export/*.ts` (TS types: ame-correlation-framework, sensing-engine, ttgm-*)
- `skills-archive/ralph-runner/SKILL.md` (Ralph runner para governance)
- `src/core/lib/gamma-carmis.ts` (HSCSG γ-CARMIS base)
- `src/core/lib/planetary-boundaries.ts` (κ per resource)
- `src/core/lib/triaxial-arbiter.ts` (binding resolution)
- `src/core/lib/decision-ladder.ts` (48h/72h/168h timeouts)