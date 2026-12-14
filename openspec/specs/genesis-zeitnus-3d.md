---
spec: genesis-zeitnus-3d
version: 1.0.0
layer: 0
credoSet: C_GZ_3D
harmony: 0.78
kappa: 0.60
transducesFrom:
  - source: "Genesis Zero Bot — 3d-force-graph (Three.js/WebGL force-directed graph visualization of semantic graph)"
    functor: "F_Genesis_3D"
  - source: "Genesis Zero Bot — big_space Telegram topic visualization (765 messages as spheres, reply chains as lines)"
    functor: "F_Genesis_BigSpace"
  - source: "HSCSG v15 OS — spec-indexer graph (nodes = specs, edges = funtores + vasos comunicantes)"
    functor: "F_HSCSG_3D"
  - source: "HSCSG v15 OS — credoSet registry (𝕮 nodes with harmony/kappa/relations)"
    functor: "F_HSCSG_Credo3D"
transducesTo:
  - target: "packages/genesis-zeitnus-3d/src/spec-graph.tsx"
    functor: "F_3D_SpecGraph"
  - target: "packages/genesis-zeitnus-3d/src/credo-graph.tsx"
    functor: "F_3D_CredoGraph"
  - target: "packages/genesis-zeitnus-3d/src/fot-graph.tsx"
    functor: "F_3D_FOTGraph"
  - target: "packages/genesis-zeitnus-3d/src/force-layout.ts"
    functor: "F_3D_ForceLayout"
  - target: "skills/genesis-zeitnus-3d/SKILL.md"
    functor: "F_3D_Skill"
  - target: "openspec/specs/genesis-zeitnus-brain.md (spec-indexer)"
    functor: "F_3D_BrainData"
  - target: "openspec/specs/genesis-zeitnus-ame.md (FOT/Domain)"
    functor: "F_3D_AMEData"
verification:
  mental: "typescript types compile + React Three Fiber components + force layout + WebGL shaders"
  simulation: "fast-check: 1000 nodes + 5000 edges → 60fps + camera controls + node click → detail panel"
  laboratory: "Deploy Vercel: spec-indexer graph loads <3s → camera orbit/pan/zoom → node click → detail → triaxial verify"
antiRules:
  - "FCP: no 'just visualization' — interactive exploration + triaxial verification integration"
  - "TAD: no delayed rendering — progressive loading + LOD (level of detail) for >500 nodes"
  - "HD: no copiar Three.js examples sin funtor — F_3D_ForceLayout obligatorio"
  - "L5: no PI violation — 3D DECLARA incapacidadDeclarada[] (GPU limits, colorblind accessibility)"
  - "L14: no '3DGraph' como identidad — resolver exploration + verification, no naming"
---

# GENESIS-ZEITNUS-3D: Spec-Indexer + FOT + CredoSet Visualization (React Three Fiber)

## Propósito
Implementar **visualización 3D interactiva** del **grafo de conocimiento HSCSG** (spec-indexer: specs como nodos, funtores/vasos como edges) + **FOT/Domain health (AME-PC)** + **CredoSet registry** usando **React Three Fiber (R3F)** + **Three.js/WebGL**, con **force-directed layout**, **progressive loading**, **LOD**, **camera controls**, y **integración triaxial** (click nodo → detail panel → triaxial verification).

