import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Document, NodeIO } from '@gltf-transform/core'
import sharp from 'sharp'
import * as THREE from 'three'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const RAW_DIR = path.join(ROOT_DIR, 'assets-raw')

// Museum Diorama Palette (strictly light exhibition theme — no dark neon)
const PALETTE = {
  plinthTop: '#E7E1D5',
  plinthRim: '#D6CEBF',
  plaster: '#EFECE4',
  alabaster: '#FAF8F3',
  sage: '#C4D0C2',
  deepSage: '#788E7D',
  pineCrown: '#5B7261',
  loess: '#D8C3A0',
  loessDeep: '#BF9F78',
  sandstone: '#C9B89E',
  sandstoneWarm: '#B99E7D',
  karstPale: '#DEDAD0',
  karstJade: '#96AB99',
  terracotta: '#A96B4B',
  terracottaDark: '#8A543A',
  cinnabar: '#B83B2A',
  cinnabarDeep: '#962E20',
  imperialGold: '#C8953B',
  teal: '#2D5B6B',
  tealLight: '#497B8A',
  coastalMist: '#D5E1E5',
  charcoal: '#2E3740',
  roofGrey: '#69727B',
}

// Deterministic pseudo-random generator for reproducible museum rock/tree placement
function createSeededRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (1664525 * state + 1013904223) >>> 0
    return state / 0xffffffff
  }
}

/**
 * Create a subtle 512x512 travertine limestone grain PNG buffer for museum plinths.
 * Keeps models rich close-up while exercising @gltf-transform texture compression.
 */
async function createTravertineTexturePng() {
  const size = 512
  const data = Buffer.alloc(size * size * 4)
  const rng = createSeededRng(20260515)

  for (let y = 0; y < size; y++) {
    const strata = Math.sin(y * 0.085) * 4 + Math.sin(y * 0.27) * 2
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4
      const fine = (rng() - 0.5) * 9
      const cross = Math.cos((x + y * 0.35) * 0.04) * 3
      const delta = Math.round(strata + fine + cross)
      data[idx] = Math.max(0, Math.min(255, 240 + delta))
      data[idx + 1] = Math.max(0, Math.min(255, 236 + delta))
      data[idx + 2] = Math.max(0, Math.min(255, 227 + delta))
      data[idx + 3] = 255
    }
  }

  return sharp(data, { raw: { width: size, height: size, channels: 4 } })
    .png({ compressionLevel: 6 })
    .toBuffer()
}

/**
 * Create a clean museum limestone gallery plinth (11.8 x 8.0 normalized tray, top surface y = 0).
 */
function addMuseumPlinth(root, materials) {
  const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.56, 8.0), materials.plinthTop)
  plinthBase.position.y = -0.28
  root.add(plinthBase)

  const plinthStep = new THREE.Mesh(new THREE.BoxGeometry(12.16, 0.16, 8.36), materials.plinthRim)
  plinthStep.position.y = -0.52
  root.add(plinthStep)

  // Subtle brass/cinnabar museum corner accent strips on front face
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.04), materials.cinnabar)
  plaque.position.set(0, -0.26, 4.02)
  root.add(plaque)
}

function createSharedMaterials() {
  const mat = (color, roughness = 0.86, metalness = 0.03, extra = {}) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      flatShading: true,
      ...extra,
    })

  return {
    plinthTop: mat(PALETTE.plinthTop, 0.9, 0.02, { userData: { useTravertine: true } }),
    plinthRim: mat(PALETTE.plinthRim, 0.88, 0.03, { userData: { useTravertine: true } }),
    alabaster: mat(PALETTE.alabaster, 0.84, 0.02),
    plaster: mat(PALETTE.plaster, 0.88, 0.02),
    cinnabar: mat(PALETTE.cinnabar, 0.62, 0.05),
    cinnabarDeep: mat(PALETTE.cinnabarDeep, 0.68, 0.05),
    imperialGold: mat(PALETTE.imperialGold, 0.52, 0.12),
    teal: mat(PALETTE.teal, 0.5, 0.1),
    tealWater: mat(PALETTE.teal, 0.36, 0.08),
    sage: mat(PALETTE.sage, 0.88, 0.02),
    deepSage: mat(PALETTE.deepSage, 0.88, 0.02),
    pineCrown: mat(PALETTE.pineCrown, 0.9, 0.02),
    loess: mat(PALETTE.loess, 0.92, 0.02),
    loessDeep: mat(PALETTE.loessDeep, 0.92, 0.02),
    sandstone: mat(PALETTE.sandstone, 0.9, 0.02),
    sandstoneWarm: mat(PALETTE.sandstoneWarm, 0.9, 0.02),
    karstPale: mat(PALETTE.karstPale, 0.88, 0.02),
    karstJade: mat(PALETTE.karstJade, 0.86, 0.02),
    terracotta: mat(PALETTE.terracotta, 0.82, 0.03),
    terracottaDark: mat(PALETTE.terracottaDark, 0.85, 0.03),
    charcoal: mat(PALETTE.charcoal, 0.78, 0.06),
    roofGrey: mat(PALETTE.roofGrey, 0.72, 0.08),
    terrainVertex: new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      vertexColors: true,
      flatShading: true,
      roughness: 0.9,
      metalness: 0.02,
    }),
  }
}

/**
 * Helper: create an imperial Chinese hipped pavilion / hall with optional double-eave roof.
 */
function createImperialHall({ width, depth, bodyHeight, roofHeight, doubleEave = false, materials, roofMat }) {
  const g = new THREE.Group()
  const base = new THREE.Mesh(new THREE.BoxGeometry(width + 0.14, 0.08, depth + 0.14), materials.alabaster)
  base.position.y = 0.04
  g.add(base)

  const walls = new THREE.Mesh(new THREE.BoxGeometry(width, bodyHeight, depth), materials.cinnabar)
  walls.position.y = 0.08 + bodyHeight / 2
  g.add(walls)

  // Lower eave hipped roof (4-sided frustum cylinder)
  const lowerRoofMat = roofMat || materials.imperialGold
  const radiusBottom = Math.hypot(width * 0.62, depth * 0.62)
  const lowerRoof = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusBottom * 0.56, radiusBottom, roofHeight * 0.55, 4),
    lowerRoofMat,
  )
  lowerRoof.rotation.y = Math.PI / 4
  lowerRoof.scale.set(width / Math.max(width, depth) * 1.15, 1, depth / Math.max(width, depth) * 1.15)
  lowerRoof.position.y = 0.08 + bodyHeight + roofHeight * 0.25
  g.add(lowerRoof)

  if (doubleEave) {
    const upperNeck = new THREE.Mesh(
      new THREE.BoxGeometry(width * 0.68, bodyHeight * 0.42, depth * 0.62),
      materials.cinnabarDeep,
    )
    upperNeck.position.y = 0.08 + bodyHeight + roofHeight * 0.46
    g.add(upperNeck)

    const upperRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(radiusBottom * 0.22, radiusBottom * 0.72, roofHeight * 0.52, 4),
      lowerRoofMat,
    )
    upperRoof.rotation.y = Math.PI / 4
    upperRoof.scale.set(width / Math.max(width, depth) * 1.12, 1, depth / Math.max(width, depth) * 1.12)
    upperRoof.position.y = 0.08 + bodyHeight + roofHeight * 0.84
    g.add(upperRoof)

    // Ridge beam
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.42, 0.045, 0.05), lowerRoofMat)
    ridge.position.y = 0.08 + bodyHeight + roofHeight * 1.11
    g.add(ridge)
  } else {
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.48, 0.04, 0.045), lowerRoofMat)
    ridge.position.y = 0.08 + bodyHeight + roofHeight * 0.54
    g.add(ridge)
  }

  return g
}

