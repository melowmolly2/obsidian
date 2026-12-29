import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  GitBranch,
  Move,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  SkipBack,
  SkipForward,
  Trash2,
} from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type GraphAlgo =
  | 'bfs'
  | 'dfs'
  | 'ucs'
  | 'ids'
  | 'bi-bfs'
  | 'greedy'
  | 'astar'
  | 'beam'
  | 'dijkstra'
  | 'bellman-ford'
  | 'floyd-warshall'
  | 'topo'
  | 'tarjan-scc';

type EditTool = 'move' | 'add-node' | 'add-edge' | 'delete';

interface GNode {
  id: number;
  label: string;
  x: number; // 0..720
  y: number; // 0..400
}

interface GEdge {
  id: string;
  u: number;
  v: number;
  w: number;
}

interface GraphStep {
  msg: string;
  activeNode: number | null;
  activeEdge: { u: number; v: number; status: 'check' | 'relax' | 'tree' | 'neg-cycle' | 'back' } | null;
  visited: number[];
  visitedBack?: number[]; // for Bidirectional BFS
  frontierLabel: string;
  frontierItems: string[];
  dist: Record<number, number>; // g / dist / in-degree / disc
  aux?: Record<number, number>; // low[] for Tarjan or f[] for A*
  parent: Record<number, number | null>;
  topoOrder?: number[];
  pathNodes?: number[];
  pathEdges?: [number, number][];
  hasNegCycle?: boolean;
  hasTopoCycle?: boolean;
  // Floyd-Warshall matrix snapshot
  fwMatrix?: number[][];
  fwPivot?: number;
  fwUpdated?: [number, number] | null;
  // Tarjan SCC groups
  sccMap?: Record<number, number>; // nodeId -> scc index
  sccCount?: number;
}

interface PresetDef {
  id: string;
  name: string;
  directed: boolean;
  source: number;
  target: number;
  nodes: GNode[];
  edges: GEdge[];
}

const SCC_COLORS = ['#3fb950', '#38bdf8', '#a78bfa', '#f59e0b', '#f472b6', '#fb923c', '#2dd4bf'];

const PRESETS: PresetDef[] = [
  {
    id: 'weighted',
    name: 'Mạng trọng số',
    directed: false,
    source: 0,
    target: 6,
    nodes: [
      { id: 0, label: 'A', x: 85, y: 200 },
      { id: 1, label: 'B', x: 220, y: 90 },
      { id: 2, label: 'C', x: 225, y: 310 },
      { id: 3, label: 'D', x: 375, y: 195 },
      { id: 4, label: 'E', x: 515, y: 90 },
      { id: 5, label: 'F', x: 520, y: 310 },
      { id: 6, label: 'G', x: 645, y: 200 },
    ],
    edges: [
      { id: '0-1', u: 0, v: 1, w: 4 },
      { id: '0-2', u: 0, v: 2, w: 2 },
      { id: '1-2', u: 1, v: 2, w: 1 },
      { id: '1-3', u: 1, v: 3, w: 5 },
      { id: '2-3', u: 2, v: 3, w: 8 },
      { id: '2-5', u: 2, v: 5, w: 10 },
      { id: '3-4', u: 3, v: 4, w: 2 },
      { id: '3-5', u: 3, v: 5, w: 3 },
      { id: '4-6', u: 4, v: 6, w: 3 },
      { id: '5-6', u: 5, v: 6, w: 2 },
      { id: '1-4', u: 1, v: 4, w: 9 },
    ],
  },
  {
    id: 'dag',
    name: 'DAG (Có hướng)',
    directed: true,
    source: 0,
    target: 6,
    nodes: [
      { id: 0, label: 'A', x: 85, y: 120 },
      { id: 1, label: 'B', x: 85, y: 285 },
      { id: 2, label: 'C', x: 255, y: 95 },
      { id: 3, label: 'D', x: 260, y: 210 },
      { id: 4, label: 'E', x: 430, y: 300 },
      { id: 5, label: 'F', x: 455, y: 120 },
      { id: 6, label: 'G', x: 625, y: 205 },
    ],
    edges: [
      { id: '0-2', u: 0, v: 2, w: 3 },
      { id: '0-3', u: 0, v: 3, w: 6 },
      { id: '1-3', u: 1, v: 3, w: 2 },
      { id: '1-4', u: 1, v: 4, w: 5 },
      { id: '2-5', u: 2, v: 5, w: 4 },
      { id: '3-5', u: 3, v: 5, w: 2 },
      { id: '3-4', u: 3, v: 4, w: 3 },
      { id: '4-6', u: 4, v: 6, w: 2 },
      { id: '5-6', u: 5, v: 6, w: 3 },
    ],
  },
  {
    id: 'neg-edge',
    name: 'Có cạnh âm',
    directed: true,
    source: 0,
    target: 5,
    nodes: [
      { id: 0, label: 'A', x: 85, y: 200 },
      { id: 1, label: 'B', x: 245, y: 95 },
      { id: 2, label: 'C', x: 245, y: 305 },
      { id: 3, label: 'D', x: 445, y: 95 },
      { id: 4, label: 'E', x: 445, y: 305 },
      { id: 5, label: 'F', x: 625, y: 200 },
    ],
    edges: [
      { id: '0-1', u: 0, v: 1, w: 6 },
      { id: '0-2', u: 0, v: 2, w: 7 },
      { id: '1-3', u: 1, v: 3, w: 5 },
      { id: '1-4', u: 1, v: 4, w: -4 },
      { id: '1-2', u: 1, v: 2, w: 8 },
      { id: '2-3', u: 2, v: 3, w: -3 },
      { id: '2-4', u: 2, v: 4, w: 9 },
      { id: '3-5', u: 3, v: 5, w: 2 },
      { id: '4-5', u: 4, v: 5, w: 7 },
      { id: '3-1', u: 3, v: 1, w: -2 },
    ],
  },
  {
    id: 'neg-cycle',
    name: 'Chu trình âm',
    directed: true,
    source: 0,
    target: 4,
    nodes: [
      { id: 0, label: 'A', x: 95, y: 200 },
      { id: 1, label: 'B', x: 270, y: 100 },
      { id: 2, label: 'C', x: 455, y: 100 },
      { id: 3, label: 'D', x: 365, y: 300 },
      { id: 4, label: 'E', x: 615, y: 200 },
    ],
    edges: [
      { id: '0-1', u: 0, v: 1, w: 4 },
      { id: '1-2', u: 1, v: 2, w: 3 },
      { id: '2-3', u: 2, v: 3, w: -6 },
      { id: '3-1', u: 3, v: 1, w: 1 },
      { id: '2-4', u: 2, v: 4, w: 2 },
    ],
  },
  {
    id: 'scc-demo',
    name: 'Đồ thị SCC',
    directed: true,
    source: 0,
    target: 6,
    nodes: [
      { id: 0, label: 'A', x: 105, y: 110 },
      { id: 1, label: 'B', x: 235, y: 110 },
      { id: 2, label: 'C', x: 170, y: 285 },
      { id: 3, label: 'D', x: 380, y: 120 },
      { id: 4, label: 'E', x: 380, y: 285 },
      { id: 5, label: 'F', x: 560, y: 120 },
      { id: 6, label: 'G', x: 620, y: 285 },
    ],
    edges: [
      { id: '0-1', u: 0, v: 1, w: 2 },
      { id: '1-2', u: 1, v: 2, w: 2 },
      { id: '2-0', u: 2, v: 0, w: 2 },
      { id: '1-3', u: 1, v: 3, w: 3 },
      { id: '3-4', u: 3, v: 4, w: 2 },
      { id: '4-3', u: 4, v: 3, w: 2 },
      { id: '3-5', u: 3, v: 5, w: 4 },
      { id: '5-6', u: 5, v: 6, w: 3 },
      { id: '6-5', u: 6, v: 5, w: 3 },
    ],
  },
];

function reconstructPath(
  source: number,
  target: number,
  parent: Record<number, number | null>
): { pathNodes: number[]; pathEdges: [number, number][] } {
  if (source === target) return { pathNodes: [source], pathEdges: [] };
  if (parent[target] === undefined || parent[target] === null) {
    return { pathNodes: [], pathEdges: [] };
  }
  const nodes: number[] = [];
  const edges: [number, number][] = [];
  const seen = new Set<number>();
  let cur: number | null = target;
  while (cur !== null && !seen.has(cur)) {
    seen.add(cur);
    nodes.push(cur);
    const p: number | null = parent[cur] ?? null;
    if (p !== null) edges.push([p, cur]);
    if (cur === source) break;
    cur = p;
  }
  if (nodes[nodes.length - 1] !== source) return { pathNodes: [], pathEdges: [] };
  nodes.reverse();
  edges.reverse();
  return { pathNodes: nodes, pathEdges: edges };
}

function heuristicOf(nodes: GNode[], id: number, target: number): number {
  const a = nodes.find((n) => n.id === id);
  const b = nodes.find((n) => n.id === target);
  if (!a || !b) return 0;
  return Math.round(Math.hypot(a.x - b.x, a.y - b.y) / 70);
}