## 𝕮 3D Visualization (CredoSet)
```typescript
interface ThreeDCredoSet {
  id: "C_GZ_3D";
  observer: "Genesis-Zeitnus-Bot / Nodos Piloto / Researchers";
  domain: "Visualización 3D epistémica (Capa 0 - Epistémica)";
  elements: [
    "SpecGraph: nodos = specs OpenSpec, edges = funtores (transducesFrom/To) + vasos comunicantes",
    "CredoGraph: nodos = 𝕮 (credoSet), edges = relations (strength), color = harmony/kappa ratio",
    "FOTGraph: 5 indicadores FOT como nodos centrales + 27 dominios como satélites + edges = correlaciones",
    "ForceLayout: d3-force-3d / custom Verlet integration → stable positions → GPU instancing",
    "ProgressiveLoading: chunked loading (specs first, then funtores, then vasos) + LOD",
    "CameraControls: orbit/pan/zoom + focus on node + smooth transitions",
    "NodeDetailPanel: click → side panel con spec/credo/FOT detail + triaxial verification status",
    "TriaxialIntegration: detail panel muestra mental/sim/lab status + links a verification logs",
    "Accessibility: colorblind palettes + keyboard nav + screen reader labels + reduced motion",
    "Export: PNG/GLTF/JSON export para papers + offline analysis"
  ];
  harmony: 0.78;
  kappa: 0.60;
  incapacidadDeclarada: [
    "GPU memory limits: >5000 nodes requiere LOD + frustum culling",
    "Force layout non-determinístico → seed fijado para reproducibilidad",
    "Colorblind accessibility: ~8% hombres daltónicos → paletas verificadas (viridis/cividis)",
    "Mobile WebGL performance variable → fallback 2D canvas (d3-force) si WebGL2 no disponible",
    "Large graph layout time: >1000 nodos → layout async en Web Worker"
  ];
  relations: [
    { to: "C_GZ_Brain", type: "visualizes", strength: 0.95 },
    { to: "C_GZ_AME", type: "visualizes", strength: 0.9 },
    { to: "C_GZ_Telegram", type: "exports", strength: 0.7 },
    { to: "C_GZ_Assimilation", type: "visualizes", strength: 0.8 }
  ];
}
```

## Arquitectura Visualización (3 Grafos Principales)

```mermaid
graph TB
    subgraph "Spec-Indexer Graph"
        S1[Spec Nodes] -->|funtores| S2[Spec Nodes]
        S1 -.->|vasos comunicantes| S2
    end
    
    subgraph "CredoSet Registry Graph"
        C1[𝕮 Nodes] -->|relations| C2[𝕮 Nodes]
        C1 -.->|harmony/kappa| C2
    end
    
    subgraph "FOT/Domain Graph (AME-PC)"
        F1[FOT 5 Indicators] -->|correlation| D1[27 Domains]
        D1 -->|primary signals| D2[Domain Metrics]
        F1 -.->|TTGM Geometry| F2[TTGM Vectors]
    end
    
    subgraph "3D Engine (React Three Fiber)"
        SG[Spec Graph] --> R3F[Canvas + Force Layout]
        CG[Credo Graph] --> R3F
        FG[FOT/Domain Graph] --> R3F
        R3F --> Controls[OrbitControls + Focus]
        R3F --> Detail[Detail Panel + Triaxial]
        R3F --> Export[PNG/GLTF/JSON]
    end
```

## Tipos Principales

```typescript
// packages/genesis-zeitnus-3d/src/types.ts

// Nodo base para todos los grafos
export interface GraphNode3D {
  id: string;
  type: 'spec' | 'credo' | 'fot' | 'domain' | 'planetary' | 'skill';
  position: THREE.Vector3;      // x, y, z (force layout output)
  velocity: THREE.Vector3;      // para force layout
  mass: number;                 // para force layout
  fixed: boolean;               // si posición fija (manual)
  
  // Visual properties
  color: string;                // hex o Three.js Color
  size: number;                 // radio esfera
  opacity: number;              // 0-1
  glow: boolean;                // bloom effect
  label: string;                // texto visible
  
  // Data payload
  data: SpecNodeData | CredoNodeData | FOTNodeData | DomainNodeData;
  
  // Triaxial status
  triaxial?: TriaxialStatus;
}

// Edge base
export interface GraphEdge3D {
  id: string;
  source: string;               // node id
  target: string;               // node id
  type: 'functor' | 'vaso' | 'relation' | 'correlation' | 'signal';
  strength: number;             // 0-1 (grosor línea)
  color: string;                // color línea
  animated: boolean;            // flujo animado
  data: FuntorData | VasoData | RelationData | CorrelationData;
}

// Spec Node Data
export interface SpecNodeData {
  specId: string;
  specPath: string;
  credoSet: CredoSetSummary;    // harmony, kappa, elements count
  funtores: FuntorSummary[];    // transducesFrom/To count
  verification: VerificationStatus; // mental/sim/lab
  vasosComunicantes: string[];  // count
  lastVerified: string;
  hash: string;
}

// Credo Node Data
export interface CredoNodeData {
  credoId: string;
  name: string;
  domain: string;
  harmony: number;              // 0-1
  kappa: number;                // 0-1
  elements: string[];           // count
  relations: RelationSummary[]; // count + strength
  verified: boolean;
  lastVerified: string;
}

// FOT Node Data (5 indicators)
export interface FOTNodeData {
  indicator: keyof FOTIndicators;
  value: number;                // 0-1 current
  history: number[];            // last 50 values
  composite: number;            // MIN(indicators)
  trend: 'improving' | 'stable' | 'degrading';
  critical: boolean;            // value < 0.3
}

// Domain Node Data (27 domains)
export interface DomainNodeData {
  domainId: string;
  name: string;
  triad: string;
  primarySignals: string[];     // 4 primary
  metrics: DomainMetrics;       // 14 categories 0-1
  planetaryBoundary: string;    // linked boundary
  kappa: number;                // planetary κ
  status: 'safe' | 'caution' | 'exceeded';
  barnRaising: boolean;         // correlation engine
  declineWarning: DeclineWarning | null;
}

// Planetary Boundary Node
export interface PlanetaryNodeData {
  boundaryId: string;
  name: string;
  currentValue: number;
  boundaryLimit: number;
  ratio: number;                // current/limit
  status: 'safe' | 'caution' | 'exceeded' | 'unknown';
  kappa: number;
  domainsAffected: string[];
}
```