/* ============================================================================
 * 1. CHINA MACRO CLASSIC CORRIDOR DIORAMA
 * ========================================================================== */
function buildChinaMacroDiorama(materials) {
  const root = new THREE.Group()
  root.name = 'ChinaMacroDiorama'
  addMuseumPlinth(root, materials)

  // Stepped relief terrain (62 x 42 grid)
  const terrainGeo = new THREE.PlaneGeometry(11.1, 7.3, 62, 42)
  terrainGeo.rotateX(-Math.PI / 2)
  const pos = terrainGeo.getAttribute('position')
  const colors = new Float32Array(pos.count * 3)

  const colPlaster = new THREE.Color(PALETTE.plaster)
  const colSage = new THREE.Color(PALETTE.sage)
  const colLoess = new THREE.Color(PALETTE.loess)
  const colSandstone = new THREE.Color(PALETTE.sandstone)
  const colPeak = new THREE.Color('#B4BEB1')
  const colRiver = new THREE.Color(PALETTE.teal)
  const colCoast = new THREE.Color(PALETTE.coastalMist)
  const tmp = new THREE.Color()

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)

    const northRidge = Math.exp(-((x - 1.9) ** 2 / 7.2 + (z + 2.35) ** 2 / 2.0)) * 1.12
    const loessHighland = Math.exp(-((x + 2.35) ** 2 / 6.2 + (z + 0.35) ** 2 / 3.8)) * 1.38
    const wulingMassif = Math.exp(-((x + 0.35) ** 2 / 1.15 + (z - 0.92) ** 2 / 1.05)) * 1.18
    const karstClusterA = Math.exp(-((x - 0.8) ** 2 / 0.55 + (z - 1.95) ** 2 / 0.55)) * 1.05
    const karstClusterB = Math.exp(-((x - 1.65) ** 2 / 0.55 + (z - 2.2) ** 2 / 0.55)) * 0.92
    const karstClusterC = Math.exp(-((x - 0.25) ** 2 / 0.5 + (z - 2.35) ** 2 / 0.45)) * 0.82
    const ripple = Math.sin(x * 0.92) * Math.cos(z * 0.84) * 0.1

    const coastCurve = 3.75 + Math.sin(z * 0.72) * 0.52 - Math.max(0, z) * 0.22
    const isCoast = x > coastCurve

    const riverZ = 2.05 + Math.sin((x - 0.4) * 0.78) * 0.42
    const isRiver = !isCoast && x > -1.4 && x < 3.2 && Math.abs(z - riverZ) < 0.28

    let rawH = 0.26 + northRidge + loessHighland + wulingMassif + karstClusterA + karstClusterB + karstClusterC + ripple
    const edgeX = Math.max(0, 1 - Math.max(0, (Math.abs(x) - 4.35) / 1.35))
    const edgeZ = Math.max(0, 1 - Math.max(0, (Math.abs(z) - 2.75) / 1.05))
    rawH *= edgeX * edgeZ

    const stepped = Math.round(rawH * 6) / 6
    const y = isCoast ? 0.04 : isRiver ? 0.07 : Math.max(0.14, stepped)
    pos.setY(i, y)

    if (isCoast) {
      tmp.copy(colCoast)
    } else if (isRiver) {
      tmp.copy(colRiver)
    } else if (x < -0.75 && y > 0.62) {
      tmp.copy(colLoess)
    } else if (Math.hypot(x + 0.35, z - 0.92) < 1.35 && y > 0.62) {
      tmp.copy(colSandstone)
    } else if (y > 1.02) {
      tmp.copy(colPeak)
    } else if (y > 0.4) {
      tmp.copy(colSage)
    } else {
      tmp.copy(colPlaster)
    }

    colors[i * 3] = tmp.r
    colors[i * 3 + 1] = tmp.g
    colors[i * 3 + 2] = tmp.b
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  root.add(new THREE.Mesh(terrainGeo, materials.terrainVertex))

  // Elevated High-Speed Rail Corridor Arcs (Beijing -> Xi'an -> Zhangjiajie -> Guilin)
  const railArcs = [
    [new THREE.Vector3(2.25, 0.94, -1.85), new THREE.Vector3(0.25, 1.66, -1.15), new THREE.Vector3(-1.85, 1.06, -0.35)],
    [new THREE.Vector3(-1.85, 1.06, -0.35), new THREE.Vector3(-1.12, 1.62, 0.32), new THREE.Vector3(-0.35, 1.14, 0.92)],
    [new THREE.Vector3(-0.35, 1.14, 0.92), new THREE.Vector3(0.35, 1.54, 1.52), new THREE.Vector3(1.05, 0.86, 2.05)],
  ]
  for (const pts of railArcs) {
    const curve = new THREE.CatmullRomCurve3(pts)
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.044, 8, false), materials.teal))
  }

  // Landmark 1: Beijing Forbidden City Mini-Complex
  const bj = createImperialHall({
    width: 0.72,
    depth: 0.48,
    bodyHeight: 0.22,
    roofHeight: 0.34,
    doubleEave: true,
    materials,
    roofMat: materials.imperialGold,
  })
  bj.position.set(2.25, 0.76, -1.85)
  root.add(bj)

  // Landmark 2: Xi'an Terracotta Vault Cutaway Mini-Marker
  const xaGroup = new THREE.Group()
  xaGroup.position.set(-1.85, 0.96, -0.35)
  const xaBase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.14, 0.68), materials.alabaster)
  xaBase.position.y = 0.07
  xaGroup.add(xaBase)
  for (let r = -0.28; r <= 0.28; r += 0.14) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.028, 6, 12, Math.PI),
      materials.cinnabar,
    )
    rib.position.set(r, 0.14, 0)
    rib.rotation.y = Math.PI / 2
    xaGroup.add(rib)
  }
  const xaPit = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.44), materials.terracotta)
  xaPit.position.y = 0.16
  xaGroup.add(xaPit)
  root.add(xaGroup)

  // Landmark 3: Zhangjiajie Sandstone Pillars Mini-Cluster
  const zjjGroup = new THREE.Group()
  zjjGroup.position.set(-0.35, 0.88, 0.92)
  const zjjBase = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.12, 7), materials.alabaster)
  zjjBase.position.y = 0.06
  zjjGroup.add(zjjBase)
  const miniPillars = [
    [0, 0.62, 0, 0.11],
    [-0.22, 0.46, 0.14, 0.09],
    [0.2, 0.52, -0.1, 0.1],
    [-0.14, 0.38, -0.2, 0.08],
    [0.16, 0.4, 0.22, 0.08],
  ]
  for (const [px, ph, pz, pr] of miniPillars) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(pr * 0.85, pr, ph, 6), materials.sandstoneWarm)
    col.position.set(px, 0.12 + ph / 2, pz)
    zjjGroup.add(col)
    const cap = new THREE.Mesh(new THREE.ConeGeometry(pr * 1.1, 0.11, 6), materials.pineCrown)
    cap.position.set(px, 0.12 + ph + 0.04, pz)
    zjjGroup.add(cap)
  }
  root.add(zjjGroup)

  // Landmark 4: Guilin Li River Karst Spires Mini-Cluster
  const glGroup = new THREE.Group()
  glGroup.position.set(1.05, 0.56, 2.05)
  const glCones = [
    [-0.28, 0.66, -0.14, 0.26, materials.karstJade],
    [0.24, 0.56, 0.12, 0.22, materials.karstPale],
    [0.02, 0.48, -0.26, 0.19, materials.deepSage],
  ]
  for (const [gx, gh, gz, gr, mat] of glCones) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(gr, gh, 7), mat)
    cone.position.set(gx, gh / 2, gz)
    glGroup.add(cone)
  }
  const glBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), materials.cinnabar)
  glBeacon.position.set(0, 0.68, 0.04)
  glGroup.add(glBeacon)
  root.add(glGroup)

  return root
}

