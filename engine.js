// Card Hunter engine v4: map download, walkable graph, treasure placement, geo maths.
// Works in the browser (window.TH) and in Node (module.exports) for testing.
(function (root) {
  'use strict';

  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;

  function dist(aLat, aLon, bLat, bLon) {
    const dLat = toRad(bLat - aLat), dLon = toRad(bLon - aLon);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  function bearing(aLat, aLon, bLat, bLon) {
    const y = Math.sin(toRad(bLon - aLon)) * Math.cos(toRad(bLat));
    const x = Math.cos(toRad(aLat)) * Math.sin(toRad(bLat)) -
      Math.sin(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.cos(toRad(bLon - aLon));
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
  }

  // ---------- What counts as walkable / where treasure may go ----------
  // Never walk on these at all.
  const BANNED = new Set(['motorway', 'motorway_link', 'trunk', 'trunk_link', 'construction', 'proposed',
    'raceway', 'bus_guideway', 'busway', 'abandoned', 'platform', 'corridor', 'elevator']);
  // Quiet places a treasure can be hidden on.
  const PLACEABLE = new Set(['residential', 'living_street', 'pedestrian', 'footway', 'path', 'cycleway', 'track', 'bridleway']);
  // Footpaths/shared paths: preferred, small find radius.
  const PATHLIKE = new Set(['pedestrian', 'footway', 'path', 'cycleway', 'track', 'bridleway']);
  const PARK_LEISURE = new Set(['park', 'playground', 'recreation_ground', 'common', 'dog_park']);
  const PARK_LANDUSE = new Set(['village_green', 'recreation_ground']);

  function wayKind(tags) {
    const hw = tags.highway;
    if (!hw || BANNED.has(hw)) return 0;
    const access = tags.access, foot = tags.foot;
    const footOk = foot === 'yes' || foot === 'designated' || foot === 'permissive';
    if (foot === 'no' || foot === 'private') return 0;
    if (['private', 'no', 'customers', 'permit', 'military', 'agricultural', 'forestry', 'delivery'].includes(access) && !footOk) return 0;
    if (tags.indoor === 'yes' || tags.level && tags.level !== '0') return 0;   // inside buildings / car parks
    if (hw === 'service' && (tags.service === 'driveway' || tags.service === 'drive-through')) return 0;
    if (tags.area === 'yes' && hw !== 'pedestrian') return 0;
    if (!PLACEABLE.has(hw)) return 1;                       // walk along it, never hide treasure on it
    if (tags.footway === 'crossing' || tags.cycleway === 'crossing' || tags.path === 'crossing') return 1;
    if (tags.tunnel === 'yes' || tags.bridge === 'yes') return 1;
    return PATHLIKE.has(hw) ? 3 : 2;                        // 3 = path, 2 = quiet street
  }

  function isPark(tags) {
    if (!tags) return false;
    if (tags.access === 'private' || tags.access === 'no') return false;
    return PARK_LEISURE.has(tags.leisure) || PARK_LANDUSE.has(tags.landuse);
  }

  function overpassQuery(lat, lon, radius) {
    const a = `(around:${radius},${lat.toFixed(6)},${lon.toFixed(6)})`;
    return `[out:json][timeout:120];
(way${a}["highway"];)->.r;
.r out body;
.r >;
out skel qt;
(way${a}["leisure"~"^(park|playground|recreation_ground|common|dog_park)$"];
 relation${a}["leisure"~"^(park|playground|recreation_ground|common|dog_park)$"];
 way${a}["landuse"~"^(village_green|recreation_ground)$"];)->.p;
.p out geom;`;
  }

  // Turn the raw Overpass JSON into a compact store (small enough for localStorage).
  function buildMap(osm, home, radius) {
    const nodePos = new Map();
    for (const el of osm.elements) if (el.type === 'node') nodePos.set(el.id, [el.lat, el.lon]);
    const idx = new Map();
    const coords = [];
    const edges = [];
    const getIdx = id => {
      let i = idx.get(id);
      if (i === undefined) {
        const p = nodePos.get(id);
        if (!p) return -1;
        i = coords.length / 2;
        idx.set(id, i);
        coords.push(Math.round(p[0] * 1e6), Math.round(p[1] * 1e6));
      }
      return i;
    };
    let wayCount = 0;
    for (const el of osm.elements) {
      if (el.type !== 'way' || !el.tags || !el.tags.highway || !el.nodes) continue;
      const kind = wayKind(el.tags);
      if (!kind) continue;
      wayCount++;
      for (let k = 1; k < el.nodes.length; k++) {
        const a = getIdx(el.nodes[k - 1]), b = getIdx(el.nodes[k]);
        if (a < 0 || b < 0 || a === b) continue;
        edges.push(a, b, kind);
      }
    }
    const parks = [];
    const addRing = (geom, name) => {
      if (!geom || geom.length < 4) return;
      const ring = [];
      for (const g of geom) ring.push(Math.round(g.lat * 1e6), Math.round(g.lon * 1e6));
      parks.push({ n: name || '', r: ring });
    };
    for (const el of osm.elements) {
      if (!isPark(el.tags) || el.tags.highway) continue;
      if (el.type === 'way') addRing(el.geometry, el.tags.name);
      else if (el.type === 'relation' && el.members) {
        // join outer member ways into rings
        const segs = el.members.filter(m => m.type === 'way' && m.role !== 'inner' && m.geometry).map(m => m.geometry.slice());
        for (const ring of joinRings(segs)) addRing(ring, el.tags.name);
      }
    }
    return { v: 1, home, radius, fetchedAt: Date.now(), coords, edges, parks, wayCount };
  }

  function joinRings(segs) {
    const same = (p, q) => Math.abs(p.lat - q.lat) < 1e-7 && Math.abs(p.lon - q.lon) < 1e-7;
    const rings = [];
    while (segs.length) {
      let cur = segs.shift();
      let guard = 0;
      while (!same(cur[0], cur[cur.length - 1]) && guard++ < 500) {
        const end = cur[cur.length - 1];
        const i = segs.findIndex(s => same(s[0], end) || same(s[s.length - 1], end));
        if (i < 0) break;
        let s = segs.splice(i, 1)[0];
        if (!same(s[0], end)) s = s.reverse();
        cur = cur.concat(s.slice(1));
      }
      if (same(cur[0], cur[cur.length - 1])) rings.push(cur);
    }
    return rings;
  }

  // ---------- Graph ----------
  function loadGraph(store) {
    const n = store.coords.length / 2;
    const lat = new Float64Array(n), lon = new Float64Array(n);
    for (let i = 0; i < n; i++) { lat[i] = store.coords[2 * i] / 1e6; lon[i] = store.coords[2 * i + 1] / 1e6; }
    const m = store.edges.length / 3;
    const ea = new Int32Array(m), eb = new Int32Array(m), ek = new Uint8Array(m), el = new Float64Array(m);
    const deg = new Int32Array(n + 1);
    for (let e = 0; e < m; e++) {
      ea[e] = store.edges[3 * e]; eb[e] = store.edges[3 * e + 1]; ek[e] = store.edges[3 * e + 2];
      el[e] = dist(lat[ea[e]], lon[ea[e]], lat[eb[e]], lon[eb[e]]);
      deg[ea[e] + 1]++; deg[eb[e] + 1]++;
    }
    for (let i = 0; i < n; i++) deg[i + 1] += deg[i];
    const adj = new Int32Array(2 * m), fill = deg.slice(0, n);
    for (let e = 0; e < m; e++) { adj[fill[ea[e]]++] = e; adj[fill[eb[e]]++] = e; }
    const parks = store.parks.map(p => {
      const pts = [];
      for (let i = 0; i < p.r.length; i += 2) pts.push([p.r[i] / 1e6, p.r[i + 1] / 1e6]);
      let minLat = 90, maxLat = -90, minLon = 180, maxLon = -180;
      for (const [a, b] of pts) { minLat = Math.min(minLat, a); maxLat = Math.max(maxLat, a); minLon = Math.min(minLon, b); maxLon = Math.max(maxLon, b); }
      return { name: p.n, pts, minLat, maxLat, minLon, maxLon };
    });
    return { n, lat, lon, m, ea, eb, ek, el, off: deg, adj, parks, home: store.home, radius: store.radius };
  }

  function nearestNode(g, la, lo, onlyReached) {
    let best = -1, bd = Infinity;
    const kx = Math.cos(toRad(la));
    for (let i = 0; i < g.n; i++) {
      if (onlyReached && !(onlyReached[i] < Infinity)) continue;
      const dy = g.lat[i] - la, dx = (g.lon[i] - lo) * kx;
      const d = dy * dy + dx * dx;
      if (d < bd) { bd = d; best = i; }
    }
    return best < 0 ? { i: -1, d: Infinity } : { i: best, d: dist(la, lo, g.lat[best], g.lon[best]) };
  }

  function dijkstra(g, src, maxD) {
    const d = new Float64Array(g.n).fill(Infinity);
    d[src] = 0;
    const heap = [[0, src]];
    const push = x => { heap.push(x); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let s = i; if (l < heap.length && heap[l][0] < heap[s][0]) s = l; if (r < heap.length && heap[r][0] < heap[s][0]) s = r; if (s === i) break; [heap[s], heap[i]] = [heap[i], heap[s]]; i = s; } } return top; };
    while (heap.length) {
      const [du, u] = pop();
      if (du > d[u] || du > maxD) continue;
      for (let k = g.off[u]; k < g.off[u + 1]; k++) {
        const e = g.adj[k], v = g.ea[e] === u ? g.eb[e] : g.ea[e];
        const nd = du + g.el[e];
        if (nd < d[v]) { d[v] = nd; push([nd, v]); }
      }
    }
    return d;
  }

  function inPoly(la, lo, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [ai, bi] = pts[i], [aj, bj] = pts[j];
      if ((ai > la) !== (aj > la) && lo < (bj - bi) * (la - ai) / (aj - ai) + bi) inside = !inside;
    }
    return inside;
  }

  // Pick a card spot reachable on foot from `start`, walking distance in [minD, maxD].
  // opts.inArea(lat, lon): only spots inside the hunting area.
  // opts.towards {lat, lon}: "heading home" - the spot must be on (or close to) the way there.
  // Returns { lat, lon, walk, crow, toGo, kind: 'path'|'street'|'park', parkName, radiusBonus } or { error }.
  function placeTreasure(g, start, opts, rng) {
    rng = rng || Math.random;
    const { home, homeRadius = 2000, avoid = [] } = opts;
    let { minD, maxD } = opts;
    const inArea = opts.inArea || ((la, lo) => !home || dist(home.lat, home.lon, la, lo) <= homeRadius - 20);
    const near = nearestNode(g, start.lat, start.lon);
    if (near.i < 0 || near.d > 150) return { error: 'far' };
    const startOffset = near.d;

    // Heading home: walking distances from both ends of the trip
    let d, dT = null, tOff = 0, Dgoal = 0, detour = Infinity, finalLeg = false;
    if (opts.towards) {
      const tn = nearestNode(g, opts.towards.lat, opts.towards.lon);
      if (tn.i < 0 || tn.d > 200) return { error: 'noroute' };
      d = dijkstra(g, near.i, 40000);
      Dgoal = d[tn.i] + startOffset + tn.d;
      if (!(Dgoal < Infinity)) return { error: 'noroute' };
      if (Dgoal < 80) return { error: 'home' };
      dT = dijkstra(g, tn.i, Dgoal + 300); tOff = tn.d;
      detour = Dgoal * 1.15 + 40;                       // no more than ~15% longer than going straight home
      if (Dgoal <= maxD + 60) { finalLeg = true; minD = Math.max(40, Dgoal - 70); maxD = Dgoal + 20; }
    } else d = dijkstra(g, near.i, maxD + 50);

    const okPoint = (la, lo) => {
      if (!inArea(la, lo)) return false;
      if (dist(start.lat, start.lon, la, lo) < Math.max(40, minD * 0.4)) return false; // arrow must be meaningful
      for (const a of avoid) if (dist(a.lat, a.lon, la, lo) < 60) return false;
      return true;
    };

    // Edge candidates, weighted by length (footpaths x3: nicer, and you walk on them, not beside them)
    const cand = [];
    let total = 0;
    for (let e = 0; e < g.m; e++) {
      const k = g.ek[e];
      if (k < 2) continue;
      const a = g.ea[e], b = g.eb[e], da = d[a], db = d[b];
      if (!(da < Infinity) && !(db < Infinity)) continue;
      const lo = Math.min(da, db), hi = Math.min(Math.max(da, db), lo + g.el[e]);
      if (hi + startOffset < minD || lo + startOffset > maxD) continue;
      if (dT) {
        const via = Math.min(da + dT[a], db + dT[b]) + startOffset + tOff;
        if (!(via <= detour + g.el[e])) continue;
        if (finalLeg && Math.min(dT[a], dT[b]) + tOff > 60 + g.el[e]) continue;
      }
      const w = g.el[e] * (k === 3 ? 3 : 1);
      total += w;
      cand.push(e, total);
    }

    // Park candidates (only when allowed, and never when heading home)
    const parkShare = dT ? 0 : (opts.parkShare == null ? 0.35 : opts.parkShare);
    const parkCands = [];
    if (parkShare > 0) for (const p of g.parks) {
      const cLat = (p.minLat + p.maxLat) / 2, cLon = (p.minLon + p.maxLon) / 2;
      const span = dist(p.minLat, p.minLon, p.maxLat, p.maxLon);
      if (span < 25) continue;
      const nn = nearestNode(g, cLat, cLon, d);
      if (nn.i < 0) continue;
      const approx = d[nn.i] + startOffset;
      if (approx > maxD + span / 2 || approx + span / 2 < minD) continue;
      parkCands.push(p);
    }

    // Open zones drawn by a grown-up: cards can go anywhere inside, not just near a path
    const zoneCands = [];
    if (!dT && opts.openZones) for (const z of opts.openZones) {
      if (!z.pts || z.pts.length < 3) continue;
      let minLat = 90, maxLat = -90, minLon = 180, maxLon = -180;
      for (const [a, b] of z.pts) { minLat = Math.min(minLat, a); maxLat = Math.max(maxLat, a); minLon = Math.min(minLon, b); maxLon = Math.max(maxLon, b); }
      const span = dist(minLat, minLon, maxLat, maxLon);
      const nn = nearestNode(g, (minLat + maxLat) / 2, (minLon + maxLon) / 2, d);
      if (nn.i < 0) continue;
      const approx = d[nn.i] + startOffset + nn.d;
      if (approx > maxD + span || approx + span < minD) continue;
      zoneCands.push({ name: z.name || '', pts: z.pts, minLat, maxLat, minLon, maxLon });
    }
    const zoneShare = zoneCands.length ? (opts.zoneShare == null ? 0.4 : opts.zoneShare) : 0;
    const tryZone = () => {
      const z = zoneCands[Math.floor(rng() * zoneCands.length)];
      for (let k = 0; k < 25; k++) {
        const la = z.minLat + rng() * (z.maxLat - z.minLat), lo = z.minLon + rng() * (z.maxLon - z.minLon);
        if (!inPoly(la, lo, z.pts)) continue;
        const nn = nearestNode(g, la, lo, d);
        if (nn.i < 0 || nn.d > 400) continue;
        const walk = d[nn.i] + nn.d + startOffset;     // along the paths, then across the open ground
        if (walk < minD || walk > maxD || !okPoint(la, lo)) continue;
        return { lat: la, lon: lo, walk, toGo: null, kind: 'zone', parkName: z.name, radiusBonus: 0 };
      }
      return null;
    };

    const tryEdge = () => {
      if (!cand.length) return null;
      const x = rng() * total;
      let lo = 0, hi = cand.length / 2 - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (cand[2 * mid + 1] < x) lo = mid + 1; else hi = mid; }
      const e = cand[2 * lo];
      const t = rng();
      const a = g.ea[e], b = g.eb[e];
      const la = g.lat[a] + (g.lat[b] - g.lat[a]) * t, lo2 = g.lon[a] + (g.lon[b] - g.lon[a]) * t;
      const walk = Math.min(d[a] + t * g.el[e], d[b] + (1 - t) * g.el[e]) + startOffset;
      if (walk < minD || walk > maxD || !okPoint(la, lo2)) return null;
      let toGo = null;
      if (dT) {
        toGo = Math.min(dT[a] + t * g.el[e], dT[b] + (1 - t) * g.el[e]) + tOff;
        if (walk + toGo > detour) return null;
        if (!finalLeg && Dgoal - toGo < 0.6 * walk) return null;   // must really get closer to home
        if (finalLeg && toGo > 60) return null;
      }
      const kind = g.ek[e] === 3 ? 'path' : 'street';
      return { lat: la, lon: lo2, walk, toGo, kind, radiusBonus: kind === 'street' ? 4 : 0 };
    };
    const tryPark = () => {
      if (!parkCands.length) return null;
      const p = parkCands[Math.floor(rng() * parkCands.length)];
      for (let k = 0; k < 20; k++) {
        const la = p.minLat + rng() * (p.maxLat - p.minLat), lo = p.minLon + rng() * (p.maxLon - p.minLon);
        if (!inPoly(la, lo, p.pts)) continue;
        const nn = nearestNode(g, la, lo, d);
        if (nn.i < 0 || nn.d > 40) continue;           // keep it close to a path in
        const walk = d[nn.i] + nn.d + startOffset;
        if (walk < minD || walk > maxD || !okPoint(la, lo)) continue;
        return { lat: la, lon: lo, walk, toGo: null, kind: 'park', parkName: p.name, radiusBonus: 0 };
      }
      return null;
    };

    for (let attempt = 0; attempt < 500; attempt++) {
      const x = rng();
      const r = (zoneShare && x < zoneShare) ? tryZone() : (parkCands.length && rng() < parkShare) ? tryPark() : tryEdge();
      if (r) {
        r.crow = dist(start.lat, start.lon, r.lat, r.lon);
        r.finalLeg = finalLeg;
        return r;
      }
    }
    return { error: 'none' };
  }

  const TH = { VERSION: 4, dist, bearing, wayKind, isPark, overpassQuery, buildMap, loadGraph, nearestNode, dijkstra, placeTreasure, inPoly };
  if (typeof module !== 'undefined' && module.exports) module.exports = TH;
  else root.TH = TH;
})(typeof window !== 'undefined' ? window : globalThis);