## Force Layout Engine (Custom Verlet Integration)

```typescript
// packages/genesis-zeitnus-3d/src/force-layout.ts

export interface ForceLayoutConfig {
  // Fuerza de repulsión (Coulomb)
  repulsionStrength: number;     // default: -50
  repulsionDistance: number;     // default: 100
  repulsionTheta: number;        // Barnes-Hut theta: 0.5
  
  // Fuerza de atracción (Hooke)
  attractionStrength: number;    // default: 0.01
  attractionDistance: number;    // default: 50
  
  // Centro de gravedad
  centerStrength: number;        // default: 0.005
  
  // Colisión
  collisionRadius: number;       // default: 5
  collisionIterations: number;   // default: 2
  
  // Damping
  velocityDecay: number;         // default: 0.9
  minVelocity: number;           // default: 0.01
  
  // Barnes-Hut quadtree
  useQuadtree: boolean;          // true para >500 nodos
  quadtreeTheta: number;         // 0.5
  
  // Timing
  maxIterations: number;         // default: 300
  targetFPS: number;             // 60
  convergenceThreshold: number;  // 0.01
}

// Force Layout Engine (Verlet Integration + Barnes-Hut)
export class ForceLayout3D {
  private nodes: Map<string, GraphNode3D> = new Map();
  private edges: GraphEdge3D[] = [];
  private config: ForceLayoutConfig;
  private quadtree: Quadtree | null = null;
  private iteration = 0;
  private converged = false;
  
  constructor(config: Partial<ForceLayoutConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }
  
  addNode(node: GraphNode3D): void {
    this.nodes.set(node.id, node);
  }
  
  addEdge(edge: GraphEdge3D): void {
    this.edges.push(edge);
  }
  
  // Step único de force layout (llamar en animation frame)
  step(): boolean {
    if (this.converged) return true;
    
    this.updateQuadtree();
    this.applyForces();
    this.integrateVerlet();
    this.handleCollisions();
    this.applyCenterForce();
    this.applyDamping();
    
    this.iteration++;
    this.converged = this.checkConvergence() || this.iteration >= this.config.maxIterations;
    
    return !this.converged; // true = continue, false = done
  }
  
  private applyForces(): void {
    // Repulsión (Barnes-Hut para O(n log n))
    if (this.config.useQuadtree && this.nodes.size > 500) {
      this.applyRepulsionBarnesHut();
    } else {
      this.applyRepulsionBruteForce();
    }
    
    // Atracción (edges)
    this.applyAttraction();
  }
  
  private applyRepulsionBarnesHut(): void {
    this.quadtree = new Quadtree(this.nodes);
    
    for (const node of this.nodes.values()) {
      if (node.fixed) continue;
      const force = this.quadtree.calculateForce(node.position, this.config);
      node.velocity.add(force);
    }
  }
  
  private applyAttraction(): void {
    for (const edge of this.edges) {
      const source = this.nodes.get(edge.source);
      const target = this.nodes.get(edge.target);
      if (!source || !target || (source.fixed && target.fixed)) continue;
      
      const direction = target.position.clone().sub(source.position);
      const distance = direction.length();
      if (distance === 0) continue;
      
      const force = direction.normalize().multiplyScalar(
        this.config.attractionStrength * distance * edge.strength
      );
      
      if (!source.fixed) source.velocity.sub(force);
      if (!target.fixed) target.velocity.add(force);
    }
  }
  
  // Layout progresivo para grafos grandes (>1000 nodos)
  async layoutAsync(
    nodes: GraphNode3D[], 
    edges: GraphEdge3D[],
    onProgress?: (iteration: number, total: number) => void
  ): Promise<Map<string, GraphNode3D>> {
    this.nodes = new Map(nodes.map(n => [n.id, n]));
    this.edges = edges;
    this.iteration = 0;
    this.converged = false;
    
    // Inicializar posiciones aleatorias en esfera
    for (const node of this.nodes.values()) {
      if (!node.fixed) {
        const radius = 50 + Math.random() * 100;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        node.position.set(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        );
        node.velocity.set(0, 0, 0);
      }
    }
    
    // Run layout en chunks para no bloquear main thread
    const chunkSize = 10;
    while (!this.converged) {
      for (let i = 0; i < chunkSize; i++) {
        this.step();
      }
      if (onProgress) onProgress(this.iteration, this.config.maxIterations);
      await new Promise(r => setTimeout(r, 0)); // yield to main thread
    }
    
    return this.nodes;
  }
}
```