/* ============================================================================
 * 2. FORBIDDEN CITY CENTRAL AXIS ARCHITECTURAL DIORAMA
 * ========================================================================== */
function buildForbiddenCityDiorama(materials) {
  const root = new THREE.Group()
  root.name = 'ForbiddenCityDiorama'
  addMuseumPlinth(root, materials)

  // Courtyard stone paving slab
  const ground = new THREE.Mesh(new THREE.BoxGeometry(11.1, 0.08, 7.4), materials.plaster)
  ground.position.y = 0.04
  root.add(ground)

  // Outer Moat (recessed teal water border framing the palace rectangle)
  const moatSegments = [
    [0, 2.95, 9.5, 0.42], // South moat
    [0, -2.85, 9.5, 0.42], // North moat
    [-4.55, 0.05, 0.42, 6.2], // West moat
    [4.55, 0.05, 0.42, 6.2], // East moat
  ]
  for (const [mx, mz, mw, md] of moatSegments) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(mw, 0.09, md), materials.tealWater)
    m.position.set(mx, 0.05, mz)
    root.add(m)
  }

  // Four alabaster moat causeway bridges (South, North, East, West)
  const causeways = [
    [0, 2.95, 0.72, 0.48],
    [0, -2.85, 0.68, 0.48],
    [-4.55, 0.05, 0.48, 0.52],
    [4.55, 0.05, 0.48, 0.52],
  ]
  for (const [cx, cz, cw, cd] of causeways) {
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(cw, 0.12, cd), materials.alabaster)
    bridge.position.set(cx, 0.06, cz)
    root.add(bridge)
  }

  // Palace Inner Pavement
  const palaceFloor = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.1, 5.05), materials.alabaster)
  palaceFloor.position.set(0, 0.07, 0.05)
  root.add(palaceFloor)

  // Perimeter Cinnabar Palace Walls (with gaps at Meridian Gate and North Gate)
  const walls = [
    [-2.55, 2.52, 3.1, 0.24],
    [2.55, 2.52, 3.1, 0.24],
    [-2.5, -2.42, 3.2, 0.24],
    [2.5, -2.42, 3.2, 0.24],
    [-4.02, 0.05, 0.24, 5.12],
    [4.02, 0.05, 0.24, 5.12],
  ]
  for (const [wx, wz, ww, wd] of walls) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(ww, 0.34, wd), materials.cinnabar)
    w.position.set(wx, 0.26, wz)
    root.add(w)
    const cap = new THREE.Mesh(new THREE.BoxGeometry(ww + 0.04, 0.05, wd + 0.04), materials.imperialGold)
    cap.position.set(wx, 0.45, wz)
    root.add(cap)
  }

  // 4 Iconic Corner Watchtowers (Jiao Lou)
  for (const sx of [-3.98, 3.98]) {
    for (const sz of [-2.38, 2.48]) {
      const tower = createImperialHall({
        width: 0.34,
        depth: 0.34,
        bodyHeight: 0.22,
        roofHeight: 0.26,
        doubleEave: true,
        materials,
      })
      tower.position.set(sx, 0.42, sz)
      root.add(tower)
    }
  }

  // 1. Meridian Gate (Wumen) — U-shaped Southern Bastion + Five Phoenix Pavilions
  const wumenBase = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.36, 0.56), materials.cinnabar)
  wumenBase.position.set(0, 0.28, 2.45)
  root.add(wumenBase)
  for (const side of [-0.95, 0.95]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.82), materials.cinnabar)
    wing.position.set(side, 0.27, 2.68)
    root.add(wing)
    const wingPav = createImperialHall({
      width: 0.28,
      depth: 0.28,
      bodyHeight: 0.15,
      roofHeight: 0.16,
      materials,
    })
    wingPav.position.set(side, 0.44, 2.94)
    root.add(wingPav)
  }
  const wumenHall = createImperialHall({
    width: 1.38,
    depth: 0.36,
    bodyHeight: 0.2,
    roofHeight: 0.24,
    doubleEave: true,
    materials,
  })
  wumenHall.position.set(0, 0.46, 2.42)
  root.add(wumenHall)

  // 2. Curved Inner Golden Water Canal + 5 Alabaster Marble Bridges
  const canalCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.3, 0.13, 1.55),
    new THREE.Vector3(-1.4, 0.13, 1.78),
    new THREE.Vector3(0, 0.13, 1.84),
    new THREE.Vector3(1.4, 0.13, 1.78),
    new THREE.Vector3(3.3, 0.13, 1.55),
  ])
  const canalMesh = new THREE.Mesh(new THREE.TubeGeometry(canalCurve, 36, 0.11, 6, false), materials.tealWater)
  canalMesh.scale.y = 0.22
  root.add(canalMesh)

  for (const bx of [-0.62, -0.31, 0, 0.31, 0.62]) {
    const archBridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.34), materials.alabaster)
    archBridge.position.set(bx, 0.17, 1.82 - Math.abs(bx) * 0.04)
    root.add(archBridge)
  }

  // 3. Gate of Supreme Harmony (Taihemen)
  const taihemen = createImperialHall({
    width: 1.25,
    depth: 0.38,
    bodyHeight: 0.22,
    roofHeight: 0.24,
    doubleEave: true,
    materials,
  })
  taihemen.position.set(0, 0.12, 1.24)
  root.add(taihemen)

  // Outer Court East & West Flanking Galleries
  for (const gx of [-2.45, 2.45]) {
    const gallery = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 2.35), materials.cinnabar)
    gallery.position.set(gx, 0.22, -0.05)
    root.add(gallery)
    const gRoof = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 2.42), materials.imperialGold)
    gRoof.position.set(gx, 0.35, -0.05)
    root.add(gRoof)
  }

  // 4. Three-Tiered White Marble Terrace (Sumi-dan) supporting the Three Great Halls
  const tiers = [
    [2.25, 0.11, 1.98, 0.17],
    [1.98, 0.11, 1.78, 0.28],
    [1.72, 0.11, 1.58, 0.39],
  ]
  for (const [tw, th, td, ty] of tiers) {
    const tier = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), materials.alabaster)
    tier.position.set(0, ty, -0.18)
    root.add(tier)
  }
  // Imperial Dragon Stairway Ramp (Danbi)
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.44), materials.alabaster)
  ramp.position.set(0, 0.26, 0.82)
  ramp.rotation.x = 0.55
  root.add(ramp)

  // Hall of Supreme Harmony (Taihedian — Grandest Hall)
  const taihedian = createImperialHall({
    width: 1.38,
    depth: 0.64,
    bodyHeight: 0.28,
    roofHeight: 0.38,
    doubleEave: true,
    materials,
  })
  taihedian.position.set(0, 0.44, 0.22)
  root.add(taihedian)

  // Hall of Central Harmony (Zhonghedian — Square Pavilion)
  const zhonghedian = createImperialHall({
    width: 0.52,
    depth: 0.52,
    bodyHeight: 0.2,
    roofHeight: 0.26,
    materials,
  })
  zhonghedian.position.set(0, 0.44, -0.32)
  root.add(zhonghedian)

  // Hall of Preserving Harmony (Baohedian)
  const baohedian = createImperialHall({
    width: 1.12,
    depth: 0.48,
    bodyHeight: 0.22,
    roofHeight: 0.3,
    doubleEave: true,
    materials,
  })
  baohedian.position.set(0, 0.44, -0.78)
  root.add(baohedian)

  // 5. Inner Court (Palace of Heavenly Purity + Six Palaces Wing Blocks + Imperial Garden)
  const innerTerrace = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.12), materials.alabaster)
  innerTerrace.position.set(0, 0.18, -1.64)
  root.add(innerTerrace)

  const qianqing = createImperialHall({
    width: 0.96,
    depth: 0.42,
    bodyHeight: 0.2,
    roofHeight: 0.26,
    doubleEave: true,
    materials,
  })
  qianqing.position.set(0, 0.25, -1.42)
  root.add(qianqing)

  const kunning = createImperialHall({
    width: 0.86,
    depth: 0.36,
    bodyHeight: 0.18,
    roofHeight: 0.22,
    materials,
  })
  kunning.position.set(0, 0.25, -1.94)
  root.add(kunning)

  // Side residential courtyards (Eastern Treasure Gallery & Western Palaces)
  for (const sx of [-2.45, -1.65, 1.65, 2.45]) {
    for (const sz of [-1.42, -1.92]) {
      const sideHall = createImperialHall({
        width: 0.54,
        depth: 0.26,
        bodyHeight: 0.14,
        roofHeight: 0.14,
        materials,
      })
      sideHall.position.set(sx, 0.12, sz)
      root.add(sideHall)
    }
  }

  // Gate of Divine Prowess (Shenwumen — North Exit Gate)
  const shenwumen = createImperialHall({
    width: 0.96,
    depth: 0.36,
    bodyHeight: 0.24,
    roofHeight: 0.26,
    doubleEave: true,
    materials,
  })
  shenwumen.position.set(0, 0.28, -2.42)
  root.add(shenwumen)

  // Imperial Garden ancient cypress trees
  const treeSpots = [
    [-0.78, -2.18], [-0.52, -2.24], [0.52, -2.24], [0.78, -2.18],
    [-1.12, -2.15], [1.12, -2.15],
  ]
  for (const [tx, tz] of treeSpots) {
    const tree = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 6), materials.pineCrown)
    tree.position.set(tx, 0.25, tz)
    root.add(tree)
  }

  // 6. Jingshan Park Five-Peak Hilltop Overlook & Wanchun Pavilion (North of Moat)
  const jingshanPeaks = [
    [0.0, 0.95, -3.32, 0.92, materials.deepSage],
    [-1.15, 0.62, -3.34, 0.64, materials.sage],
    [1.15, 0.62, -3.34, 0.64, materials.sage],
    [-2.0, 0.44, -3.35, 0.48, materials.sage],
    [2.0, 0.44, -3.35, 0.48, materials.sage],
  ]
  for (const [jx, jh, jz, jr, mat] of jingshanPeaks) {
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(jr * 0.35, jr, jh, 7), mat)
    hill.position.set(jx, 0.08 + jh / 2, jz)
    root.add(hill)
  }
  const wanchun = createImperialHall({
    width: 0.38,
    depth: 0.38,
    bodyHeight: 0.16,
    roofHeight: 0.22,
    doubleEave: true,
    materials,
  })
  wanchun.position.set(0, 1.0, -3.32)
  root.add(wanchun)

  return root
}

