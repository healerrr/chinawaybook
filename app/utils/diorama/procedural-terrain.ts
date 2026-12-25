import type * as ThreeNamespace from 'three'

function sampleElevation(x: number, z: number): { height: number; isRiver: boolean } {
  // Subtle museum relief terrain representing Northern plateau, Loess highlands, and Southern karst basin
  const northRidge = Math.exp(-((x - 1.8) ** 2 / 7.5 + (z + 2.3) ** 2 / 2.2)) * 1.15
  const loessHighland = Math.exp(-((x + 2.4) ** 2 / 6.5 + (z + 0.3) ** 2 / 4.2)) * 1.45
  const centralBasin = Math.exp(-((x - 0.5) ** 2 / 8 + (z - 0.4) ** 2 / 5)) * 0.35

  // Karst hill cluster in southern quadrant
  const karst1 = Math.exp(-((x - 0.1) ** 2 / 0.55 + (z - 1.7) ** 2 / 0.55)) * 1.25
  const karst2 = Math.exp(-((x - 1.05) ** 2 / 0.45 + (z - 2.15) ** 2 / 0.45)) * 1.05
  const karst3 = Math.exp(-((x + 0.55) ** 2 / 0.5 + (z - 2.35) ** 2 / 0.5)) * 0.95
  const karst4 = Math.exp(-((x - 1.7) ** 2 / 0.65 + (z - 1.45) ** 2 / 0.65)) * 0.85

  // Subtle low-poly contour undulation
  const ripple = Math.sin(x * 0.95) * Math.cos(z * 0.85) * 0.12

  // Winding Li River / southern waterway channel
  const riverCenterZ = 1.95 + Math.sin(x * 0.68) * 0.48
  const riverDist = Math.abs(z - riverCenterZ)
  const isRiver = x > -2.6 && x < 3.6 && riverDist < 0.34

  let rawHeight = 0.28 + northRidge + loessHighland + centralBasin + karst1 + karst2 + karst3 + karst4 + ripple

  // Taper edges smoothly toward the gallery plinth rim
  const edgeFadeX = Math.max(0, 1 - Math.max(0, (Math.abs(x) - 4.3) / 1.4))
  const edgeFadeZ = Math.max(0, 1 - Math.max(0, (Math.abs(z) - 2.8) / 1.1))
  rawHeight *= edgeFadeX * edgeFadeZ

  // Terraced architectural contour stepping
  const stepped = Math.round(rawHeight * 5.5) / 5.5
  const height = isRiver ? 0.08 : Math.max(0.12, stepped)

  return { height, isRiver }
}