## React Three Fiber Components

```tsx
// packages/genesis-zeitnus-3d/src/SpecGraph.tsx

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows } from '@react-three/drei';
import { useGraphStore } from './graph-store';

export function SpecGraphCanvas({ 
  graphType = 'spec', // 'spec' | 'credo' | 'fot' | 'domain'
  onNodeClick,
  triaxialMode = false
}: SpecGraphProps) {
  const { nodes, edges, layout } = useGraphStore(graphType);
  
  return (
    <Canvas
      camera={{ position: [0, 0, 150], fov: 50 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      onCreated={({ gl }) => { gl.setClearColor(0x0a0a0a, 1); }}
    >
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 50, 300]} />
      
      {/* Lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[50, 100, 50]} intensity={1} castShadow />
      <pointLight position={[-50, 50, -50]} intensity={0.5} color="#ff6b6b" />
      <pointLight position={[50, -50, 50]} intensity={0.3} color="#4ecdc4" />
      
      {/* Force Layout Runner */}
      <ForceLayoutRunner nodes={nodes} edges={edges} />
      
      {/* Nodes */}
      <group>
        {Array.from(nodes.values()).map(node => (
          <GraphNode3D 
            key={node.id} 
            node={node} 
            onClick={onNodeClick}
            triaxialMode={triaxialMode}
          />
        ))}
      </group>
      
      {/* Edges */}
      <group>
        {edges.map(edge => (
          <GraphEdge3D key={edge.id} edge={edge} />
        ))}
      </group>
      
      {/* Controls */}
      <OrbitControls 
        enablePan={true} 
        enableZoom={true} 
        enableRotate={true}
        minDistance={10}
        maxDistance={500}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
      
      {/* Contact Shadows for depth */}
      <ContactShadows opacity={0.3} scale={200} blur={2} far={100} />
      
      {/* HTML Overlay for labels (optional) */}
      <Html wrapperClass="graph-labels">
        {Array.from(nodes.values()).filter(n => !n.fixed).map(node => (
          <Html key={node.id} transform position={node.position} scaleFactor={1.5}>
            <span className={`node-label ${node.data.triaxial?.status}`}>
              {node.label}
            </span>
          </Html>
        ))}
      </Html>
    </Canvas>
  );
}

// Node Component with Triaxial Status Visualization
function GraphNode3D({ node, onClick, triaxialMode }: { node: GraphNode3D; onClick: Function; triaxialMode: boolean }) {
  const { color, size, glow, triaxial } = node;
  const isCritical = triaxial?.status === 'failed';
  const isWarning = triaxial?.status === 'warning';
  const isPassed = triaxial?.status === 'passed';
  
  const nodeColor = triaxialMode 
    ? (isCritical ? '#ff4444' : isWarning ? '#ffaa00' : isPassed ? '#44ff44' : color)
    : color;
  
  return (
    <mesh
      onClick={(e) => { e.stopPropagation(); onClick(node); }}
      onPointerOver={(e) => { e.stopPropagation(); }}
      position={node.position}
      scale={size}
    >
      {/* Core Sphere */}
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={nodeColor}
        emissive={glow ? nodeColor : '#000000'}
        emissiveIntensity={glow ? 0.5 : 0}
        transparent
        opacity={0.9}
        metalness={0.1}
        roughness={0.3}
      />
      
      {/* Triaxial Status Ring */}
      {triaxialMode && triaxial && (
        <>
          <ringGeometry args={[1.2, 1.4, 32]} />
          <meshBasicMaterial
            color={isCritical ? '#ff4444' : isWarning ? '#ffaa00' : '#44ff44'}
            side={THREE.DoubleSide}
            transparent
            opacity={0.6}
          />
          <mesh rotation={[-Math.PI / 2, 0, 0]} />
        </>
      )}
      
      {/* Glow Bloom (for high harmony nodes) */}
      {glow && (
        <mesh>
          <sphereGeometry args={[1.5, 16, 16]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
            depthWrite={false}
          />
        </mesh>
      )}
    </mesh>
  );
}

// Edge Component with Animation
function GraphEdge3D({ edge }: { edge: GraphEdge3D }) {
  const sourcePos = useGraphStore.getState().nodes.get(edge.source)?.position;
  const targetPos = useGraphStore.getState().nodes.get(edge.target)?.position;
  
  if (!sourcePos || !targetPos) return null;
  
  const midPoint = sourcePos.clone().add(targetPos).multiplyScalar(0.5);
  const distance = sourcePos.distanceTo(targetPos);
  
  return (
    <line
      key={edge.id}
      position={[
        [sourcePos.x, sourcePos.y, sourcePos.z],
        [targetPos.x, targetPos.y, targetPos.z]
      ]}
    >
      <lineMaterial
        color={edge.color}
        linewidth={Math.max(1, edge.strength * 3)}
        dashed={edge.animated}
        dashSize={2}
        gapSize={2}
        opacity={0.6}
        transparent
      />
      
      {/* Animated flow particles for functors */}
      {edge.animated && edge.type === 'functor' && (
        <FlowParticles 
          start={sourcePos} 
          end={targetPos} 
          color={edge.color} 
          speed={0.5}
        />
      )}
    </line>
  );
}
```