/* ============================================================================
 * 3. TERRACOTTA ARMY THREE EXCAVATION PITS CUTAWAY DIORAMA
 * ========================================================================== */
function buildTerracottaArmyDiorama(materials) {
  const root = new THREE.Group()
  root.name = 'TerracottaArmyDiorama'
  addMuseumPlinth(root, materials)

  // Raised Shaanxi Loess Museum Terrace with recessed pits sculpted via perimeter slabs
  const deckH = 0.46
  // Lower sub-floor (exposed inside recessed excavation trenches)
  const pitFloor = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.08, 7.3), materials.loessDeep)
  pitFloor.position.y = 0.04
  root.add(pitFloor)

  // Surrounding upper earth terrace blocks carving out Pit 1 (South), Pit 2 (NE), Pit 3 (NW)
  const terraceBlocks = [
    // South border below Pit 1
    [0, 3.22, 11.0, 0.9],
    // North border above Pit 2 & Pit 3
    [0, -3.12, 11.0, 1.08],
    // West border
    [-4.95, 0, 1.1, 7.3],
    // East border
    [4.65, 0, 1.7, 7.3],
    // Central museum plaza promenade separating Pit 1 from Pits 2 & 3
    [-0.1, -0.02, 8.6, 0.72],
    // Plaza divider between Pit 3 (NW) and Pit 2 (NE)
    [-0.85, -1.48, 1.25, 2.3],
    // East flank beside Pit 1
    [3.05, 1.54, 1.6, 2.46],
    // L-shape cutout filler in SW corner of Pit 2
    [0.52, -0.78, 1.55, 0.92],
  ]
  for (const [bx, bz, bw, bd] of terraceBlocks) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(bw, deckH, bd), materials.loess)
    slab.position.set(bx, deckH / 2, bz)
    root.add(slab)
    const walkway = new THREE.Mesh(new THREE.BoxGeometry(bw - 0.06, 0.05, bd - 0.06), materials.alabaster)
    walkway.position.set(bx, deckH + 0.025, bz)
    root.add(walkway)
  }

  // ---- PIT 1 (Main Southern Exhibition Hangar: x -4.35..2.22, z 0.36..2.74) ----
  // 8 Parallel Rammed-Earth Partition Walls (running East-West, stopping before East Vanguard)
  for (let i = 0; i < 8; i++) {
    const wz = 0.56 + i * 0.285
    const wall = new THREE.Mesh(new THREE.BoxGeometry(5.15, 0.34, 0.095), materials.loessDeep)
    wall.position.set(-1.72, 0.25, wz)
    root.add(wall)
  }

  // Pit 1 Eastern Vanguard (3 crisp ranks of miniature terracotta warriors)
  const addWarrior = (x, z, mat) => {
    const figure = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.21, 5), mat)
    figure.position.set(x, 0.185, z)
    root.add(figure)
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.048, 0.048), mat)
    head.position.set(x, 0.315, z)
    root.add(head)
  }

  // Vanguard columns
  for (let col = 0; col < 3; col++) {
    const vx = 1.98 - col * 0.22
    for (let row = 0; row < 11; row++) {
      const vz = 0.55 + row * 0.2
      addWarrior(vx, vz, col === 0 ? materials.terracotta : materials.terracottaDark)
    }
  }

  // Corridor Infantry Rows inside Pit 1 trenches
  for (let lane = 0; lane < 7; lane++) {
    const lz = 0.70 + lane * 0.285
    for (let step = 0; step < 11; step++) {
      const lx = 0.75 - step * 0.38
      if (step === 3 && (lane === 1 || lane === 5)) {
        // Stylized war chariot platform
        const chariot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.18), materials.cinnabar)
        chariot.position.set(lx, 0.15, lz)
        root.add(chariot)
      } else {
        addWarrior(lx, lz, step % 2 === 0 ? materials.terracotta : materials.terracottaDark)
      }
    }
  }

  // Cutaway Hangar Steel-Arch Trusses framing Pit 1 (rear-biased so view into trenches stays open)
  for (const ax of [-3.95, -2.55, -1.15, 0.25, 1.65]) {
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.036, 6, 20, Math.PI),
      materials.charcoal,
    )
    arch.position.set(ax, 0.48, 1.55)
    arch.rotation.y = Math.PI / 2
    arch.scale.set(1, 0.62, 1)
    root.add(arch)
  }
  // Longitudinal cutaway purlin ridge bar
  const ridgeBar = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.05, 0.08), materials.teal)
  ridgeBar.position.set(-1.15, 1.29, 1.55)
  root.add(ridgeBar)

  // ---- PIT 2 (Northeast L-Shaped Mixed Formation Vault: x -0.2..3.78, z -2.55..-0.38) ----
  const pit2Walls = [
    [1.85, -2.18, 3.4, 0.09],
    [1.85, -1.78, 3.4, 0.09],
    [2.55, -1.35, 2.0, 0.09],
    [2.55, -0.88, 2.0, 0.09],
  ]
  for (const [px, pz, pw, pd] of pit2Walls) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.3, pd), materials.loessDeep)
    w.position.set(px, 0.23, pz)
    root.add(w)
  }
  // Pit 2 archers & cavalry clusters
  for (let i = 0; i < 6; i++) {
    addWarrior(0.45 + i * 0.48, -1.98, materials.terracotta)
    addWarrior(1.65 + (i % 4) * 0.45, -1.12, materials.terracottaDark)
  }
  // Pit 2 illuminated glass showcase accents along walkway rim
  for (const cx of [0.35, 1.65, 2.95]) {
    const vitrine = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.24), materials.teal)
    vitrine.position.set(cx, 0.6, -2.75)
    root.add(vitrine)
  }

  // ---- PIT 3 (Northwest U-Shaped Command HQ Pit: x -4.35..-1.5, z -2.52..-0.38) ----
  // Center earth pier forming the authentic U-shape
  const pit3Pier = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.38, 0.95), materials.loess)
  pit3Pier.position.set(-3.55, 0.27, -1.45)
  root.add(pit3Pier)

  // Command chariot in Pit 3 center court + flanking officer guards
  const cmdChariot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.26), materials.cinnabar)
  cmdChariot.position.set(-2.3, 0.17, -1.45)
  root.add(cmdChariot)
  for (const gx of [-2.8, -2.55, -2.3, -2.05]) {
    addWarrior(gx, -2.18, materials.terracotta)
    addWarrior(gx, -0.74, materials.terracotta)
  }

  // Museum Pavilion Signposts & Perimeter Cypress Trees
  const p3Frame = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.06, 0.06), materials.cinnabar)
  p3Frame.position.set(-2.92, 0.56, -2.62)
  root.add(p3Frame)

  for (const tx of [-4.65, -3.5, -0.85, 3.95, 4.45]) {
    const cypress = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 6), materials.pineCrown)
    cypress.position.set(tx, 0.7, -3.22)
    root.add(cypress)
  }

  return root
}