function buildSteps(
  nodes: GNode[],
  edges: GEdge[],
  directed: boolean,
  algo: GraphAlgo,
  source: number,
  target: number,
  beamWidth: number
): GraphStep[] {
  const labelOf = (id: number) => nodes.find((n) => n.id === id)?.label ?? String(id);
  const adj = new Map<number, { to: number; w: number }[]>();
  const revAdj = new Map<number, { to: number; w: number }[]>();
  nodes.forEach((n) => {
    adj.set(n.id, []);
    revAdj.set(n.id, []);
  });
  for (const e of edges) {
    adj.get(e.u)?.push({ to: e.v, w: e.w });
    revAdj.get(e.v)?.push({ to: e.u, w: e.w });
    if (!directed) {
      adj.get(e.v)?.push({ to: e.u, w: e.w });
      revAdj.get(e.u)?.push({ to: e.v, w: e.w });
    }
  }
  adj.forEach((list) => list.sort((a, b) => a.to - b.to));
  revAdj.forEach((list) => list.sort((a, b) => a.to - b.to));

  const steps: GraphStep[] = [];
  const nodeIds = nodes.map((n) => n.id);
  if (nodeIds.length === 0) return [];
  if (!nodeIds.includes(source) && algo !== 'topo' && algo !== 'tarjan-scc' && algo !== 'floyd-warshall') {
    return [];
  }

  const initDist = () => {
    const d: Record<number, number> = {};
    nodeIds.forEach((id) => (d[id] = Infinity));
    return d;
  };

  // 1. BFS
  if (algo === 'bfs') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    const visited = new Set<number>([source]);
    const queue: number[] = [source];
    dist[source] = 0;
    parent[source] = null;

    steps.push({
      msg: `Khởi tạo BFS từ ${labelOf(source)}: đưa ${labelOf(source)} vào Queue, dist[${labelOf(source)}] = 0.`,
      activeNode: source,
      activeEdge: null,
      visited: Array.from(visited),
      frontierLabel: 'Queue (FIFO)',
      frontierItems: queue.map(labelOf),
      dist: { ...dist },
      parent: { ...parent },
    });

    while (queue.length > 0) {
      const u = queue.shift()!;
      steps.push({
        msg: `Lấy ${labelOf(u)} ra khỏi đầu Queue (tầng ${dist[u]}) để mở rộng các đỉnh kề.`,
        activeNode: u,
        activeEdge: null,
        visited: Array.from(visited),
        frontierLabel: 'Queue (FIFO)',
        frontierItems: queue.map(labelOf),
        dist: { ...dist },
        parent: { ...parent },
      });

      for (const { to: v } of adj.get(u) ?? []) {
        if (!visited.has(v)) {
          visited.add(v);
          dist[v] = dist[u] + 1;
          parent[v] = u;
          queue.push(v);
          steps.push({
            msg: `Thăm cạnh (${labelOf(u)}, ${labelOf(v)}): dist[${labelOf(v)}] = ${dist[v]} → đẩy ${labelOf(v)} vào Queue.`,
            activeNode: v,
            activeEdge: { u, v, status: 'tree' },
            visited: Array.from(visited),
            frontierLabel: 'Queue (FIFO)',
            frontierItems: queue.map(labelOf),
            dist: { ...dist },
            parent: { ...parent },
          });
        } else {
          steps.push({
            msg: `Xét (${labelOf(u)}, ${labelOf(v)}): ${labelOf(v)} đã thăm → bỏ qua.`,
            activeNode: u,
            activeEdge: { u, v, status: 'check' },
            visited: Array.from(visited),
            frontierLabel: 'Queue (FIFO)',
            frontierItems: queue.map(labelOf),
            dist: { ...dist },
            parent: { ...parent },
          });
        }
      }
    }

    const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
    steps.push({
      msg:
        pathNodes.length > 0
          ? `Hoàn tất BFS! Đường ít cạnh nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (${dist[target]} cạnh).`
          : `Hoàn tất BFS! Không có đường đi từ ${labelOf(source)} tới ${labelOf(target)}.`,
      activeNode: target,
      activeEdge: null,
      visited: Array.from(visited),
      frontierLabel: 'Queue (FIFO)',
      frontierItems: [],
      dist: { ...dist },
      parent: { ...parent },
      pathNodes,
      pathEdges,
    });
    return steps;
  }

  // 2. DFS
  if (algo === 'dfs') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    const visited = new Set<number>();
    const order: number[] = [];
    const stack: { node: number; from: number | null }[] = [{ node: source, from: null }];

    steps.push({
      msg: `Khởi tạo DFS từ ${labelOf(source)}: đẩy ${labelOf(source)} vào Stack.`,
      activeNode: source,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Stack (LIFO)',
      frontierItems: [labelOf(source)],
      dist: { ...dist },
      parent: { ...parent },
    });

    while (stack.length > 0) {
      const top = stack.pop()!;
      const u = top.node;
      if (visited.has(u)) continue;
      visited.add(u);
      order.push(u);
      dist[u] = order.length;
      parent[u] = top.from;

      steps.push({
        msg: `Pop ${labelOf(u)} từ Stack → đánh dấu đã thăm (thứ tự #${order.length}).`,
        activeNode: u,
        activeEdge: top.from !== null ? { u: top.from, v: u, status: 'tree' } : null,
        visited: [...order],
        frontierLabel: 'Stack (LIFO)',
        frontierItems: stack.map((s) => labelOf(s.node)),
        dist: { ...dist },
        parent: { ...parent },
      });

      const neighbors = [...(adj.get(u) ?? [])].reverse();
      for (const { to: v } of neighbors) {
        if (!visited.has(v)) {
          stack.push({ node: v, from: u });
          steps.push({
            msg: `Đỉnh kề ${labelOf(v)} chưa thăm → đẩy ${labelOf(v)} lên đỉnh Stack.`,
            activeNode: u,
            activeEdge: { u, v, status: 'check' },
            visited: [...order],
            frontierLabel: 'Stack (LIFO)',
            frontierItems: stack.map((s) => labelOf(s.node)),
            dist: { ...dist },
            parent: { ...parent },
          });
        }
      }
    }

    const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
    steps.push({
      msg:
        pathNodes.length > 0
          ? `Hoàn tất DFS! Thứ tự thăm: ${order.map(labelOf).join(' → ')}. Đường DFS tới ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')}.`
          : `Hoàn tất DFS! Thứ tự thăm: ${order.map(labelOf).join(' → ')}.`,
      activeNode: target,
      activeEdge: null,
      visited: [...order],
      frontierLabel: 'Stack (LIFO)',
      frontierItems: [],
      dist: { ...dist },
      parent: { ...parent },
      pathNodes,
      pathEdges,
    });
    return steps;
  }

  // 3. UCS (Uniform-Cost Search — stops as soon as Goal T is popped!)
  if (algo === 'ucs') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    const closed = new Set<number>();
    const pq: { g: number; u: number }[] = [{ g: 0, u: source }];
    dist[source] = 0;
    parent[source] = null;

    const fmtPQ = () =>
      [...pq]
        .sort((a, b) => a.g - b.g)
        .map((x) => `${labelOf(x.u)}:g=${x.g}`);

    steps.push({
      msg: `Khởi tạo UCS từ ${labelOf(source)} → đích ${labelOf(target)}: mở rộng theo chi phí g(n) nhỏ nhất và DỪNG NGAY khi lấy đích ${labelOf(target)} ra khỏi PQ.`,
      activeNode: source,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Frontier PQ (theo g)',
      frontierItems: fmtPQ(),
      dist: { ...dist },
      parent: { ...parent },
    });

    let found = false;
    while (pq.length > 0) {
      pq.sort((a, b) => a.g - b.g);
      const cur = pq.shift()!;
      if (closed.has(cur.u)) continue;
      closed.add(cur.u);

      if (cur.u === target) {
        found = true;
        const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
        steps.push({
          msg: `GOAL TEST ĐẠT! Lấy đích ${labelOf(target)} ra khỏi PQ với g = ${cur.g} → Dừng sớm! Đường tối ưu: ${pathNodes.map(labelOf).join(' → ')}.`,
          activeNode: target,
          activeEdge: null,
          visited: Array.from(closed),
          frontierLabel: 'Frontier PQ (theo g)',
          frontierItems: fmtPQ(),
          dist: { ...dist },
          parent: { ...parent },
          pathNodes,
          pathEdges,
        });
        break;
      }

      steps.push({
        msg: `Pop ${labelOf(cur.u)} (g = ${cur.g}) từ PQ — chưa phải đích ${labelOf(target)}, mở rộng các đỉnh kề.`,
        activeNode: cur.u,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Frontier PQ (theo g)',
        frontierItems: fmtPQ(),
        dist: { ...dist },
        parent: { ...parent },
      });

      for (const { to: v, w } of adj.get(cur.u) ?? []) {
        const cand = dist[cur.u] + w;
        if (cand < dist[v]) {
          dist[v] = cand;
          parent[v] = cur.u;
          pq.push({ g: cand, u: v });
          steps.push({
            msg: `Mở rộng (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): cập nhật g[${labelOf(v)}] = ${cand} → đưa vào PQ.`,
            activeNode: v,
            activeEdge: { u: cur.u, v, status: 'relax' },
            visited: Array.from(closed),
            frontierLabel: 'Frontier PQ (theo g)',
            frontierItems: fmtPQ(),
            dist: { ...dist },
            parent: { ...parent },
          });
        }
      }
    }

    if (!found) {
      steps.push({
        msg: `UCS kết thúc: PQ rỗng — không có đường từ ${labelOf(source)} tới ${labelOf(target)}.`,
        activeNode: null,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Frontier PQ (theo g)',
        frontierItems: [],
        dist: { ...dist },
        parent: { ...parent },
      });
    }
    return steps;
  }

  // 4. IDS / IDDFS (Iterative Deepening Depth-First Search)
  if (algo === 'ids') {
    const maxDepth = Math.min(nodes.length, 6);
    let found = false;
    let finalParent: Record<number, number | null> = {};
    let finalDist: Record<number, number> = initDist();

    for (let limit = 0; limit <= maxDepth && !found; limit++) {
      const dist = initDist();
      const parent: Record<number, number | null> = {};
      const visited = new Set<number>();
      dist[source] = 0;
      parent[source] = null;

      steps.push({
        msg: `=== Vòng IDS với giới hạn độ sâu L = ${limit} === Bắt đầu DLS(${labelOf(source)}, L=${limit}).`,
        activeNode: source,
        activeEdge: null,
        visited: [],
        frontierLabel: `Giới hạn độ sâu L = ${limit}`,
        frontierItems: [`L = ${limit}`, `Đang tìm ${labelOf(target)}`],
        dist: { ...dist },
        parent: { ...parent },
      });

      const dls = (u: number, depth: number): boolean => {
        visited.add(u);
        dist[u] = depth;
        steps.push({
          msg: `[L=${limit}] Thăm ${labelOf(u)} ở độ sâu d = ${depth}.`,
          activeNode: u,
          activeEdge: parent[u] !== null && parent[u] !== undefined ? { u: parent[u]!, v: u, status: 'tree' } : null,
          visited: Array.from(visited),
          frontierLabel: `DLS (L = ${limit})`,
          frontierItems: [`d = ${depth}/${limit}`, `Đỉnh: ${labelOf(u)}`],
          dist: { ...dist },
          parent: { ...parent },
        });
        if (u === target) return true;
        if (depth >= limit) {
          steps.push({
            msg: `[L=${limit}] Đạt ngưỡng độ sâu tại ${labelOf(u)} → cắt nhánh và quay lui.`,
            activeNode: u,
            activeEdge: null,
            visited: Array.from(visited),
            frontierLabel: `DLS (L = ${limit})`,
            frontierItems: [`Cutoff tại ${labelOf(u)}`],
            dist: { ...dist },
            parent: { ...parent },
          });
          return false;
        }
        for (const { to: v } of adj.get(u) ?? []) {
          if (!visited.has(v)) {
            parent[v] = u;
            if (dls(v, depth + 1)) return true;
          }
        }
        return false;
      };

      if (dls(source, 0)) {
        found = true;
        finalParent = parent;
        finalDist = dist;
        const { pathNodes, pathEdges } = reconstructPath(source, target, finalParent);
        steps.push({
          msg: `Tìm thấy đích ${labelOf(target)} ở giới hạn độ sâu L = ${limit}! Đường đi ngắn nhất (số cạnh): ${pathNodes.map(labelOf).join(' → ')}.`,
          activeNode: target,
          activeEdge: null,
          visited: Array.from(visited),
          frontierLabel: `IDS thành công`,
          frontierItems: [`Tìm thấy ở L = ${limit}`],
          dist: { ...finalDist },
          parent: { ...finalParent },
          pathNodes,
          pathEdges,
        });
      }
    }

    if (!found) {
      steps.push({
        msg: `IDS đã thử tới L = ${maxDepth} nhưng không tìm thấy đường tới ${labelOf(target)}.`,
        activeNode: null,
        activeEdge: null,
        visited: [],
        frontierLabel: 'IDS',
        frontierItems: ['Không tìm thấy'],
        dist: finalDist,
        parent: finalParent,
      });
    }
    return steps;
  }

  // 5. Bidirectional BFS
  if (algo === 'bi-bfs') {
    const distF = initDist();
    const distB = initDist();
    const parF: Record<number, number | null> = { [source]: null };
    const parB: Record<number, number | null> = { [target]: null };
    const visF = new Set<number>([source]);
    const visB = new Set<number>([target]);
    const qF: number[] = [source];
    const qB: number[] = [target];
    distF[source] = 0;
    distB[target] = 0;

    const mergedDist = () => {
      const d: Record<number, number> = {};
      nodeIds.forEach((id) => {
        d[id] = Math.min(distF[id], distB[id]);
      });
      return d;
    };

    steps.push({
      msg: `Khởi tạo Tìm kiếm 2 chiều (Bidirectional BFS): mở rộng đồng thời từ nguồn ${labelOf(source)} (xanh lam) và đích ${labelOf(target)} (tím).`,
      activeNode: source,
      activeEdge: null,
      visited: Array.from(visF),
      visitedBack: Array.from(visB),
      frontierLabel: '2 Hàng đợi (F | B)',
      frontierItems: [`F:[${qF.map(labelOf).join(',')}]`, `B:[${qB.map(labelOf).join(',')}]`],
      dist: mergedDist(),
      parent: parF,
    });

    let meet: number | null = source === target ? source : null;

    while (qF.length > 0 && qB.length > 0 && meet === null) {
      // Forward step
      const u = qF.shift()!;
      for (const { to: v } of adj.get(u) ?? []) {
        if (!visF.has(v)) {
          visF.add(v);
          distF[v] = distF[u] + 1;
          parF[v] = u;
          qF.push(v);
          steps.push({
            msg: `[Chiều xuôi S→] Mở cạnh (${labelOf(u)}→${labelOf(v)}): thêm ${labelOf(v)} vào tập xuôi.`,
            activeNode: v,
            activeEdge: { u, v, status: 'tree' },
            visited: Array.from(visF),
            visitedBack: Array.from(visB),
            frontierLabel: '2 Hàng đợi (F | B)',
            frontierItems: [`F:[${qF.map(labelOf).join(',')}]`, `B:[${qB.map(labelOf).join(',')}]`],
            dist: mergedDist(),
            parent: parF,
          });
          if (visB.has(v)) {
            meet = v;
            break;
          }
        }
      }
      if (meet !== null) break;

      // Backward step
      const u2 = qB.shift()!;
      for (const { to: v2 } of revAdj.get(u2) ?? []) {
        if (!visB.has(v2)) {
          visB.add(v2);
          distB[v2] = distB[u2] + 1;
          parB[v2] = u2;
          qB.push(v2);
          steps.push({
            msg: `[Chiều ngược ←T] Mở cạnh ngược (${labelOf(v2)}→${labelOf(u2)}): thêm ${labelOf(v2)} vào tập ngược.`,
            activeNode: v2,
            activeEdge: { u: v2, v: u2, status: 'back' },
            visited: Array.from(visF),
            visitedBack: Array.from(visB),
            frontierLabel: '2 Hàng đợi (F | B)',
            frontierItems: [`F:[${qF.map(labelOf).join(',')}]`, `B:[${qB.map(labelOf).join(',')}]`],
            dist: mergedDist(),
            parent: parF,
          });
          if (visF.has(v2)) {
            meet = v2;
            break;
          }
        }
      }
    }

    if (meet !== null) {
      const left = reconstructPath(source, meet, parF).pathNodes;
      const right: number[] = [];
      let cur: number | null = parB[meet] ?? null;
      while (cur !== null) {
        right.push(cur);
        cur = parB[cur] ?? null;
      }
      const pathNodes = [...left, ...right];
      const pathEdges: [number, number][] = [];
      for (let i = 0; i < pathNodes.length - 1; i++) {
        pathEdges.push([pathNodes[i], pathNodes[i + 1]]);
      }
      const finalDist = mergedDist();
      finalDist[target] = pathEdges.length;
      steps.push({
        msg: `HAI CHIỀU GẶP NHAU tại đỉnh ${labelOf(meet)}! Đường đi tối ưu: ${pathNodes.map(labelOf).join(' → ')} (${pathEdges.length} cạnh).`,
        activeNode: meet,
        activeEdge: null,
        visited: Array.from(visF),
        visitedBack: Array.from(visB),
        frontierLabel: 'Giao điểm 2 chiều',
        frontierItems: [`Gặp tại ${labelOf(meet)}`],
        dist: finalDist,
        parent: parF,
        pathNodes,
        pathEdges,
      });
    } else {
      steps.push({
        msg: `Tìm kiếm 2 chiều kết thúc: không có đường đi giữa ${labelOf(source)} và ${labelOf(target)}.`,
        activeNode: null,
        activeEdge: null,
        visited: Array.from(visF),
        visitedBack: Array.from(visB),
        frontierLabel: '2 Hàng đợi',
        frontierItems: [],
        dist: mergedDist(),
        parent: parF,
      });
    }
    return steps;
  }

  // 6. Greedy Best-First Search (f(n) = h(n))
  if (algo === 'greedy') {
    const hMap: Record<number, number> = {};
    nodeIds.forEach((id) => (hMap[id] = heuristicOf(nodes, id, target)));
    const dist = initDist();
    const parent: Record<number, number | null> = { [source]: null };
    const closed = new Set<number>();
    const open: { h: number; u: number }[] = [{ h: hMap[source], u: source }];
    dist[source] = 0;

    const fmtOpen = () =>
      [...open]
        .sort((a, b) => a.h - b.h)
        .map((x) => `${labelOf(x.u)}:h=${x.h}`);

    steps.push({
      msg: `Khởi tạo Greedy Best-First Search (chỉ dùng f(n)=h(n) theo khoảng cách Euclid tới ${labelOf(target)}). Kéo thả đỉnh sẽ đổi h(n) trực tiếp!`,
      activeNode: source,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Open PQ (theo h)',
      frontierItems: fmtOpen(),
      dist: { ...dist },
      aux: { ...hMap },
      parent: { ...parent },
    });

    let found = false;
    while (open.length > 0) {
      open.sort((a, b) => a.h - b.h);
      const cur = open.shift()!;
      if (closed.has(cur.u)) continue;
      closed.add(cur.u);

      if (cur.u === target) {
        found = true;
        const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
        steps.push({
          msg: `Greedy tới đích ${labelOf(target)}! Đường tìm được: ${pathNodes.map(labelOf).join(' → ')} (tổng trọng số g = ${dist[target]} — lưu ý Greedy có thể KHÔNG tối ưu!).`,
          activeNode: target,
          activeEdge: null,
          visited: Array.from(closed),
          frontierLabel: 'Open PQ (theo h)',
          frontierItems: fmtOpen(),
          dist: { ...dist },
          aux: { ...hMap },
          parent: { ...parent },
          pathNodes,
          pathEdges,
        });
        break;
      }

      steps.push({
        msg: `Chọn ${labelOf(cur.u)} có h = ${cur.h} nhỏ nhất trong Open để mở rộng.`,
        activeNode: cur.u,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Open PQ (theo h)',
        frontierItems: fmtOpen(),
        dist: { ...dist },
        aux: { ...hMap },
        parent: { ...parent },
      });

      for (const { to: v, w } of adj.get(cur.u) ?? []) {
        if (!closed.has(v) && !open.some((x) => x.u === v)) {
          dist[v] = dist[cur.u] + w;
          parent[v] = cur.u;
          open.push({ h: hMap[v], u: v });
          steps.push({
            msg: `Đưa đỉnh kề ${labelOf(v)} (h=${hMap[v]}) vào Open (g tạm = ${dist[v]}).`,
            activeNode: v,
            activeEdge: { u: cur.u, v, status: 'tree' },
            visited: Array.from(closed),
            frontierLabel: 'Open PQ (theo h)',
            frontierItems: fmtOpen(),
            dist: { ...dist },
            aux: { ...hMap },
            parent: { ...parent },
          });
        }
      }
    }

    if (!found) {
      steps.push({
        msg: `Greedy Best-First kết thúc: không tìm thấy đường tới ${labelOf(target)}.`,
        activeNode: null,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Open PQ',
        frontierItems: [],
        dist: { ...dist },
        aux: { ...hMap },
        parent: { ...parent },
      });
    }
    return steps;
  }

  // 7. A* Search (f(n) = g(n) + h(n))
  if (algo === 'astar') {
    const hMap: Record<number, number> = {};
    nodeIds.forEach((id) => (hMap[id] = heuristicOf(nodes, id, target)));
    const gScore = initDist();
    const fScore = initDist();
    const parent: Record<number, number | null> = { [source]: null };
    const closed = new Set<number>();
    gScore[source] = 0;
    fScore[source] = hMap[source];
    const open: { f: number; u: number }[] = [{ f: fScore[source], u: source }];

    const fmtOpen = () =>
      [...open]
        .sort((a, b) => a.f - b.f)
        .map((x) => `${labelOf(x.u)}:f=${x.f}`);

    steps.push({
      msg: `Khởi tạo A* từ ${labelOf(source)} → ${labelOf(target)}: f(n) = g(n) + h(n). f[${labelOf(source)}] = 0 + ${hMap[source]} = ${hMap[source]}.`,
      activeNode: source,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Open PQ (f = g + h)',
      frontierItems: fmtOpen(),
      dist: { ...gScore },
      aux: { ...hMap },
      parent: { ...parent },
    });

    let found = false;
    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift()!;
      if (closed.has(cur.u)) continue;
      closed.add(cur.u);

      if (cur.u === target) {
        found = true;
        const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
        steps.push({
          msg: `A* TÌM THẤY ĐÍCH ${labelOf(target)}! Đường đi tối ưu: ${pathNodes.map(labelOf).join(' → ')} (g = ${gScore[target]}, chỉ mở rộng ${closed.size}/${nodes.length} đỉnh).`,
          activeNode: target,
          activeEdge: null,
          visited: Array.from(closed),
          frontierLabel: 'Open PQ (f = g + h)',
          frontierItems: fmtOpen(),
          dist: { ...gScore },
          aux: { ...hMap },
          parent: { ...parent },
          pathNodes,
          pathEdges,
        });
        break;
      }

      steps.push({
        msg: `Pop ${labelOf(cur.u)} có f = g(${gScore[cur.u]}) + h(${hMap[cur.u]}) = ${cur.f} nhỏ nhất → mở rộng đỉnh kề.`,
        activeNode: cur.u,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Open PQ (f = g + h)',
        frontierItems: fmtOpen(),
        dist: { ...gScore },
        aux: { ...hMap },
        parent: { ...parent },
      });

      for (const { to: v, w } of adj.get(cur.u) ?? []) {
        const candG = gScore[cur.u] + w;
        if (candG < gScore[v]) {
          gScore[v] = candG;
          fScore[v] = candG + hMap[v];
          parent[v] = cur.u;
          open.push({ f: fScore[v], u: v });
          steps.push({
            msg: `Relax (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): g=${candG}, h=${hMap[v]} → f[${labelOf(v)}] = ${fScore[v]}.`,
            activeNode: v,
            activeEdge: { u: cur.u, v, status: 'relax' },
            visited: Array.from(closed),
            frontierLabel: 'Open PQ (f = g + h)',
            frontierItems: fmtOpen(),
            dist: { ...gScore },
            aux: { ...hMap },
            parent: { ...parent },
          });
        } else {
          steps.push({
            msg: `Xét (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): g mới (${candG}) ≥ g[${labelOf(v)}] (${gScore[v]}) → bỏ qua.`,
            activeNode: cur.u,
            activeEdge: { u: cur.u, v, status: 'check' },
            visited: Array.from(closed),
            frontierLabel: 'Open PQ (f = g + h)',
            frontierItems: fmtOpen(),
            dist: { ...gScore },
            aux: { ...hMap },
            parent: { ...parent },
          });
        }
      }
    }

    if (!found) {
      steps.push({
        msg: `A* kết thúc: không có đường từ ${labelOf(source)} tới ${labelOf(target)}.`,
        activeNode: null,
        activeEdge: null,
        visited: Array.from(closed),
        frontierLabel: 'Open PQ',
        frontierItems: [],
        dist: { ...gScore },
        aux: { ...hMap },
        parent: { ...parent },
      });
    }
    return steps;
  }

  // 8. Beam Search (keeps at most k best nodes per level by h(n))
  if (algo === 'beam') {
    const hMap: Record<number, number> = {};
    nodeIds.forEach((id) => (hMap[id] = heuristicOf(nodes, id, target)));
    const dist = initDist();
    const parent: Record<number, number | null> = { [source]: null };
    const visited = new Set<number>([source]);
    let beam: number[] = [source];
    dist[source] = 0;

    steps.push({
      msg: `Khởi tạo Beam Search (bề rộng chùm k = ${beamWidth}): mỗi tầng chỉ giữ tối đa ${beamWidth} đỉnh có h(n) nhỏ nhất.`,
      activeNode: source,
      activeEdge: null,
      visited: Array.from(visited),
      frontierLabel: `Beam hiện tại (k=${beamWidth})`,
      frontierItems: beam.map((u) => `${labelOf(u)}:h=${hMap[u]}`),
      dist: { ...dist },
      aux: { ...hMap },
      parent: { ...parent },
    });

    let found = false;
    let level = 0;
    while (beam.length > 0 && level < nodes.length) {
      level++;
      if (beam.includes(target)) {
        found = true;
        break;
      }
      const candidates: { u: number; from: number; w: number; h: number }[] = [];
      for (const u of beam) {
        for (const { to: v, w } of adj.get(u) ?? []) {
          if (!visited.has(v)) {
            candidates.push({ u: v, from: u, w, h: hMap[v] });
          }
        }
      }
      // Deduplicate keeping best parent
      const dedup = new Map<number, { u: number; from: number; w: number; h: number }>();
      for (const c of candidates) {
        if (!dedup.has(c.u)) dedup.set(c.u, c);
      }
      const sorted = Array.from(dedup.values()).sort((a, b) => a.h - b.h);
      const kept = sorted.slice(0, beamWidth);
      const dropped = sorted.slice(beamWidth);

      beam = [];
      for (const c of kept) {
        visited.add(c.u);
        dist[c.u] = dist[c.from] + c.w;
        parent[c.u] = c.from;
        beam.push(c.u);
        steps.push({
          msg: `[Tầng ${level}] Giữ ${labelOf(c.u)} (h=${c.h}) trong chùm top-${beamWidth}${dropped.length > 0 ? ` (loại: ${dropped.map((d) => labelOf(d.u)).join(', ')})` : ''}.`,
          activeNode: c.u,
          activeEdge: { u: c.from, v: c.u, status: 'tree' },
          visited: Array.from(visited),
          frontierLabel: `Beam tầng ${level} (k=${beamWidth})`,
          frontierItems: kept.map((x) => `${labelOf(x.u)}:h=${x.h}`),
          dist: { ...dist },
          aux: { ...hMap },
          parent: { ...parent },
        });
        if (c.u === target) {
          found = true;
          break;
        }
      }
      if (found) break;
    }

    const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
    steps.push({
      msg: found
        ? `Beam Search (k=${beamWidth}) tới đích ${labelOf(target)}! Đường đi: ${pathNodes.map(labelOf).join(' → ')} (g = ${dist[target]}).`
        : `Beam Search (k=${beamWidth}) KHÔNG tìm thấy đích ${labelOf(target)} (đích bị cắt khỏi chùm — thử tăng k!).`,
      activeNode: found ? target : null,
      activeEdge: null,
      visited: Array.from(visited),
      frontierLabel: `Kết quả Beam (k=${beamWidth})`,
      frontierItems: found ? ['Tìm thấy'] : ['Bị cắt nhánh'],
      dist: { ...dist },
      aux: { ...hMap },
      parent: { ...parent },
      pathNodes: found ? pathNodes : [],
      pathEdges: found ? pathEdges : [],
    });
    return steps;
  }

  // 9. Dijkstra (full single-source shortest paths)
  if (algo === 'dijkstra') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    const settled = new Set<number>();
    const pq: { d: number; u: number }[] = [{ d: 0, u: source }];
    dist[source] = 0;
    parent[source] = null;

    const formatPQ = () =>
      [...pq]
        .sort((a, b) => a.d - b.d)
        .map((x) => `${labelOf(x.u)}:${x.d}`);

    steps.push({
      msg: `Khởi tạo Dijkstra từ ${labelOf(source)}: tìm đường ngắn nhất tới TẤT CẢ các đỉnh.`,
      activeNode: source,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Priority Queue (min-heap)',
      frontierItems: formatPQ(),
      dist: { ...dist },
      parent: { ...parent },
    });

    while (pq.length > 0) {
      pq.sort((a, b) => a.d - b.d);
      const cur = pq.shift()!;
      if (settled.has(cur.u)) continue;
      settled.add(cur.u);

      steps.push({
        msg: `Chọn đỉnh ${labelOf(cur.u)} có dist nhỏ nhất (${cur.d}) → chốt khoảng cách tối ưu.`,
        activeNode: cur.u,
        activeEdge: null,
        visited: Array.from(settled),
        frontierLabel: 'Priority Queue (min-heap)',
        frontierItems: formatPQ(),
        dist: { ...dist },
        parent: { ...parent },
      });

      for (const { to: v, w } of adj.get(cur.u) ?? []) {
        const cand = dist[cur.u] + w;
        if (cand < dist[v]) {
          const oldStr = dist[v] === Infinity ? '∞' : String(dist[v]);
          dist[v] = cand;
          parent[v] = cur.u;
          pq.push({ d: cand, u: v });
          steps.push({
            msg: `Relax (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): ${dist[cur.u]} + ${w} = ${cand} < ${oldStr} → cập nhật dist[${labelOf(v)}] = ${cand}!`,
            activeNode: v,
            activeEdge: { u: cur.u, v, status: 'relax' },
            visited: Array.from(settled),
            frontierLabel: 'Priority Queue (min-heap)',
            frontierItems: formatPQ(),
            dist: { ...dist },
            parent: { ...parent },
          });
        } else {
          steps.push({
            msg: `Kiểm tra (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): ${cand} ≥ ${dist[v]} → không cải thiện.`,
            activeNode: cur.u,
            activeEdge: { u: cur.u, v, status: 'check' },
            visited: Array.from(settled),
            frontierLabel: 'Priority Queue (min-heap)',
            frontierItems: formatPQ(),
            dist: { ...dist },
            parent: { ...parent },
          });
        }
      }
    }

    const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
    steps.push({
      msg:
        pathNodes.length > 0
          ? `Hoàn tất Dijkstra! Đường ngắn nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (tổng = ${dist[target]}).`
          : `Hoàn tất Dijkstra! Không có đường từ ${labelOf(source)} tới ${labelOf(target)}.`,
      activeNode: target,
      activeEdge: null,
      visited: Array.from(settled),
      frontierLabel: 'Priority Queue (min-heap)',
      frontierItems: [],
      dist: { ...dist },
      parent: { ...parent },
      pathNodes,
      pathEdges,
    });
    return steps;
  }

  // 10. Bellman-Ford
  if (algo === 'bellman-ford') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    dist[source] = 0;
    parent[source] = null;

    const dirEdges: { u: number; v: number; w: number }[] = [];
    for (const e of edges) {
      dirEdges.push({ u: e.u, v: e.v, w: e.w });
      if (!directed) dirEdges.push({ u: e.v, v: e.u, w: e.w });
    }

    steps.push({
      msg: `Khởi tạo Bellman–Ford từ ${labelOf(source)}: duyệt tối đa V−1 = ${Math.max(1, nodes.length - 1)} vòng trên toàn bộ ${dirEdges.length} cạnh.`,
      activeNode: source,
      activeEdge: null,
      visited: [source],
      frontierLabel: 'Trạng thái vòng lặp',
      frontierItems: [`Vòng 0 / ${Math.max(1, nodes.length - 1)}`],
      dist: { ...dist },
      parent: { ...parent },
    });

    const reachable = new Set<number>([source]);
    for (let pass = 1; pass <= Math.max(1, nodes.length - 1); pass++) {
      let updated = false;
      for (const e of dirEdges) {
        if (dist[e.u] === Infinity) continue;
        const cand = dist[e.u] + e.w;
        if (cand < dist[e.v]) {
          const oldStr = dist[e.v] === Infinity ? '∞' : String(dist[e.v]);
          dist[e.v] = cand;
          parent[e.v] = e.u;
          reachable.add(e.v);
          updated = true;
          steps.push({
            msg: `[Vòng ${pass}/${nodes.length - 1}] Relax (${labelOf(e.u)}→${labelOf(e.v)}, w=${e.w}): ${cand} < ${oldStr} → dist[${labelOf(e.v)}] = ${cand}.`,
            activeNode: e.v,
            activeEdge: { u: e.u, v: e.v, status: 'relax' },
            visited: Array.from(reachable),
            frontierLabel: 'Trạng thái vòng lặp',
            frontierItems: [`Vòng ${pass} / ${nodes.length - 1}`, `Có cập nhật`],
            dist: { ...dist },
            parent: { ...parent },
          });
        }
      }
      if (!updated) {
        steps.push({
          msg: `[Vòng ${pass}/${nodes.length - 1}] Không còn cạnh nào cải thiện → hội tụ sớm!`,
          activeNode: null,
          activeEdge: null,
          visited: Array.from(reachable),
          frontierLabel: 'Trạng thái vòng lặp',
          frontierItems: [`Hội tụ ở vòng ${pass}`],
          dist: { ...dist },
          parent: { ...parent },
        });
        break;
      }
    }

    let negEdge: { u: number; v: number; w: number } | null = null;
    for (const e of dirEdges) {
      if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
        negEdge = e;
        break;
      }
    }

    if (negEdge) {
      steps.push({
        msg: `PHÁT HIỆN CHU TRÌNH ÂM ở vòng kiểm tra V: cạnh (${labelOf(negEdge.u)}→${labelOf(negEdge.v)}, w=${negEdge.w}) vẫn giảm được dist!`,
        activeNode: negEdge.v,
        activeEdge: { u: negEdge.u, v: negEdge.v, status: 'neg-cycle' },
        visited: Array.from(reachable),
        frontierLabel: 'Kết luận',
        frontierItems: ['Có chu trình âm'],
        dist: { ...dist },
        parent: { ...parent },
        hasNegCycle: true,
      });
    } else {
      const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
      steps.push({
        msg:
          pathNodes.length > 0
            ? `Hoàn tất Bellman–Ford! Đường ngắn nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (tổng = ${dist[target]}).`
            : `Hoàn tất Bellman–Ford! Không có đường từ ${labelOf(source)} tới ${labelOf(target)}.`,
        activeNode: target,
        activeEdge: null,
        visited: Array.from(reachable),
        frontierLabel: 'Kết luận',
        frontierItems: ['Không chu trình âm'],
        dist: { ...dist },
        parent: { ...parent },
        pathNodes,
        pathEdges,
      });
    }
    return steps;
  }

  // 11. Floyd-Warshall (All-Pairs Shortest Paths)
  if (algo === 'floyd-warshall') {
    const n = nodes.length;
    const idxOf = new Map<number, number>();
    nodes.forEach((nd, i) => idxOf.set(nd.id, i));

    const D: number[][] = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity))
    );
    const nextMat: (number | null)[][] = Array.from({ length: n }, () => Array(n).fill(null));

    for (const e of edges) {
      const i = idxOf.get(e.u);
      const j = idxOf.get(e.v);
      if (i === undefined || j === undefined) continue;
      if (e.w < D[i][j]) {
        D[i][j] = e.w;
        nextMat[i][j] = j;
      }
      if (!directed && e.w < D[j][i]) {
        D[j][i] = e.w;
        nextMat[j][i] = i;
      }
    }

    const rowDistFromSource = (): Record<number, number> => {
      const si = idxOf.get(source) ?? 0;
      const d: Record<number, number> = {};
      nodes.forEach((nd, j) => (d[nd.id] = D[si][j]));
      return d;
    };

    const cloneMat = () => D.map((r) => [...r]);

    steps.push({
      msg: `Khởi tạo ma trận khoảng cách D₀ (${n}×${n}) từ trọng số cạnh trực tiếp. Sẽ lần lượt thử từng đỉnh trung gian k.`,
      activeNode: null,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Đỉnh trung gian k',
      frontierItems: ['Khởi tạo D₀'],
      dist: rowDistFromSource(),
      parent: {},
      fwMatrix: cloneMat(),
      fwPivot: -1,
      fwUpdated: null,
    });

    for (let k = 0; k < n; k++) {
      const kNode = nodes[k];
      steps.push({
        msg: `=== Xét đỉnh trung gian k = ${kNode.label} === Kiểm tra D[i][k] + D[k][j] < D[i][j] cho mọi cặp (i, j).`,
        activeNode: kNode.id,
        activeEdge: null,
        visited: nodes.slice(0, k + 1).map((x) => x.id),
        frontierLabel: 'Đỉnh trung gian k',
        frontierItems: [`k = ${kNode.label} (${k + 1}/${n})`],
        dist: rowDistFromSource(),
        parent: {},
        fwMatrix: cloneMat(),
        fwPivot: k,
        fwUpdated: null,
      });

      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i === j || D[i][k] === Infinity || D[k][j] === Infinity) continue;
          const cand = D[i][k] + D[k][j];
          if (cand < D[i][j]) {
            const oldStr = D[i][j] === Infinity ? '∞' : String(D[i][j]);
            D[i][j] = cand;
            nextMat[i][j] = nextMat[i][k];
            steps.push({
              msg: `Qua k=${kNode.label}: D[${nodes[i].label}][${nodes[j].label}] = ${D[i][k]} + ${D[k][j]} = ${cand} < ${oldStr} → cập nhật!`,
              activeNode: kNode.id,
              activeEdge: { u: nodes[i].id, v: nodes[j].id, status: 'relax' },
              visited: nodes.slice(0, k + 1).map((x) => x.id),
              frontierLabel: 'Cập nhật ma trận',
              frontierItems: [`${nodes[i].label}→${kNode.label}→${nodes[j].label} = ${cand}`],
              dist: rowDistFromSource(),
              parent: {},
              fwMatrix: cloneMat(),
              fwPivot: k,
              fwUpdated: [i, j],
            });
          }
        }
      }
    }

    const hasNeg = D.some((row, i) => row[i] < 0);
    const si = idxOf.get(source);
    const ti = idxOf.get(target);
    const pathNodes: number[] = [];
    const pathEdges: [number, number][] = [];
    if (!hasNeg && si !== undefined && ti !== undefined && nextMat[si][ti] !== null) {
      let curIdx: number | null = si;
      const guard = new Set<number>();
      while (curIdx !== null && !guard.has(curIdx)) {
        guard.add(curIdx);
        pathNodes.push(nodes[curIdx].id);
        if (curIdx === ti) break;
        const nxt: number | null = nextMat[curIdx][ti];
        if (nxt !== null) pathEdges.push([nodes[curIdx].id, nodes[nxt].id]);
        curIdx = nxt;
      }
    }

    steps.push({
      msg: hasNeg
        ? `PHÁT HIỆN CHU TRÌNH ÂM: tồn tại đường chéo chính D[i][i] < 0!`
        : pathNodes.length > 0
          ? `Hoàn tất Floyd–Warshall O(V³)! Đường ngắn nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (D = ${D[si!][ti!]}).`
          : `Hoàn tất Floyd–Warshall O(V³)! Đã có khoảng cách ngắn nhất giữa mọi cặp đỉnh.`,
      activeNode: null,
      activeEdge: null,
      visited: nodes.map((x) => x.id),
      frontierLabel: 'Hoàn tất O(V³)',
      frontierItems: hasNeg ? ['Chu trình âm!'] : ['Mọi cặp đỉnh tối ưu'],
      dist: rowDistFromSource(),
      parent: {},
      fwMatrix: cloneMat(),
      fwPivot: -1,
      fwUpdated: null,
      pathNodes,
      pathEdges,
      hasNegCycle: hasNeg,
    });
    return steps;
  }

  // 12. Topological Sort (Kahn)
  if (algo === 'topo') {
    const indeg: Record<number, number> = {};
    nodeIds.forEach((id) => (indeg[id] = 0));
    for (const e of edges) {
      if (indeg[e.v] !== undefined) indeg[e.v]++;
    }
    const queue = nodeIds.filter((id) => indeg[id] === 0);
    const topoOrder: number[] = [];

    steps.push({
      msg: `Khởi tạo Kahn's Topo Sort: các đỉnh bậc vào in-degree = 0: [${queue.map(labelOf).join(', ') || 'rỗng'}].`,
      activeNode: null,
      activeEdge: null,
      visited: [],
      frontierLabel: 'Queue (in-degree = 0)',
      frontierItems: queue.map(labelOf),
      dist: { ...indeg },
      parent: {},
      topoOrder: [],
    });

    while (queue.length > 0) {
      const u = queue.shift()!;
      topoOrder.push(u);
      steps.push({
        msg: `Lấy ${labelOf(u)} đưa vào thứ tự Topo: [${topoOrder.map(labelOf).join(' → ')}].`,
        activeNode: u,
        activeEdge: null,
        visited: [...topoOrder],
        frontierLabel: 'Queue (in-degree = 0)',
        frontierItems: queue.map(labelOf),
        dist: { ...indeg },
        parent: {},
        topoOrder: [...topoOrder],
      });

      for (const e of edges.filter((ed) => ed.u === u)) {
        indeg[e.v] = Math.max(0, (indeg[e.v] ?? 0) - 1);
        if (indeg[e.v] === 0) {
          queue.push(e.v);
          steps.push({
            msg: `Xóa (${labelOf(u)}→${labelOf(e.v)}): in-degree[${labelOf(e.v)}] = 0 → đẩy ${labelOf(e.v)} vào Queue!`,
            activeNode: e.v,
            activeEdge: { u, v: e.v, status: 'relax' },
            visited: [...topoOrder],
            frontierLabel: 'Queue (in-degree = 0)',
            frontierItems: queue.map(labelOf),
            dist: { ...indeg },
            parent: {},
            topoOrder: [...topoOrder],
          });
        } else {
          steps.push({
            msg: `Xóa (${labelOf(u)}→${labelOf(e.v)}): in-degree[${labelOf(e.v)}] còn ${indeg[e.v]}.`,
            activeNode: u,
            activeEdge: { u, v: e.v, status: 'check' },
            visited: [...topoOrder],
            frontierLabel: 'Queue (in-degree = 0)',
            frontierItems: queue.map(labelOf),
            dist: { ...indeg },
            parent: {},
            topoOrder: [...topoOrder],
          });
        }
      }
    }

    const hasCycle = topoOrder.length < nodes.length;
    steps.push({
      msg: hasCycle
        ? `Đồ thị CÓ CHU TRÌNH! Chỉ sắp xếp được ${topoOrder.length}/${nodes.length} đỉnh → không có thứ tự Topo.`
        : `Hoàn tất Topological Sort (Kahn): ${topoOrder.map(labelOf).join(' → ')}.`,
      activeNode: null,
      activeEdge: null,
      visited: [...topoOrder],
      frontierLabel: 'Thứ tự Topo',
      frontierItems: topoOrder.map(labelOf),
      dist: { ...indeg },
      parent: {},
      topoOrder: [...topoOrder],
      hasTopoCycle: hasCycle,
    });
    return steps;
  }

  // 13. Tarjan SCC (Strongly Connected Components — directed)
  const disc: Record<number, number> = {};
  const low: Record<number, number> = {};
  const onStack = new Set<number>();
  const st: number[] = [];
  const sccMap: Record<number, number> = {};
  let timer = 0;
  let sccCount = 0;
  const visitedOrder: number[] = [];

  steps.push({
    msg: `Khởi tạo Tarjan SCC: tìm tất cả Thành phần liên thông mạnh trong 1 lượt DFS duy nhất O(V + E).`,
    activeNode: null,
    activeEdge: null,
    visited: [],
    frontierLabel: 'Tarjan Stack',
    frontierItems: [],
    dist: { ...disc },
    aux: { ...low },
    parent: {},
    sccMap: { ...sccMap },
    sccCount: 0,
  });

  const dfsTarjan = (u: number) => {
    timer++;
    disc[u] = timer;
    low[u] = timer;
    st.push(u);
    onStack.add(u);
    visitedOrder.push(u);

    steps.push({
      msg: `Thăm ${labelOf(u)}: gán disc[${labelOf(u)}] = low[${labelOf(u)}] = ${timer}, đẩy vào Tarjan Stack.`,
      activeNode: u,
      activeEdge: null,
      visited: [...visitedOrder],
      frontierLabel: 'Tarjan Stack',
      frontierItems: st.map(labelOf),
      dist: { ...disc },
      aux: { ...low },
      parent: {},
      sccMap: { ...sccMap },
      sccCount,
    });

    for (const e of edges.filter((ed) => ed.u === u)) {
      const v = e.v;
      if (disc[v] === undefined) {
        steps.push({
          msg: `Cạnh cây (${labelOf(u)}→${labelOf(v)}): ${labelOf(v)} chưa thăm → đệ quy xuống ${labelOf(v)}.`,
          activeNode: v,
          activeEdge: { u, v, status: 'tree' },
          visited: [...visitedOrder],
          frontierLabel: 'Tarjan Stack',
          frontierItems: st.map(labelOf),
          dist: { ...disc },
          aux: { ...low },
          parent: {},
          sccMap: { ...sccMap },
          sccCount,
        });
        dfsTarjan(v);
        low[u] = Math.min(low[u], low[v]);
      } else if (onStack.has(v)) {
        low[u] = Math.min(low[u], disc[v]);
        steps.push({
          msg: `Cạnh ngược (${labelOf(u)}→${labelOf(v)}): ${labelOf(v)} đang trên Stack → cập nhật low[${labelOf(u)}] = min(low, disc[${labelOf(v)}]) = ${low[u]}.`,
          activeNode: u,
          activeEdge: { u, v, status: 'check' },
          visited: [...visitedOrder],
          frontierLabel: 'Tarjan Stack',
          frontierItems: st.map(labelOf),
          dist: { ...disc },
          aux: { ...low },
          parent: {},
          sccMap: { ...sccMap },
          sccCount,
        });
      }
    }

    if (low[u] === disc[u]) {
      const comp: number[] = [];
      while (st.length > 0) {
        const w = st.pop()!;
        onStack.delete(w);
        sccMap[w] = sccCount;
        comp.push(w);
        if (w === u) break;
      }
      sccCount++;
      steps.push({
        msg: `Chốt SCC #${sccCount} tại gốc ${labelOf(u)} (low = disc = ${disc[u]}): { ${comp.map(labelOf).join(', ')} }!`,
        activeNode: u,
        activeEdge: null,
        visited: [...visitedOrder],
        frontierLabel: 'Tarjan Stack',
        frontierItems: st.map(labelOf),
        dist: { ...disc },
        aux: { ...low },
        parent: {},
        sccMap: { ...sccMap },
        sccCount,
      });
    }
  };

  for (const id of nodeIds) {
    if (disc[id] === undefined) dfsTarjan(id);
  }

  steps.push({
    msg: `Hoàn tất Tarjan! Tìm thấy tổng cộng ${sccCount} Thành phần liên thông mạnh (tô màu riêng từng cụm).`,
    activeNode: null,
    activeEdge: null,
    visited: [...visitedOrder],
    frontierLabel: 'Kết quả SCC',
    frontierItems: [`${sccCount} thành phần`],
    dist: { ...disc },
    aux: { ...low },
    parent: {},
    sccMap: { ...sccMap },
    sccCount,
  });

  return steps;
}