## Detail Panel + Triaxial Integration

```tsx
// packages/genesis-zeitnus-3d/src/DetailPanel.tsx

export function DetailPanel({ 
  selectedNode, 
  onClose,
  onTriaxialVerify 
}: { 
  selectedNode: GraphNode3D | null; 
  onClose: () => void; 
  onTriaxialVerify: (nodeId: string, mode: 'mental' | 'simulation' | 'laboratory' | 'full') => Promise<void>;
}) {
  if (!selectedNode) return null;
  
  const { data, triaxial } = selectedNode;
  
  return (
    <div className="detail-panel" role="dialog" aria-labelledby="detail-title">
      <header className="panel-header">
        <h2 id="detail-title">
          <span className={`node-type-badge ${selectedNode.type}`}>{selectedNode.type.toUpperCase()}</span>
          {selectedNode.label}
        </h2>
        <button onClick={onClose} aria-label="Cerrar panel">×</button>
      </header>
      
      <div className="panel-content">
        {/* Triaxial Status */}
        <section className="triaxial-status">
          <h3>Verificación Triaxial</h3>
          <div className="triaxial-grid">
            <TriaxialBadge 
              mode="mental" 
              status={triaxial?.mental}
              onClick={() => onTriaxialVerify(selectedNode.id, 'mental')}
            />
            <TriaxialBadge 
              mode="simulación" 
              status={triaxial?.simulation}
              onClick={() => onTriaxialVerify(selectedNode.id, 'simulation')}
            />
            <TriaxialBadge 
              mode="laboratorio" 
              status={triaxial?.laboratory}
              onClick={() => onTriaxialVerify(selectedNode.id, 'laboratory')}
            />
            <TriaxialBadge 
              mode="full" 
              status={triaxial?.overall}
              onClick={() => onTriaxialVerify(selectedNode.id, 'full')}
              primary
            />
          </div>
        </section>
        
        {/* Data específico por tipo */}
        <section className="node-data">
          {renderNodeData(data)}
        </section>
        
        {/* Vasos Comunicantes / Funtores / Relations */}
        <section className="connections">
          <h3>Conexiones</h3>
          <div className="connections-list">
            {renderConnections(selectedNode)}
          </div>
        </section>
        
        {/* Actions */}
        <section className="actions">
          <button onClick={() => onTriaxialVerify(selectedNode.id, 'full')}>
            Ejecutar Verificación Triaxial Completa
          </button>
          <button onClick={() => exportNode(selectedNode)}>Exportar (JSON/GLTF)</button>
        </section>
      </div>
    </div>
  );
}

function TriaxialBadge({ mode, status, onClick, primary }: { 
  mode: string; 
  status: 'passed' | 'failed' | 'pending' | 'unknown'; 
  onClick: () => void; 
  primary?: boolean; 
}) {
  const colors = {
    passed: 'bg-green-600 text-white',
    failed: 'bg-red-600 text-white',
    pending: 'bg-yellow-600 text-white',
    unknown: 'bg-gray-600 text-white'
  };
  
  return (
    <button 
      className={`triaxial-badge ${colors[status]} ${primary ? 'primary' : ''}`}
      onClick={onClick}
      disabled={status === 'pending'}
    >
      <span className="mode">{mode}</span>
      <span className={`status status-${status}`}>
        {status === 'passed' ? '✓' : status === 'failed' ? '✗' : status === 'pending' ? '⟳' : '?'}
      </span>
    </button>
  );
}
```