/* ============================================================================
 * 4. ZHANGJIAJIE WULINGYUAN QUARTZ-SANDSTONE PILLARS DIORAMA
 * ========================================================================== */
function buildZhangjiajieDiorama(materials) {
  const root = new THREE.Group()
  root.name = 'ZhangjiajieDiorama'
  addMuseumPlinth(root, materials)

  // Sculpted canyon base with recessed Golden Whip Stream gorge
  const floorGeo = new THREE.PlaneGeometry(11.1, 7.3, 56, 38)
  floorGeo.rotateX(-Math.PI / 2)
  const pos = floorGeo.getAttribute('position')
  const colors = new Float32Array(pos.count * 3)

  const colValley = new THREE.Color(PALETTE.sage)
  const colCliffFloor = new THREE.Color(PALETTE.sandstone)
  const colStream = new THREE.Color(PALETTE.teal)
  const colRim = new THREE.Color(PALETTE.plaster)
  const tmp = new THREE.Color()

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const streamZ = 1.65 + Math.sin(x * 0.58) * 0.52 - x * 0.12
    const distStream = Math.abs(z - streamZ)
    const isStream = distStream < 0.34 && Math.abs(x) < 4.9

    const backEscarpment = Math.max(0, (-z - 1.2) * 0.42)
    const canyonWalls = Math.exp(-((z + 1.8) ** 2 / 1.8)) * 0.55 + Math.sin(x * 1.1) * Math.cos(z * 0.9) * 0.14
    const edgeFade = Math.max(0, 1 - Math.max(0, (Math.abs(x) - 4.4) / 1.3)) * Math.max(0, 1 - Math.max(0, (Math.abs(z) - 2.8) / 1.0))

    const rawY = (0.28 + backEscarpment + canyonWalls) * edgeFade
    const y = isStream ? 0.06 : Math.max(0.14, Math.round(rawY * 6) / 6)
    pos.setY(i, y)

    if (isStream) {
      tmp.copy(colStream)
    } else if (y > 0.65) {
      tmp.copy(colCliffFloor)
    } else if (y > 0.24) {
      tmp.copy(colValley)
    } else {
      tmp.copy(colRim)
    }

    colors[i * 3] = tmp.r
    colors[i * 3 + 1] = tmp.g
    colors[i * 3 + 2] = tmp.b
  }
  floorGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  root.add(new THREE.Mesh(floorGeo, materials.terrainVertex))

  // Helper: Build a stratified quartz-sandstone monolith pillar with pine canopy cap
  const addSandstonePillar = (x, z, height, radius, waist = 0.82, sides = 6) => {
    const group = new THREE.Group()
    group.position.set(x, 0.14, z)
    const tiers = 3
    let curY = 0
    for (let t = 0; t < tiers; t++) {
      const th = height / tiers
      const rBot = radius * (t === 0 ? 1.15 : t === 1 ? waist : waist * 1.04)
      const rTop = radius * (t === 0 ? waist : t === 1 ? waist * 1.06 : 0.86)
      const mat = t === 1 ? materials.sandstoneWarm : materials.sandstone
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, th + 0.02, sides), mat)
      seg.position.y = curY + th / 2
      seg.rotation.y = t * 0.22
      group.add(seg)
      curY += th
    }
    // Pine canopy crown
    const crown = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.96, 0.24, sides), materials.pineCrown)
    crown.position.y = curY + 0.1
    group.add(crown)
    root.add(group)
  }

  // Hero Feature 1: Avatar Hallelujah Mountain / Southern Sky Column (narrow waist, dramatic top)
  addSandstonePillar(-1.55, -0.35, 2.38, 0.34, 0.62, 7)

  // Hero Feature 2: First Bridge Under Heaven (Twin pillars + natural stone arch)
  addSandstonePillar(-0.58, -0.82, 1.72, 0.28, 0.84, 6)
  addSandstonePillar(0.24, -0.88, 1.76, 0.3, 0.84, 6)
  const naturalBridge = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.26), materials.sandstoneWarm)
  naturalBridge.position.set(-0.17, 1.66, -0.85)
  root.add(naturalBridge)

  // Hero Feature 3: Tianzi Mountain Summit Plateau & Imperial Brush Spires (Northern Ridge)
  const tianziMesa = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.85, 1.82, 7), materials.sandstone)
  tianziMesa.position.set(-1.65, 1.04, -2.18)
  root.add(tianziMesa)
  const tianziCap = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.44, 0.16, 7), materials.deepSage)
  tianziCap.position.set(-1.65, 2.02, -2.18)
  root.add(tianziCap)
  const helongPavilion = createImperialHall({
    width: 0.42,
    depth: 0.34,
    bodyHeight: 0.14,
    roofHeight: 0.18,
    materials,
    roofMat: materials.cinnabar,
  })
  helongPavilion.position.set(-1.65, 2.1, -2.12)
  root.add(helongPavilion)

  // Imperial Brush Peaks (Yubi Feng) beside Tianzi
  addSandstonePillar(0.35, -2.15, 2.1, 0.22, 0.72, 6)
  addSandstonePillar(0.88, -2.35, 1.88, 0.2, 0.74, 6)
  addSandstonePillar(1.38, -2.05, 1.98, 0.24, 0.78, 6)

  // Hero Feature 4: Bailong Cliff Elevator (Sheer cliff face + alabaster/teal twin vertical shafts)
  const bailongCliff = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.95, 1.95, 6), materials.sandstone)
  bailongCliff.position.set(1.62, 1.1, 0.38)
  root.add(bailongCliff)
  const cliffTopGrass = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.78, 0.12, 6), materials.pineCrown)
  cliffTopGrass.position.set(1.62, 2.12, 0.38)
  root.add(cliffTopGrass)

  // Elevator glass/teal vertical shaft attached to front-east cliff face
  const shaftFrame = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.96, 0.22), materials.alabaster)
  shaftFrame.position.set(2.26, 1.12, 0.62)
  root.add(shaftFrame)
  const shaftGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.88, 0.25), materials.teal)
  shaftGlass.position.set(2.26, 1.12, 0.62)
  root.add(shaftGlass)
  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.1, 0.42), materials.cinnabar)
  upperDeck.position.set(2.05, 2.14, 0.56)
  root.add(upperDeck)

  // Tianzi Cableway Line descending from northern plateau to eastern valley station
  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.65, 2.12, -2.05),
    new THREE.Vector3(1.55, 1.42, -1.62),
    new THREE.Vector3(3.85, 0.62, -1.15),
  ])
  root.add(new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 28, 0.024, 6, false), materials.teal))
  const valleyStation = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.26, 0.42), materials.alabaster)
  valleyStation.position.set(3.85, 0.38, -1.15)
  root.add(valleyStation)
  const stationRoof = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.48), materials.cinnabar)
  stationRoof.position.set(3.85, 0.54, -1.15)
  root.add(stationRoof)

  // Dense deterministic forest of supporting quartz-sandstone pillars framing the valley
  const rng = createSeededRng(413000)
  const pillarSpecs = [
    [-3.7, -1.5, 1.65, 0.34], [-3.2, -0.4, 1.85, 0.3], [-2.8, 0.65, 1.52, 0.26],
    [-3.9, 0.35, 1.38, 0.28], [-2.35, -1.15, 1.92, 0.27], [-0.95, 0.65, 1.48, 0.25],
    [-2.15, 1.08, 1.32, 0.24], [-3.35, 2.25, 1.22, 0.28], [-1.95, 2.55, 1.15, 0.24],
    [0.82, 0.42, 1.56, 0.27], [0.42, -0.15, 1.34, 0.24], [2.65, -0.65, 1.62, 0.31],
    [3.15, 0.25, 1.45, 0.28], [3.65, 1.58, 1.24, 0.28], [2.45, 2.18, 1.32, 0.26],
    [1.15, 2.55, 1.08, 0.24], [-0.48, 2.62, 1.18, 0.26], [-4.25, -2.25, 1.58, 0.32],
    [2.35, -2.18, 1.72, 0.3], [3.25, -2.35, 1.42, 0.28],
  ]
  for (const [px, pz, ph, pr] of pillarSpecs) {
    addSandstonePillar(px, pz, ph, pr, 0.74 + rng() * 0.14, 6)
  }

  // Golden Whip Stream Alabaster Footpath Ribbons
  const trailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.1, 0.16, 2.52),
    new THREE.Vector3(-1.4, 0.16, 1.55),
    new THREE.Vector3(0.45, 0.16, 2.02),
    new THREE.Vector3(3.6, 0.16, 1.15),
  ])
  root.add(new THREE.Mesh(new THREE.TubeGeometry(trailCurve, 34, 0.045, 6, false), materials.alabaster))

  return root
}

