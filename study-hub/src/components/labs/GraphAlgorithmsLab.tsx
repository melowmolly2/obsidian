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

type GraphAlgo = 'bfs' | 'dfs' | 'dijkstra' | 'bellman-ford' | 'topo';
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
  activeEdge: { u: number; v: number; status: 'check' | 'relax' | 'tree' | 'neg-cycle' } | null;
  visited: number[];
  frontierLabel: string;
  frontierItems: string[];
  dist: Record<number, number>; // or in-degree for topo
  parent: Record<number, number | null>;
  topoOrder?: number[];
  pathNodes?: number[];
  pathEdges?: [number, number][];
  hasNegCycle?: boolean;
  hasTopoCycle?: boolean;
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

function buildSteps(
  nodes: GNode[],
  edges: GEdge[],
  directed: boolean,
  algo: GraphAlgo,
  source: number,
  target: number
): GraphStep[] {
  const labelOf = (id: number) => nodes.find((n) => n.id === id)?.label ?? String(id);
  const adj = new Map<number, { to: number; w: number }[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  for (const e of edges) {
    adj.get(e.u)?.push({ to: e.v, w: e.w });
    if (!directed) adj.get(e.v)?.push({ to: e.u, w: e.w });
  }
  adj.forEach((list) => list.sort((a, b) => a.to - b.to));

  const steps: GraphStep[] = [];
  const nodeIds = nodes.map((n) => n.id);
  if (!nodeIds.includes(source)) return [];

  const initDist = () => {
    const d: Record<number, number> = {};
    nodeIds.forEach((id) => (d[id] = Infinity));
    return d;
  };

  if (algo === 'bfs') {
    const dist = initDist();
    const parent: Record<number, number | null> = {};
    const visited = new Set<number>([source]);
    const queue: number[] = [source];
    dist[source] = 0;
    parent[source] = null;

    steps.push({
      msg: `Khởi tạo BFS từ đỉnh nguồn ${labelOf(source)}: đưa ${labelOf(source)} vào Queue, dist[${labelOf(source)}] = 0.`,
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
        msg: `Lấy ${labelOf(u)} ra khỏi đầu Queue (khoảng cách ${dist[u]} cạnh) để duyệt các đỉnh kề.`,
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
            msg: `Thăm cạnh (${labelOf(u)}, ${labelOf(v)}): ${labelOf(v)} chưa thăm → dist[${labelOf(v)}] = ${dist[v]}, đẩy ${labelOf(v)} vào cuối Queue.`,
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
            msg: `Xét cạnh (${labelOf(u)}, ${labelOf(v)}): ${labelOf(v)} đã thăm trước đó → bỏ qua.`,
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
          ? `Hoàn tất BFS! Đường đi ít cạnh nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (${dist[target]} cạnh).`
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
        msg: `Pop ${labelOf(u)} từ đỉnh Stack → đánh dấu đã thăm (thứ tự #${order.length}).`,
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
          ? `Hoàn tất DFS! Thứ tự thăm: ${order.map(labelOf).join(' → ')}. Đường đi DFS tới ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')}.`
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
      msg: `Khởi tạo Dijkstra từ ${labelOf(source)}: dist[${labelOf(source)}] = 0, các đỉnh khác = ∞.`,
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
        msg: `Chọn đỉnh ${labelOf(cur.u)} có dist nhỏ nhất (${cur.d}) từ PQ → chốt khoảng cách tối ưu.`,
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
            msg: `Relax cạnh (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): ${dist[cur.u]} + ${w} = ${cand} < ${oldStr} → cập nhật dist[${labelOf(v)}] = ${cand}!`,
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
            msg: `Kiểm tra cạnh (${labelOf(cur.u)}→${labelOf(v)}, w=${w}): ${dist[cur.u]} + ${w} = ${cand} ≥ ${dist[v]} → không cải thiện.`,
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
          ? `Hoàn tất Dijkstra! Đường ngắn nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (tổng trọng số = ${dist[target]}).`
          : `Hoàn tất Dijkstra! Không có đường đi từ ${labelOf(source)} tới ${labelOf(target)}.`,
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
      msg: `Khởi tạo Bellman–Ford từ ${labelOf(source)}: chạy tối đa V−1 = ${Math.max(1, nodes.length - 1)} vòng duyệt toàn bộ ${dirEdges.length} cạnh.`,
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
            msg: `[Vòng ${pass}/${nodes.length - 1}] Relax (${labelOf(e.u)}→${labelOf(e.v)}, w=${e.w}): ${cand} < ${oldStr} → cập nhật dist[${labelOf(e.v)}] = ${cand}.`,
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
          msg: `[Vòng ${pass}/${nodes.length - 1}] Không còn cạnh nào cải thiện được → hội tụ sớm!`,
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

    // Negative cycle check (pass V)
    let negEdge: { u: number; v: number; w: number } | null = null;
    for (const e of dirEdges) {
      if (dist[e.u] !== Infinity && dist[e.u] + e.w < dist[e.v]) {
        negEdge = e;
        break;
      }
    }

    if (negEdge) {
      steps.push({
        msg: `PHÁT HIỆN CHU TRÌNH ÂM ở vòng kiểm tra thứ V: cạnh (${labelOf(negEdge.u)}→${labelOf(negEdge.v)}, w=${negEdge.w}) vẫn giảm được dist!`,
        activeNode: negEdge.v,
        activeEdge: { u: negEdge.u, v: negEdge.v, status: 'neg-cycle' },
        visited: Array.from(reachable),
        frontierLabel: 'Kết luận',
        frontierItems: ['Có chu trình âm (không tồn tại đường ngắn nhất)'],
        dist: { ...dist },
        parent: { ...parent },
        hasNegCycle: true,
      });
    } else {
      const { pathNodes, pathEdges } = reconstructPath(source, target, parent);
      steps.push({
        msg:
          pathNodes.length > 0
            ? `Hoàn tất Bellman–Ford (không có chu trình âm)! Đường ngắn nhất ${labelOf(source)} → ${labelOf(target)}: ${pathNodes.map(labelOf).join(' → ')} (tổng = ${dist[target]}).`
            : `Hoàn tất Bellman–Ford! Không có đường đi từ ${labelOf(source)} tới ${labelOf(target)}.`,
        activeNode: target,
        activeEdge: null,
        visited: Array.from(reachable),
        frontierLabel: 'Kết luận',
        frontierItems: ['An toàn — không chu trình âm'],
        dist: { ...dist },
        parent: { ...parent },
        pathNodes,
        pathEdges,
      });
    }
    return steps;
  }

  // Topological Sort (Kahn's Algorithm — directed)
  const indeg: Record<number, number> = {};
  nodeIds.forEach((id) => (indeg[id] = 0));
  for (const e of edges) {
    if (indeg[e.v] !== undefined) indeg[e.v]++;
  }
  const queue = nodeIds.filter((id) => indeg[id] === 0);
  const topoOrder: number[] = [];

  steps.push({
    msg: `Khởi tạo Kahn's Topo Sort: tính bậc vào in-degree cho mọi đỉnh. Các đỉnh có in-degree = 0: [${queue.map(labelOf).join(', ') || 'rỗng'}].`,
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
      msg: `Lấy ${labelOf(u)} (in-degree = 0) đưa vào thứ tự Topo: [${topoOrder.map(labelOf).join(' → ')}].`,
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
          msg: `Xóa cạnh (${labelOf(u)}→${labelOf(e.v)}): in-degree[${labelOf(e.v)}] giảm còn 0 → đẩy ${labelOf(e.v)} vào Queue!`,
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
          msg: `Xóa cạnh (${labelOf(u)}→${labelOf(e.v)}): in-degree[${labelOf(e.v)}] giảm còn ${indeg[e.v]}.`,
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
      ? `Đồ thị CÓ CHU TRÌNH! Chỉ sắp xếp được ${topoOrder.length}/${nodes.length} đỉnh → không tồn tại thứ tự Topo.`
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

export function GraphAlgorithmsLab() {
  const [nodes, setNodes] = useState<GNode[]>(PRESETS[0].nodes);
  const [edges, setEdges] = useState<GEdge[]>(PRESETS[0].edges);
  const [directed, setDirected] = useState<boolean>(PRESETS[0].directed);
  const [source, setSource] = useState<number>(PRESETS[0].source);
  const [target, setTarget] = useState<number>(PRESETS[0].target);

  const [algo, setAlgo] = useState<GraphAlgo>('dijkstra');
  const [tool, setTool] = useState<EditTool>('move');
  const [edgeWeight, setEdgeWeight] = useState<number>(4);
  const [pendingFrom, setPendingFrom] = useState<number | null>(null);
  const [pickRole, setPickRole] = useState<'none' | 'source' | 'target'>('none');

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(55);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragIdRef = useRef<number | null>(null);

  const effectiveDirected = algo === 'topo' ? true : directed;
  const hasNegativeEdge = useMemo(() => edges.some((e) => e.w < 0), [edges]);

  const steps = useMemo(
    () => buildSteps(nodes, edges, effectiveDirected, algo, source, target),
    [nodes, edges, effectiveDirected, algo, source, target]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const cur = steps[safeStepIdx];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, nodes, edges, effectiveDirected, source, target]);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const delay = Math.max(120, 1050 - speed * 9);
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
    else if (p.id === 'neg-edge' || p.id === 'neg-cycle') setAlgo('bellman-ford');
    else setAlgo('dijkstra');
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
    // Quick edit weight on click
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
      {/* Algorithm selector */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['bfs', 'BFS (Theo lớp)'],
            ['dfs', 'DFS (Theo chiều sâu)'],
            ['dijkstra', 'Dijkstra (Trọng số ≥ 0)'],
            ['bellman-ford', 'Bellman–Ford (Cạnh âm)'],
            ['topo', 'Topological Sort (Kahn)'],
          ] as [GraphAlgo, string][]
        ).map(([a, lbl]) => (
          <button
            key={a}
            onClick={() => setAlgo(a)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
              algo === a
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {lbl}
          </button>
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
          disabled={algo === 'topo'}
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

      {algo === 'dijkstra' && hasNegativeEdge && (
        <div className="px-3 py-2 rounded-md border border-[var(--amber)] bg-[rgba(210,153,34,0.12)] text-xs font-mono text-[var(--amber)]">
          Lưu ý: Đồ thị hiện có cạnh trọng số âm — Dijkstra có thể cho kết quả sai; hãy chuyển sang <strong>Bellman–Ford</strong> để so sánh!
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

          {/* Source & Target picker */}
          {algo !== 'topo' && (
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

          {/* Live Frontier (Queue / Stack / PQ) */}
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

          {/* Live dist[] / in-degree[] */}
          {cur && (
            <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)] font-mono text-[11px]">
              <div className="text-[var(--text-muted)] font-semibold">
                {algo === 'topo' ? 'Bậc vào in-degree[]:' : algo === 'dfs' ? 'Thứ tự thăm:' : 'Khoảng cách dist[]:'}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {nodes.map((n) => {
                  const val = cur.dist[n.id];
                  const str = val === undefined || val === Infinity ? '∞' : String(val);
                  return (
                    <div
                      key={n.id}
                      className={`px-1.5 py-1 rounded border text-center ${
                        cur.activeNode === n.id
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)]'
                      }`}
                    >
                      {n.label}:{str}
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

                // Curve slightly if bidirectional edge exists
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
                    {(algo === 'dijkstra' || algo === 'bellman-ford' || edge.w !== 1) && (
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
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isSource = algo !== 'topo' && node.id === source;
                const isTarget = algo !== 'topo' && node.id === target;
                const isActive = cur?.activeNode === node.id;
                const isVisited = cur?.visited.includes(node.id);
                const onPath = cur?.pathNodes?.includes(node.id);
                const isPending = pendingFrom === node.id;

                let fill = 'var(--bg-elevated)';
                let stroke = 'var(--border-strong)';
                if (isPending) {
                  fill = 'rgba(210,153,34,0.22)';
                  stroke = '#d29922';
                } else if (isActive) {
                  fill = 'var(--accent-soft)';
                  stroke = 'var(--accent)';
                } else if (onPath) {
                  fill = 'rgba(63,185,80,0.22)';
                  stroke = '#3fb950';
                } else if (isVisited) {
                  fill = 'rgba(56,189,248,0.16)';
                  stroke = 'var(--cyan)';
                }

                const badgeVal = cur?.dist[node.id];
                const badgeStr =
                  algo === 'topo'
                    ? `in:${badgeVal ?? 0}`
                    : badgeVal === undefined || badgeVal === Infinity
                      ? '∞'
                      : algo === 'dfs'
                        ? `#${badgeVal}`
                        : `d=${badgeVal}`;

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

          <div className="text-[11px] font-mono text-[var(--text-muted)]">
            Mẹo: Kéo đỉnh để sắp bố cục · Click vào nhãn trọng số trên cạnh để tăng/đổi trọng số nhanh · Dùng <strong>+ Nối cạnh</strong> để thêm cạnh trọng số âm.
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <MetricTile label="Đồ thị hiện tại" value={`${nodes.length} đỉnh · ${edges.length} cạnh`} />
        <MetricTile
          label={algo === 'topo' ? 'Thứ tự Topo' : 'Đỉnh đã duyệt'}
          value={
            algo === 'topo'
              ? cur?.hasTopoCycle
                ? 'Có chu trình!'
                : (cur?.topoOrder ?? []).map((id) => nodeMap.get(id)?.label).join(' → ') || '—'
              : `${cur?.visited.length ?? 0} / ${nodes.length}`
          }
          tone={cur?.hasTopoCycle ? 'amber' : 'cyan'}
        />
        <MetricTile
          label={algo === 'topo' ? 'Độ phức tạp' : `Kết quả ${nodeMap.get(source)?.label ?? 'S'} → ${nodeMap.get(target)?.label ?? 'T'}`}
          value={
            algo === 'topo'
              ? 'O(V + E)'
              : cur?.hasNegCycle
                ? 'Chu trình âm!'
                : cur?.dist[target] !== undefined && cur.dist[target] !== Infinity
                  ? algo === 'dfs'
                    ? `Đã thăm (#${cur.dist[target]})`
                    : `dist = ${cur.dist[target]}`
                  : 'Chưa tới đích'
          }
          tone={cur?.hasNegCycle ? 'amber' : 'green'}
        />
      </div>
    </div>
  );
}