## Progressive Loading + LOD (Level of Detail)

```typescript
// packages/genesis-zeitnus-3d/src/progressive-loading.ts

export interface LoadingConfig {
  // Chunk sizes
  specsChunkSize: number;        // 50 specs per chunk
  funtoresChunkSize: number;     // 100 funtores per chunk
  vasosChunkSize: number;        // 50 vasos per chunk
  credosChunkSize: number;       // 30 credos per chunk
  domainsChunkSize: number;      // 27 domains (single chunk)
  
  // LOD thresholds
  lodHighThreshold: number;      // < 500 nodes: full detail
  lodMediumThreshold: number;    // 500-2000: simplified geometry
  lodLowThreshold: number;       // > 2000: points only
  
  // Performance
  targetFPS: number;             // 60
  frameBudget: number;           // 16.67ms per frame
  maxConcurrentChunks: number;   // 2
}

export class ProgressiveLoader {
  private loadedChunks: Set<string> = new Set();
  private loadingQueue: LoadingChunk[] = [];
  private currentLOD: 'high' | 'medium' | 'low' = 'high';
  
  async loadGraph(graphType: 'spec' | 'credo' | 'fot' | 'domain'): Promise<GraphData> {
    const chunks = this.createChunks(graphType);
    const data: GraphData = { nodes: new Map(), edges: [] };
    
    for (const chunk of chunks) {
      // Check frame budget
      const startTime = performance.now();
      
      const chunkData = await this.loadChunk(chunk);
      this.mergeChunk(data, chunkData);
      this.loadedChunks.add(chunk.id);
      
      // Yield to main thread if frame budget exceeded
      const elapsed = performance.now() - startTime;
      if (elapsed > 10) { // > 10ms = yield
        await new Promise(r => requestAnimationFrame(r));
      }
      
      // Update LOD based on total nodes
      this.updateLOD(data.nodes.size);
    }
    
    return data;
  }
  
  private updateLOD(nodeCount: number): void {
    if (nodeCount > 2000) this.currentLOD = 'low';
    else if (nodeCount > 500) this.currentLOD = 'medium';
    else this.currentLOD = 'high';
  }
  
  // LOD Rendering: diferentes geometrías según distancia/zoom
  getLODGeometry(node: GraphNode3D, cameraDistance: number): THREE.BufferGeometry {
    const { currentLOD } = this;
    
    if (currentLOD === 'high' || cameraDistance < 50) {
      return new THREE.SphereGeometry(1, 32, 32); // Full detail
    } else if (currentLOD === 'medium' || cameraDistance < 150) {
      return new THREE.SphereGeometry(1, 16, 16); // Medium
    } else {
      return new THREE.CircleGeometry(1, 8); // Low: billboard/circle
    }
  }
  
  // Frustum Culling: solo renderizar nodos visibles
  isNodeVisible(node: GraphNode3D, camera: THREE.Camera): boolean {
    const frustum = new THREE.Frustum();
    const projScreenMatrix = new THREE.Matrix4();
    projScreenMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projScreenMatrix);
    
    const sphere = new THREE.Sphere(node.position, node.size * 2);
    return frustum.intersectsSphere(sphere);
  }
}
```