/* ============================================================================
 * 5. GUILIN–YANGSHUO LI RIVER KARST CORRIDOR DIORAMA
 * ========================================================================== */
function buildLiRiverDiorama(materials) {
  const root = new THREE.Group()
  root.name = 'LiRiverDiorama'
  addMuseumPlinth(root, materials)

  // Sweeping S-Bend River centerline function z = f(x) from Zhujiang Pier (NW) to Yangshuo (SE)
  const riverCenterZ = (x) => {
    const t = (x + 4.4) / 8.8 // 0..1
    return -2.05 + t * 4.15 + Math.sin(t * Math.PI * 2.15) * 0.88
  }

  // Sculpted river valley base (66 x 44 segments)
  const valleyGeo = new THREE.PlaneGeometry(11.1, 7.3, 66, 44)
  valleyGeo.rotateX(-Math.PI / 2)
  const pos = valleyGeo.getAttribute('position')
  const colors = new Float32Array(pos.count * 3)

  const colWater = new THREE.Color(PALETTE.teal)
  const colShoal = new THREE.Color('#D8D5C7')
  const colMeadow = new THREE.Color(PALETTE.sage)
  const colJade = new THREE.Color(PALETTE.karstJade)
  const tmp = new THREE.Color()

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const rz = riverCenterZ(x)
    const dist = Math.abs(z - rz)
    const riverHalfWidth = 0.44 + Math.max(0, (x + 2) * 0.03)
    const isWater = dist < riverHalfWidth && Math.abs(x) < 5.1
    const isShoal = !isWater && dist < riverHalfWidth + 0.22

    const valleySlope = Math.min(0.65, Math.max(0, (dist - riverHalfWidth) * 0.22))
    const edgeFade = Math.max(0, 1 - Math.max(0, (Math.abs(x) - 4.45) / 1.25)) * Math.max(0, 1 - Math.max(0, (Math.abs(z) - 2.8) / 1.0))
    const stepped = Math.round((0.18 + valleySlope) * 6) / 6
    const y = isWater ? 0.05 : isShoal ? 0.14 : Math.max(0.16, stepped * edgeFade)
    pos.setY(i, y)

    if (isWater) {
      tmp.copy(colWater)
    } else if (isShoal) {
      tmp.copy(colShoal)
    } else if (y > 0.42) {
      tmp.copy(colJade)
    } else {
      tmp.copy(colMeadow)
    }

    colors[i * 3] = tmp.r
    colors[i * 3 + 1] = tmp.g
    colors[i * 3 + 2] = tmp.b
  }
  valleyGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  root.add(new THREE.Mesh(valleyGeo, materials.terrainVertex))

  // Helper: Conical Sugarloaf Limestone Karst Peak (layered rounded/faceted silhouette)
  const addKarstPeak = (x, z, height, radius, mat) => {
    const g = new THREE.Group()
    g.position.set(x, 0.14, z)
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.56, radius, height * 0.62, 8), mat)
    lower.position.y = height * 0.31
    g.add(lower)
    const dome = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.58, height * 0.46, 8), mat)
    dome.position.y = height * 0.62 + height * 0.21
    g.add(dome)
    root.add(g)
  }

  // 1. Zhujiang Pier Embarkation Quay (Northwest)
  const pier = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.34), materials.alabaster)
  pier.position.set(-3.85, 0.18, -1.95)
  pier.rotation.y = -0.32
  root.add(pier)
  const pierRoof = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.22), materials.cinnabar)
  pierRoof.position.set(-3.98, 0.3, -2.08)
  pierRoof.rotation.y = -0.32
  root.add(pierRoof)

  // 2. Nine Horses Fresco Hill — Broad Sheer Layered Cliff Wall facing river bend
  const frescoCliff = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 1.65, 6), materials.karstPale)
  frescoCliff.scale.set(1.35, 1, 0.72)
  frescoCliff.position.set(-1.2, 0.96, -1.68)
  root.add(frescoCliff)
  const frescoCrown = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.36, 6), materials.deepSage)
  frescoCrown.scale.set(1.3, 1, 0.72)
  frescoCrown.position.set(-1.2, 1.94, -1.68)
  root.add(frescoCrown)

  // 3. Xingping 20-RMB Viewpoint Five-Peak Sugarloaf Cluster + Viewing Pavilion
  const twentyRmbPeaks = [
    [1.15, -0.42, 1.68, 0.56, materials.karstJade],
    [0.52, -0.78, 1.44, 0.48, materials.karstPale],
    [1.82, -0.68, 1.52, 0.52, materials.deepSage],
    [1.42, -1.25, 1.78, 0.58, materials.karstJade],
    [2.32, -0.25, 1.28, 0.44, materials.karstPale],
  ]
  for (const [kx, kz, kh, kr, mat] of twentyRmbPeaks) {
    addKarstPeak(kx, kz, kh, kr, mat)
  }

  // Xingping riverside viewpoint pavilion on opposite southern bank
  const xingpingPav = createImperialHall({
    width: 0.32,
    depth: 0.32,
    bodyHeight: 0.14,
    roofHeight: 0.16,
    materials,
    roofMat: materials.cinnabar,
  })
  xingpingPav.position.set(0.95, 0.18, 1.38)
  root.add(xingpingPav)

  // 4. Yangshuo Lakeside Guesthouse Cluster & Moon Hill Natural Limestone Arch
  const houses = [
    [3.12, 1.55, 0.34, 0.24], [3.55, 1.42, 0.3, 0.22], [3.88, 1.78, 0.32, 0.26],
    [3.38, 2.35, 0.36, 0.22], [3.85, 2.42, 0.28, 0.2],
  ]
  for (const [hx, hz, hw, hd] of houses) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(hw, 0.18, hd), materials.alabaster)
    body.position.set(hx, 0.24, hz)
    root.add(body)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(hw, hd) * 0.72, 0.12, 4), materials.roofGrey)
    roof.rotation.y = Math.PI / 4
    roof.position.set(hx, 0.38, hz)
    root.add(roof)
  }

  // Moon Hill Karst Arch on Yangshuo's southern ridge
  const moonArch = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.16, 7, 16, Math.PI), materials.karstPale)
  moonArch.position.set(2.35, 0.28, 2.55)
  moonArch.rotation.y = 0.45
  root.add(moonArch)

  // Surrounding Karst Peak Forest flanking both sides of the Li River
  const outerPeaks = [
    [-4.35, -0.45, 1.28, 0.48, materials.karstJade],
    [-3.65, 0.35, 1.46, 0.54, materials.deepSage],
    [-2.75, -2.55, 1.42, 0.56, materials.karstPale],
    [-2.55, 1.25, 1.58, 0.58, materials.karstJade],
    [-1.45, 1.65, 1.38, 0.5, materials.karstPale],
    [-0.55, 2.45, 1.54, 0.58, materials.deepSage],
    [0.12, -2.42, 1.64, 0.62, materials.karstJade],
    [2.65, -2.05, 1.52, 0.58, materials.deepSage],
    [3.85, -1.25, 1.45, 0.56, materials.karstPale],
    [4.25, -0.05, 1.22, 0.48, materials.karstJade],
    [0.65, 2.65, 1.36, 0.52, materials.karstPale],
    [-3.85, 2.15, 1.32, 0.52, materials.karstJade],
    [-4.25, -2.95, 1.18, 0.48, materials.deepSage],
  ]
  for (const [kx, kz, kh, kr, mat] of outerPeaks) {
    addKarstPeak(kx, kz, kh, kr, mat)
  }

  // 3 Miniature 4-Star River Cruise Boats + 2 Bamboo Rafts gliding along the river
  const addCruiseBoat = (x, yaw) => {
    const z = riverCenterZ(x)
    const boat = new THREE.Group()
    boat.position.set(x, 0.09, z)
    boat.rotation.y = yaw
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.14), materials.alabaster)
    hull.position.y = 0.035
    boat.add(hull)
    const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.11), materials.cinnabar)
    upperDeck.position.set(-0.02, 0.09, 0)
    boat.add(upperDeck)
    root.add(boat)
  }

  addCruiseBoat(-2.85, -0.58)
  addCruiseBoat(-0.35, -0.25)
  addCruiseBoat(2.15, -0.45)

  // Bamboo raft accents near Xingping bend
  for (const rx of [0.85, 1.28]) {
    const raft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.08), materials.loess)
    raft.position.set(rx, 0.08, riverCenterZ(rx) + 0.12)
    raft.rotation.y = -0.35
    root.add(raft)
  }

  return root
}