export function createProceduralChinaDiorama(THREE: typeof ThreeNamespace): ThreeNamespace.Group {
  const root = new THREE.Group()
  root.name = 'ChinaMuseumDioramaDemo'

  // 1. Limestone Gallery Plinth Base
  const plinthMat = new THREE.MeshStandardMaterial({
    color: '#E6E0D4',
    roughness: 0.92,
    metalness: 0.02,
  })
  const plinthRimMat = new THREE.MeshStandardMaterial({
    color: '#D7CFC0',
    roughness: 0.88,
    metalness: 0.04,
  })

  const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.56, 8.0), plinthMat)
  plinthBase.position.y = -0.34
  plinthBase.receiveShadow = true
  root.add(plinthBase)

  const plinthBorder = new THREE.Mesh(new THREE.BoxGeometry(12.1, 0.16, 8.3), plinthRimMat)
  plinthBorder.position.y = -0.58
  plinthBorder.receiveShadow = true
  root.add(plinthBorder)

  // 2. Low-Poly Terraced Relief Terrain
  const terrainGeo = new THREE.PlaneGeometry(11.1, 7.3, 46, 32)
  terrainGeo.rotateX(-Math.PI / 2)

  const posAttr = terrainGeo.getAttribute('position')
  if (posAttr) {
    const colors = new Float32Array(posAttr.count * 3)

    const colPlaster = new THREE.Color('#EFECE4')
    const colSage = new THREE.Color('#C8D1C4')
    const colLoess = new THREE.Color('#D8C3A0')
    const colPeak = new THREE.Color('#B4BEB1')
    const colRiver = new THREE.Color('#2D5B6B')
    const tmpColor = new THREE.Color()

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i)
      const z = posAttr.getZ(i)
      const { height, isRiver } = sampleElevation(x, z)
      posAttr.setY(i, height)

      if (isRiver) {
        tmpColor.copy(colRiver)
      } else if (x < -0.6 && height > 0.65) {
        tmpColor.copy(colLoess)
      } else if (height > 1.05) {
        tmpColor.copy(colPeak)
      } else if (height > 0.42) {
        tmpColor.copy(colSage)
      } else {
        tmpColor.copy(colPlaster)
      }

      colors[i * 3] = tmpColor.r
      colors[i * 3 + 1] = tmpColor.g
      colors[i * 3 + 2] = tmpColor.b
    }

    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    terrainGeo.computeVertexNormals()
  }

  const terrainMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.9,
    metalness: 0.02,
  })

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat)
  terrainMesh.castShadow = true
  terrainMesh.receiveShadow = true
  root.add(terrainMesh)

  // 3. Cartographic High-Speed Rail Arc (Beijing -> Xi'an -> Guilin)
  const railCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.2, 0.96, -1.85),
    new THREE.Vector3(0.35, 1.55, -1.15),
    new THREE.Vector3(-1.75, 1.16, -0.35),
    new THREE.Vector3(-0.75, 1.48, 0.95),
    new THREE.Vector3(0.55, 0.95, 1.95),
  ])
  const railGeo = new THREE.TubeGeometry(railCurve, 56, 0.045, 8, false)
  const railMat = new THREE.MeshStandardMaterial({
    color: '#2D5B6B',
    roughness: 0.55,
    metalness: 0.12,
  })
  const railMesh = new THREE.Mesh(railGeo, railMat)
  railMesh.castShadow = true
  root.add(railMesh)

  // 4. Stylized Cinnabar & Alabaster Architectural Landmarks
  const cinnabarMat = new THREE.MeshStandardMaterial({
    color: '#B83B2A',
    roughness: 0.62,
    metalness: 0.06,
    flatShading: true,
  })
  const alabasterMat = new THREE.MeshStandardMaterial({
    color: '#FAF8F3',
    roughness: 0.85,
    metalness: 0.02,
    flatShading: true,
  })
  const tealMarkerMat = new THREE.MeshStandardMaterial({
    color: '#2D5B6B',
    roughness: 0.6,
    metalness: 0.08,
    flatShading: true,
  })

  // Landmark 1: Beijing · Forbidden City Pavilion (Northern Axis)
  const beijingGroup = new THREE.Group()
  beijingGroup.position.set(2.2, 0.78, -1.85)
  const bjBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.72), alabasterMat)
  bjBase.castShadow = true
  const bjHall = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.46), cinnabarMat)
  bjHall.position.y = 0.21
  bjHall.castShadow = true
  const bjRoof = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.28, 4), cinnabarMat)
  bjRoof.position.y = 0.46
  bjRoof.rotation.y = Math.PI / 4
  bjRoof.castShadow = true
  beijingGroup.add(bjBase, bjHall, bjRoof)
  root.add(beijingGroup)

  // Landmark 2: Xi'an · Terracotta Army Vault (Western Loess Plateau)
  const xianGroup = new THREE.Group()
  xianGroup.position.set(-1.75, 0.96, -0.35)
  const xaTerrace = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.16, 0.68), alabasterMat)
  xaTerrace.castShadow = true
  const xaVault = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.78, 6, 1, false, 0, Math.PI),
    cinnabarMat,
  )
  xaVault.rotation.z = Math.PI / 2
  xaVault.rotation.y = Math.PI / 2
  xaVault.position.y = 0.08
  xaVault.castShadow = true
  xianGroup.add(xaTerrace, xaVault)
  root.add(xianGroup)

  // Landmark 3: Guilin · Li River Karst Spires (Southern Waterway)
  const guilinGroup = new THREE.Group()
  guilinGroup.position.set(0.55, 0.66, 1.95)
  const karstConeA = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.85, 6), tealMarkerMat)
  karstConeA.position.set(-0.26, 0.34, -0.14)
  karstConeA.castShadow = true
  const karstConeB = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 6), alabasterMat)
  karstConeB.position.set(0.24, 0.24, 0.12)
  karstConeB.castShadow = true
  const guilinBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), cinnabarMat)
  guilinBeacon.position.set(0, 0.62, 0)
  guilinBeacon.castShadow = true
  guilinGroup.add(karstConeA, karstConeB, guilinBeacon)
  root.add(guilinGroup)

  return root
}