## Verificación Triaxial (Específica 3D)

| Eje | Implementación | Criterio Pase |
|-----|----------------|---------------|
| **Mental** | `tsc --noEmit` + R3F components + force layout + shaders + accessibility | 0 errores, types valid, a11y audit pass |
| **Simulación** | `fast-check`: 1000 nodes + 5000 edges → 60fps + LOD transitions + camera controls + node click | 100%: 60fps maintained, LOD smooth, click → detail panel |
| **Laboratorio** | Deploy Vercel: spec-indexer graph loads <3s → camera orbit/pan/zoom → node click → triaxial verify | Métricas reales: load <3s, 60fps, triaxial integration works |

**Comando:** `npm run verify:triaxial -- --module=genesis-zeitnus-3d`

## KPIs (No Negociables)

| Métrica | Target | Verificación |
|---------|--------|--------------|
| `initial_load_time` | < 3s (spec-indexer graph) | Performance timing |
| `fps_1000_nodes` | ≥ 60fps | Chrome DevTools |
| `fps_5000_nodes` | ≥ 30fps (LOD active) | Chrome DevTools |
| `lod_transition_smooth` | No visual pop | Visual regression |
| `node_click_latency` | < 100ms → detail panel | Interaction timing |
| `triaxial_integration` | 100% nodes show status | Detail panel audit |
| `accessibility_score` | ≥ 95 (axe-core) | a11y audit |
| `triaxial_pass` | 100% (M+S+L) | verify:triaxial logs |

## Vasos Comunicantes

```markdown
[gen:skill:3d-force-graph] → [spec:genesis-zeitnus-3d]
[gen:skill:big_space] → visualization patterns
[spec:genesis-zeitnus-brain] → spec-indexer data source
[spec:genesis-zeitnus-ame] → FOT/Domain/Planetary data source
[spec:genesis-zeitnus-telegram] → export PNG/GLTF → send via unified adapter
[alraico:loopEngine] → real-time FOT/Domain updates → graph updates
[capa:0] → Epistémica (visualización = lucidez)
[boundary:deny] → >5000 nodes sin LOD, colorblind-inaccessible palettes
[mj:LeyIII] → Lucidez: triaxial status visible en cada nodo
[pi:incapacidad] → GPU limits, colorblind accessibility declarados
[canvas:20limites] → LOD thresholds como límites cognitivos
```

## Referencias
- `docs/entregables/mapa-mecanica-genesis.md` §3 (3d-force-graph, big_space)
- `docs/entregables/remezcla-genesis-zeitnus.md` §4.3 (React Three Fiber + spec-indexer)
- `skills-archive/3d-force-graph/` (Original 3d-force-graph examples)
- `skills-archive/big_space_*` (Telegram topic visualization)
- `src/core/lib/spec-indexer.ts` (HSCSG spec-indexer graph)
- `src/core/lib/credoSet.ts` (CredoSet registry)
- `@react-three/fiber` + `@react-three/drei` + `three` + `d3-force-3d`
- `d3-force-3d` para force layout alternativo