/* ============================================================================
 * THREE.GROUP -> GLTF-TRANSFORM DOCUMENT (BINARY .GLB) EXPORTER
 * Merges static meshes by material for ultra-low draw calls & clean Meshopt compression.
 * ========================================================================== */
function mergeGeometries(geometries) {
  let totalVertices = 0
  let hasColor = false
  let hasUv = true

  for (const g of geometries) {
    totalVertices += g.getAttribute('position').count
    if (g.getAttribute('color')) hasColor = true
    if (!g.getAttribute('uv')) hasUv = false
  }

  const positions = new Float32Array(totalVertices * 3)
  const normals = new Float32Array(totalVertices * 3)
  const uvs = hasUv ? new Float32Array(totalVertices * 2) : null
  const colors = hasColor ? new Float32Array(totalVertices * 3) : null

  let offset = 0
  for (const g of geometries) {
    const pos = g.getAttribute('position')
    const norm = g.getAttribute('normal')
    const uv = g.getAttribute('uv')
    const col = g.getAttribute('color')
    const count = pos.count

    for (let i = 0; i < count; i++) {
      const dst3 = (offset + i) * 3
      positions[dst3] = pos.getX(i)
      positions[dst3 + 1] = pos.getY(i)
      positions[dst3 + 2] = pos.getZ(i)

      normals[dst3] = norm ? norm.getX(i) : 0
      normals[dst3 + 1] = norm ? norm.getY(i) : 1
      normals[dst3 + 2] = norm ? norm.getZ(i) : 0

      if (uvs && uv) {
        const dst2 = (offset + i) * 2
        uvs[dst2] = uv.getX(i)
        uvs[dst2 + 1] = uv.getY(i)
      }

      if (colors) {
        colors[dst3] = col ? col.getX(i) : 1
        colors[dst3 + 1] = col ? col.getY(i) : 1
        colors[dst3 + 2] = col ? col.getZ(i) : 1
      }
    }
    offset += count
  }

  return { positions, normals, uvs, colors, triangleCount: Math.floor(totalVertices / 3) }
}