const ALGO_GROUPS: { label: string; items: [GraphAlgo, string][] }[] = [
  {
    label: 'Tìm kiếm mù',
    items: [
      ['bfs', 'BFS'],
      ['dfs', 'DFS'],
      ['ucs', 'UCS'],
      ['ids', 'IDS (Sâu dần)'],
      ['bi-bfs', '2 chiều (Bi-BFS)'],
    ],
  },
  {
    label: 'Heuristic (AI)',
    items: [
      ['greedy', 'Greedy Best-First'],
      ['astar', 'A* (g + h)'],
      ['beam', 'Beam Search'],
    ],
  },
  {
    label: 'Đường ngắn nhất',
    items: [
      ['dijkstra', 'Dijkstra'],
      ['bellman-ford', 'Bellman–Ford'],
      ['floyd-warshall', 'Floyd–Warshall'],
    ],
  },
  {
    label: 'Cấu trúc đồ thị',
    items: [
      ['topo', 'Topo Sort (Kahn)'],
      ['tarjan-scc', 'Tarjan SCC'],
    ],
  },
];

export function GraphAlgorithmsLab() {
  const [nodes, setNodes] = useState<GNode[]>(PRESETS[0].nodes);
  const [edges, setEdges] = useState<GEdge[]>(PRESETS[0].edges);
  const [directed, setDirected] = useState<boolean>(PRESETS[0].directed);
  const [source, setSource] = useState<number>(PRESETS[0].source);
  const [target, setTarget] = useState<number>(PRESETS[0].target);

  const [algo, setAlgo] = useState<GraphAlgo>('astar');
  const [beamWidth, setBeamWidth] = useState<number>(2);
  const [tool, setTool] = useState<EditTool>('move');
  const [edgeWeight, setEdgeWeight] = useState<number>(4);
  const [pendingFrom, setPendingFrom] = useState<number | null>(null);
  const [pickRole, setPickRole] = useState<'none' | 'source' | 'target'>('none');

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(55);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragIdRef = useRef<number | null>(null);

  const forceDirected = algo === 'topo' || algo === 'tarjan-scc';
  const effectiveDirected = forceDirected ? true : directed;
  const usesHeuristic = algo === 'greedy' || algo === 'astar' || algo === 'beam';
  const usesST = algo !== 'topo' && algo !== 'tarjan-scc';
  const hasNegativeEdge = useMemo(() => edges.some((e) => e.w < 0), [edges]);

  const steps = useMemo(
    () => buildSteps(nodes, edges, effectiveDirected, algo, source, target, beamWidth),
    [nodes, edges, effectiveDirected, algo, source, target, beamWidth]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const cur = steps[safeStepIdx];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, nodes, edges, effectiveDirected, source, target, beamWidth]);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const delay = Math.max(110, 1020 - speed * 9);
    const id = window.setInterval(() => {
      setStepIdx((s) => {
        if (s >= steps.length - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, speed, steps.length]);

  const loadPreset = (p: PresetDef) => {
    setNodes(p.nodes.map((n) => ({ ...n })));
    setEdges(p.edges.map((e) => ({ ...e })));
    setDirected(p.directed);
    setSource(p.source);
    setTarget(p.target);
    setPendingFrom(null);
    setPickRole('none');
    if (p.id === 'dag') setAlgo('topo');
    else if (p.id === 'scc-demo') setAlgo('tarjan-scc');
    else if (p.id === 'neg-edge' || p.id === 'neg-cycle') setAlgo('bellman-ford');
    else setAlgo('astar');
  };

  const toSvgCoords = (e: React.PointerEvent | React.MouseEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: Math.max(28, Math.min(692, ((e.clientX - rect.left) / rect.width) * 720)),
      y: Math.max(28, Math.min(372, ((e.clientY - rect.top) / rect.height) * 400)),
    };
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (tool !== 'add-node') return;
    if ((e.target as Element).closest('[data-node]') || (e.target as Element).closest('[data-edge]')) return;
    if (nodes.length >= 12) return;
    const { x, y } = toSvgCoords(e);
    const nextId = nodes.length === 0 ? 0 : Math.max(...nodes.map((n) => n.id)) + 1;
    const usedLabels = new Set(nodes.map((n) => n.label));
    const alphabet = 'ABCDEFGHIJKL';
    const label = alphabet.split('').find((ch) => !usedLabels.has(ch)) ?? `V${nextId}`;
    setNodes((prev) => [...prev, { id: nextId, label, x, y }]);
  };

  const handleNodeClick = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (pickRole === 'source') {
      setSource(id);
      setPickRole('none');
      return;
    }
    if (pickRole === 'target') {
      setTarget(id);
      setPickRole('none');
      return;
    }
    if (tool === 'delete') {
      if (nodes.length <= 2) return;
      const remaining = nodes.filter((n) => n.id !== id);
      setNodes(remaining);
      setEdges((prev) => prev.filter((ed) => ed.u !== id && ed.v !== id));
      if (source === id) setSource(remaining[0].id);
      if (target === id) setTarget(remaining[remaining.length - 1].id);
      return;
    }
    if (tool === 'add-edge') {
      if (pendingFrom === null) {
        setPendingFrom(id);
      } else if (pendingFrom === id) {
        setPendingFrom(null);
      } else {
        const u = pendingFrom;
        const v = id;
        setEdges((prev) => {
          const exists = prev.find(
            (ed) => (ed.u === u && ed.v === v) || (!effectiveDirected && ed.u === v && ed.v === u)
          );
          if (exists) {
            return prev.map((ed) => (ed.id === exists.id ? { ...ed, w: edgeWeight } : ed));
          }
          return [...prev, { id: `${u}-${v}-${Date.now()}`, u, v, w: edgeWeight }];
        });
        setPendingFrom(null);
      }
    }
  };

  const handleEdgeClick = (edge: GEdge, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tool === 'delete') {
      setEdges((prev) => prev.filter((ed) => ed.id !== edge.id));
      return;
    }
    const nextW = edge.w >= 12 ? -3 : edge.w + 1;
    setEdges((prev) => prev.map((ed) => (ed.id === edge.id ? { ...ed, w: nextW } : ed)));
  };

  const nodeMap = useMemo(() => {
    const m = new Map<number, GNode>();
    nodes.forEach((n) => m.set(n.id, n));
    return m;
  }, [nodes]);

  const isEdgeInPath = (u: number, v: number) => {
    if (!cur?.pathEdges) return false;
    return cur.pathEdges.some(
      ([a, b]) => (a === u && b === v) || (!effectiveDirected && a === v && b === u)
    );
  };

  const isEdgeActive = (u: number, v: number) => {
    if (!cur?.activeEdge) return null;
    const ae = cur.activeEdge;
    if ((ae.u === u && ae.v === v) || (!effectiveDirected && ae.u === v && ae.v === u)) {
      return ae.status;
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Grouped Algorithm Selector (13 algorithms covering AI + DSA + Discrete Math) */}
      <div className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
        {ALGO_GROUPS.map((grp) => (
          <div key={grp.label} className="flex flex-wrap items-center gap-1.5">
            <span className="w-28 shrink-0 text-[11px] font-mono text-[var(--text-muted)] font-semibold">
              {grp.label}:
            </span>
            {grp.items.map(([a, lbl]) => (
              <button
                key={a}
                onClick={() => setAlgo(a)}
                className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                  algo === a
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Presets & Graph mode */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="text-[var(--text-muted)]">Mẫu đồ thị:</span>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            onClick={() => loadPreset(p)}
            className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {p.name}
          </button>
        ))}
        <button
          onClick={() => setDirected((d) => !d)}
          disabled={forceDirected}
          className={`ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded border cursor-pointer disabled:opacity-60 ${
            effectiveDirected
              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
              : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)]'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" />
          {effectiveDirected ? 'Đồ thị Có hướng' : 'Đồ thị Vô hướng'}
        </button>
      </div>

      {(algo === 'dijkstra' || algo === 'ucs' || algo === 'astar') && hasNegativeEdge && (
        <div className="px-3 py-2 rounded-md border border-[var(--amber)] bg-[rgba(210,153,34,0.12)] text-xs font-mono text-[var(--amber)]">
          Lưu ý: Đồ thị đang có cạnh âm — Dijkstra / UCS / A* có thể sai; hãy chuyển sang <strong>Bellman–Ford</strong> hoặc <strong>Floyd–Warshall</strong>!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
          {/* Edit toolbar */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-[var(--text-muted)] font-semibold">Chỉnh sửa đồ thị trực tiếp</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['move', 'Kéo đỉnh', Move],
                  ['add-node', '+ Đỉnh', PlusCircle],
                  ['add-edge', '+ Nối cạnh', ArrowRight],
                  ['delete', 'Xóa', Trash2],
                ] as [EditTool, string, typeof Move][]
              ).map(([t, lbl, Icon]) => (
                <button
                  key={t}
                  onClick={() => {
                    setTool(t);
                    setPendingFrom(null);
                    setPickRole('none');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                    tool === t && pickRole === 'none'
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {lbl}
                </button>
              ))}
            </div>
            {tool === 'add-edge' && (
              <div className="flex items-center gap-2 pt-1 font-mono text-xs">
                <span className="text-[var(--text-secondary)]">Trọng số cạnh mới:</span>
                <input
                  type="number"
                  min={-15}
                  max={30}
                  value={edgeWeight}
                  onChange={(e) => setEdgeWeight(parseInt(e.target.value, 10) || 0)}
                  className="w-16 px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-center"
                />
              </div>
            )}
          </div>

          {/* Beam width slider when Beam Search selected */}
          {algo === 'beam' && (
            <div className="pt-1 border-t border-[var(--border-subtle)]">
              <SliderControl label="Bề rộng chùm k (Beam Width)" value={beamWidth} min={1} max={4} step={1} onChange={setBeamWidth} />
            </div>
          )}

          {/* Source & Target picker */}
          {usesST && (
            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setPickRole((r) => (r === 'source' ? 'none' : 'source'))}
                className={`py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  pickRole === 'source'
                    ? 'border-[var(--green)] bg-[rgba(63,185,80,0.18)] text-[var(--green)] font-bold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)]'
                }`}
              >
                Nguồn S: <strong className="text-[var(--green)]">{nodeMap.get(source)?.label}</strong>
              </button>
              <button
                onClick={() => setPickRole((r) => (r === 'target' ? 'none' : 'target'))}
                className={`py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  pickRole === 'target'
                    ? 'border-[var(--amber)] bg-[rgba(210,153,34,0.18)] text-[var(--amber)] font-bold'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)]'
                }`}
              >
                Đích T: <strong className="text-[var(--amber)]">{nodeMap.get(target)?.label}</strong>
              </button>
            </div>
          )}

          {/* Playback controls */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
            <SliderControl label="Tốc độ chạy" value={speed} min={10} max={100} step={5} onChange={setSpeed} />
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  if (!playing && safeStepIdx >= steps.length - 1) setStepIdx(0);
                  setPlaying((p) => !p);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {playing ? 'Tạm dừng' : 'Chạy'}
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
                className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
                title="Bước trước"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.min(steps.length - 1, s + 1));
                }}
                className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
                title="Bước tiếp"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
                className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Live Frontier */}
          {cur && (
            <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)] font-mono text-xs">
              <div className="text-[11px] text-[var(--cyan)] font-semibold">{cur.frontierLabel}:</div>
              <div className="flex flex-wrap gap-1 min-h-[26px]">
                {cur.frontierItems.length === 0 ? (
                  <span className="text-[var(--text-muted)] text-[11px]">(rỗng)</span>
                ) : (
                  cur.frontierItems.map((item, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Live dist[] / h[] / in-degree[] / disc-low */}
          {cur && (
            <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)] font-mono text-[11px]">
              <div className="text-[var(--text-muted)] font-semibold">
                {algo === 'topo'
                  ? 'Bậc vào in-degree[]:'
                  : algo === 'tarjan-scc'
                    ? 'disc / low:'
                    : usesHeuristic
                      ? 'g (và heuristic h):'
                      : algo === 'dfs'
                        ? 'Thứ tự thăm:'
                        : 'Khoảng cách dist[]:'}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1">
                {nodes.map((n) => {
                  const val = cur.dist[n.id];
                  const valStr = val === undefined || val === Infinity ? '∞' : String(val);
                  const extra =
                    algo === 'tarjan-scc'
                      ? cur.aux?.[n.id] !== undefined
                        ? `/${cur.aux[n.id]}`
                        : ''
                      : usesHeuristic && cur.aux?.[n.id] !== undefined
                        ? ` h${cur.aux[n.id]}`
                        : '';
                  return (
                    <div
                      key={n.id}
                      className={`px-1 py-1 rounded border text-center truncate ${
                        cur.activeNode === n.id
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)]'
                      }`}
                    >
                      {n.label}:{valStr}
                      {extra}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Interactive SVG Canvas */}
        <div className="lg:col-span-8 space-y-3">
          <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--cyan)] flex items-center justify-between gap-2">
            <span>{cur?.msg ?? 'Sẵn sàng mô phỏng.'}</span>
            <span className="shrink-0 text-[var(--text-muted)]">
              Bước {safeStepIdx}/{Math.max(0, steps.length - 1)}
            </span>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] overflow-hidden select-none">
            <svg
              ref={svgRef}
              viewBox="0 0 720 400"
              className={`w-full h-[380px] ${
                tool === 'add-node' ? 'cursor-crosshair' : tool === 'delete' ? 'cursor-not-allowed' : 'cursor-default'
              }`}
              onClick={handleSvgClick}
              onPointerMove={(e) => {
                if (dragIdRef.current === null || tool !== 'move') return;
                const { x, y } = toSvgCoords(e);
                const id = dragIdRef.current;
                setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x, y } : n)));
              }}
              onPointerUp={() => {
                dragIdRef.current = null;
              }}
              onPointerLeave={() => {
                dragIdRef.current = null;
              }}
            >
              <defs>
                <marker id="arr-default" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                </marker>
                <marker id="arr-relax" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#3fb950" />
                </marker>
                <marker id="arr-check" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d29922" />
                </marker>
                <marker id="arr-back" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
                </marker>
                <marker id="arr-neg" viewBox="0 0 10 10" refX="26" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f85149" />
                </marker>
              </defs>

              {/* Edges */}
              {edges.map((edge) => {
                const a = nodeMap.get(edge.u);
                const b = nodeMap.get(edge.v);
                if (!a || !b) return null;
                const activeStatus = isEdgeActive(edge.u, edge.v);
                const onPath = isEdgeInPath(edge.u, edge.v);
                const hasReverse =
                  effectiveDirected && edges.some((other) => other.u === edge.v && other.v === edge.u);

                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const curve = hasReverse ? 22 : 0;
                const mx = (a.x + b.x) / 2 + nx * curve;
                const my = (a.y + b.y) / 2 + ny * curve;

                let stroke = 'var(--border-strong)';
                let strokeWidth = 2;
                let markerEnd = effectiveDirected ? 'url(#arr-default)' : undefined;

                if (onPath) {
                  stroke = '#3fb950';
                  strokeWidth = 3.8;
                  markerEnd = effectiveDirected ? 'url(#arr-relax)' : undefined;
                } else if (activeStatus === 'relax' || activeStatus === 'tree') {
                  stroke = '#3fb950';
                  strokeWidth = 3.4;
                  markerEnd = effectiveDirected ? 'url(#arr-relax)' : undefined;
                } else if (activeStatus === 'back') {
                  stroke = '#a78bfa';
                  strokeWidth = 3.4;
                  markerEnd = effectiveDirected ? 'url(#arr-back)' : undefined;
                } else if (activeStatus === 'check') {
                  stroke = '#d29922';
                  strokeWidth = 3;
                  markerEnd = effectiveDirected ? 'url(#arr-check)' : undefined;
                } else if (activeStatus === 'neg-cycle') {
                  stroke = '#f85149';
                  strokeWidth = 3.8;
                  markerEnd = effectiveDirected ? 'url(#arr-neg)' : undefined;
                }

                const dPath = curve
                  ? `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
                  : `M ${a.x} ${a.y} L ${b.x} ${b.y}`;

                return (
                  <g
                    key={edge.id}
                    data-edge="1"
                    onClick={(ev) => handleEdgeClick(edge, ev)}
                    className="cursor-pointer"
                  >
                    <path d={dPath} fill="none" stroke="transparent" strokeWidth={14} />
                    <path
                      d={dPath}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      markerEnd={markerEnd}
                    />
                    <g transform={`translate(${mx}, ${my})`}>
                      <rect
                        x={-13}
                        y={-10}
                        width={26}
                        height={20}
                        rx={5}
                        fill="var(--bg-elevated)"
                        stroke={edge.w < 0 ? '#f85149' : onPath ? '#3fb950' : 'var(--border-subtle)'}
                        strokeWidth={1.2}
                      />
                      <text
                        x={0}
                        y={4}
                        textAnchor="middle"
                        fontSize={11}
                        fontWeight={700}
                        fontFamily="ui-monospace, monospace"
                        fill={edge.w < 0 ? '#f85149' : onPath ? '#3fb950' : 'var(--text-primary)'}
                      >
                        {edge.w}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isSource = usesST && node.id === source;
                const isTarget = usesST && node.id === target;
                const isActive = cur?.activeNode === node.id;
                const isVisited = cur?.visited.includes(node.id);
                const isVisitedBack = cur?.visitedBack?.includes(node.id);
                const onPath = cur?.pathNodes?.includes(node.id);
                const isPending = pendingFrom === node.id;
                const sccId = cur?.sccMap?.[node.id];

                let fill = 'var(--bg-elevated)';
                let stroke = 'var(--border-strong)';
                if (sccId !== undefined) {
                  const col = SCC_COLORS[sccId % SCC_COLORS.length];
                  fill = `${col}33`;
                  stroke = col;
                } else if (isPending) {
                  fill = 'rgba(210,153,34,0.22)';
                  stroke = '#d29922';
                } else if (isActive) {
                  fill = 'var(--accent-soft)';
                  stroke = 'var(--accent)';
                } else if (onPath) {
                  fill = 'rgba(63,185,80,0.22)';
                  stroke = '#3fb950';
                } else if (isVisited && isVisitedBack) {
                  fill = 'rgba(63,185,80,0.25)';
                  stroke = '#3fb950';
                } else if (isVisitedBack) {
                  fill = 'rgba(167,139,250,0.22)';
                  stroke = '#a78bfa';
                } else if (isVisited) {
                  fill = 'rgba(56,189,248,0.16)';
                  stroke = 'var(--cyan)';
                }

                const badgeVal = cur?.dist[node.id];
                let badgeStr = '';
                if (algo === 'topo') {
                  badgeStr = `in:${badgeVal ?? 0}`;
                } else if (algo === 'tarjan-scc') {
                  badgeStr = badgeVal !== undefined ? `${badgeVal}/${cur?.aux?.[node.id] ?? '?'}` : '—';
                } else if (usesHeuristic) {
                  const h = cur?.aux?.[node.id] ?? 0;
                  const gStr = badgeVal === undefined || badgeVal === Infinity ? '∞' : String(badgeVal);
                  badgeStr = `g=${gStr},h=${h}`;
                } else if (algo === 'dfs') {
                  badgeStr = badgeVal === undefined || badgeVal === Infinity ? '—' : `#${badgeVal}`;
                } else {
                  badgeStr = badgeVal === undefined || badgeVal === Infinity ? '∞' : `d=${badgeVal}`;
                }

                return (
                  <g
                    key={node.id}
                    data-node="1"
                    transform={`translate(${node.x}, ${node.y})`}
                    className={tool === 'move' ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}
                    onPointerDown={(ev) => {
                      if (tool === 'move' && pickRole === 'none') {
                        ev.stopPropagation();
                        dragIdRef.current = node.id;
                      }
                    }}
                    onClick={(ev) => handleNodeClick(node.id, ev)}
                  >
                    <circle r={20} fill={fill} stroke={stroke} strokeWidth={isActive || onPath ? 3 : 2} />
                    {(isSource || isTarget) && (
                      <circle
                        r={24}
                        fill="none"
                        stroke={isSource ? '#3fb950' : '#d29922'}
                        strokeWidth={1.6}
                        strokeDasharray="4 3"
                      />
                    )}
                    <text
                      y={4}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={700}
                      fontFamily="ui-monospace, monospace"
                      fill="var(--text-primary)"
                    >
                      {node.label}
                    </text>
                    <text
                      y={-26}
                      textAnchor="middle"
                      fontSize={10}
                      fontWeight={600}
                      fontFamily="ui-monospace, monospace"
                      fill={isSource ? '#3fb950' : isTarget ? '#d29922' : 'var(--cyan)'}
                    >
                      {isSource ? `S · ${badgeStr}` : isTarget ? `T · ${badgeStr}` : badgeStr}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Floyd-Warshall Live V x V Matrix */}
          {algo === 'floyd-warshall' && cur?.fwMatrix && (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3 overflow-x-auto">
              <div className="text-[11px] font-mono text-[var(--cyan)] mb-2">
                Ma trận khoảng cách ngắn nhất D[i][j] (Hàng/cột tím = đỉnh trung gian k · Ô xanh = vừa cải thiện)
              </div>
              <table className="w-full border-collapse font-mono text-xs text-center">
                <thead>
                  <tr>
                    <th className="p-1.5 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">i \ j</th>
                    {nodes.map((n, j) => (
                      <th
                        key={n.id}
                        className={`p-1.5 border border-[var(--border-subtle)] ${
                          cur.fwPivot === j ? 'bg-[rgba(167,139,250,0.22)] text-[#a78bfa]' : 'bg-[var(--bg-elevated)] text-[var(--cyan)]'
                        }`}
                      >
                        {n.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cur.fwMatrix.map((row, i) => (
                    <tr key={nodes[i]?.id ?? i}>
                      <td
                        className={`p-1.5 border border-[var(--border-subtle)] font-bold ${
                          cur.fwPivot === i ? 'bg-[rgba(167,139,250,0.22)] text-[#a78bfa]' : 'bg-[var(--bg-elevated)] text-[var(--cyan)]'
                        }`}
                      >
                        {nodes[i]?.label}
                      </td>
                      {row.map((val, j) => {
                        const isUpd = cur.fwUpdated?.[0] === i && cur.fwUpdated?.[1] === j;
                        const isDiagNeg = i === j && val < 0;
                        return (
                          <td
                            key={j}
                            className={`p-1.5 border border-[var(--border-subtle)] ${
                              isDiagNeg
                                ? 'bg-[rgba(248,81,73,0.25)] text-[#f85149] font-bold'
                                : isUpd
                                  ? 'bg-[rgba(63,185,80,0.28)] text-[var(--green)] font-bold'
                                  : cur.fwPivot === i || cur.fwPivot === j
                                    ? 'bg-[rgba(167,139,250,0.08)]'
                                    : ''
                            }`}
                          >
                            {val === Infinity ? '∞' : val}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="text-[11px] font-mono text-[var(--text-muted)]">
            Mẹo: Kéo đỉnh để đổi bố cục (và đổi heuristic h(n) trực tiếp với A* / Greedy / Beam) · Click nhãn trọng số trên cạnh để đổi nhanh.
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <MetricTile label="Đồ thị hiện tại" value={`${nodes.length} đỉnh · ${edges.length} cạnh`} />
        <MetricTile
          label={algo === 'topo' ? 'Thứ tự Topo' : algo === 'tarjan-scc' ? 'Số cụm SCC' : 'Đỉnh đã mở rộng'}
          value={
            algo === 'topo'
              ? cur?.hasTopoCycle
                ? 'Có chu trình!'
                : (cur?.topoOrder ?? []).map((id) => nodeMap.get(id)?.label).join(' → ') || '—'
              : algo === 'tarjan-scc'
                ? `${cur?.sccCount ?? 0} thành phần`
                : `${cur?.visited.length ?? 0} / ${nodes.length}`
          }
          tone={cur?.hasTopoCycle ? 'amber' : 'cyan'}
        />
        <MetricTile
          label={
            algo === 'topo' || algo === 'tarjan-scc'
              ? 'Độ phức tạp'
              : `Kết quả ${nodeMap.get(source)?.label ?? 'S'} → ${nodeMap.get(target)?.label ?? 'T'}`
          }
          value={
            algo === 'topo' || algo === 'tarjan-scc'
              ? 'O(V + E)'
              : cur?.hasNegCycle
                ? 'Chu trình âm!'
                : cur?.dist[target] !== undefined && cur.dist[target] !== Infinity
                  ? algo === 'dfs'
                    ? `Đã thăm (#${cur.dist[target]})`
                    : `cost = ${cur.dist[target]}`
                  : 'Chưa tới đích'
          }
          tone={cur?.hasNegCycle ? 'amber' : 'green'}
        />
      </div>
    </div>
  );
}