async function exportThreeGroupToGlb(threeRoot, outputPath, travertinePngBuffer) {
  threeRoot.updateMatrixWorld(true)

  // Group meshes by material instance to minimize WebGL draw calls
  const buckets = new Map()
  threeRoot.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry || !obj.material) return
    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material
    let geom = obj.geometry.clone()
    geom.applyMatrix4(obj.matrixWorld)

    // Convert to non-indexed + fresh flat face normals so faceted museum planes stay crisp
    if (geom.index) {
      const nonIndexed = geom.toNonIndexed()
      geom.dispose()
      geom = nonIndexed
    }
    geom.computeVertexNormals()

    if (!buckets.has(mat)) {
      buckets.set(mat, [])
    }
    buckets.get(mat).push(geom)
  })

  const doc = new Document()
  const buffer = doc.createBuffer()
  const scene = doc.createScene(threeRoot.name || 'DioramaScene')
  const rootNode = doc.createNode(threeRoot.name || 'DioramaRoot')
  scene.addChild(rootNode)

  const travertineTexture = doc
    .createTexture('MuseumTravertineGrain')
    .setImage(new Uint8Array(travertinePngBuffer))
    .setMimeType('image/png')

  let totalTriangles = 0
  let bucketIdx = 0

  for (const [threeMat, geoms] of buckets.entries()) {
    const merged = mergeGeometries(geoms)
    for (const g of geoms) g.dispose()
    totalTriangles += merged.triangleCount

    const gltfMat = doc
      .createMaterial(`Mat_${bucketIdx}`)
      .setBaseColorFactor([threeMat.color.r, threeMat.color.g, threeMat.color.b, threeMat.opacity ?? 1])
      .setRoughnessFactor(threeMat.roughness ?? 0.85)
      .setMetallicFactor(threeMat.metalness ?? 0.02)
      .setDoubleSided(false)

    if (threeMat.userData?.useTravertine) {
      gltfMat.setBaseColorTexture(travertineTexture)
    }

    const posAcc = doc.createAccessor(`pos_${bucketIdx}`).setType('VEC3').setArray(merged.positions).setBuffer(buffer)
    const normAcc = doc.createAccessor(`norm_${bucketIdx}`).setType('VEC3').setArray(merged.normals).setBuffer(buffer)

    const prim = doc
      .createPrimitive()
      .setAttribute('POSITION', posAcc)
      .setAttribute('NORMAL', normAcc)
      .setMaterial(gltfMat)

    if (merged.uvs) {
      const uvAcc = doc.createAccessor(`uv_${bucketIdx}`).setType('VEC2').setArray(merged.uvs).setBuffer(buffer)
      prim.setAttribute('TEXCOORD_0', uvAcc)
    }
    if (merged.colors) {
      const colAcc = doc.createAccessor(`col_${bucketIdx}`).setType('VEC3').setArray(merged.colors).setBuffer(buffer)
      prim.setAttribute('COLOR_0', colAcc)
    }

    const mesh = doc.createMesh(`Mesh_${bucketIdx}`).addPrimitive(prim)
    const node = doc.createNode(`Part_${bucketIdx}`).setMesh(mesh)
    rootNode.addChild(node)
    bucketIdx++
  }

  const io = new NodeIO()
  await io.write(outputPath, doc)
  const stat = await fs.stat(outputPath)
  return { bytes: stat.size, triangles: totalTriangles, drawCalls: bucketIdx }
}

async function main() {
  await fs.mkdir(RAW_DIR, { recursive: true })
  const travertinePng = await createTravertineTexturePng()

  const builders = [
    { id: 'china-macro', build: buildChinaMacroDiorama },
    { id: 'forbidden-city', build: buildForbiddenCityDiorama },
    { id: 'terracotta-army', build: buildTerracottaArmyDiorama },
    { id: 'zhangjiajie', build: buildZhangjiajieDiorama },
    { id: 'li-river', build: buildLiRiverDiorama },
  ]

  console.log('Generating 5 raw museum diorama .glb models into assets-raw/ ...\n')
  for (const item of builders) {
    const materials = createSharedMaterials()
    const group = item.build(materials)
    const outFile = path.join(RAW_DIR, `${item.id}.glb`)
    const stats = await exportThreeGroupToGlb(group, outFile, travertinePng)
    for (const m of Object.values(materials)) m.dispose()
    console.log(
      `  ✓ assets-raw/${item.id}.glb — ${(stats.bytes / 1024).toFixed(1)} KB · ${stats.triangles.toLocaleString()} tris · ${stats.drawCalls} draw calls`,
    )
  }
  console.log('\nRaw diorama generation complete.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
