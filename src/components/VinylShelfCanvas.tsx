import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AlbumItem } from '../types/album';
import {
  createAlbumCoverTexture,
  createVinylLabelTexture,
  createWoodTexture,
} from '../utils/coverTexture';

interface VinylShelfCanvasProps {
  albums: AlbumItem[];
  matchingIds: Set<string>;
  selectedAlbumId: string | null;
  isPlaying: boolean;
  resetSignal: number;
  onSelectAlbum: (albumId: string | null) => void;
}

interface AlbumRig {
  album: AlbumItem;
  root: THREE.Group;
  sleeve: THREE.Mesh;
  discGroup: THREE.Group;
  basePos: THREE.Vector3;
  hitTarget: THREE.Mesh;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 0.45, 7.2);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.1, 0);

export function VinylShelfCanvas({
  albums,
  matchingIds,
  selectedAlbumId,
  isPlaying,
  resetSignal,
  onSelectAlbum,
}: VinylShelfCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredAlbum, setHoveredAlbum] = useState<{
    album: AlbumItem;
    x: number;
    y: number;
  } | null>(null);

  // Refs synced to animation loop so the WebGL scene never restarts on UI state changes
  const selectedIdRef = useRef<string | null>(selectedAlbumId);
  const matchingIdsRef = useRef<Set<string>>(matchingIds);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const onSelectRef = useRef(onSelectAlbum);
  const cameraGoalRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: DEFAULT_CAMERA_POS.clone(),
    target: DEFAULT_TARGET.clone(),
  });

  useEffect(() => {
    selectedIdRef.current = selectedAlbumId;
  }, [selectedAlbumId]);

  useEffect(() => {
    matchingIdsRef.current = matchingIds;
  }, [matchingIds]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    onSelectRef.current = onSelectAlbum;
  }, [onSelectAlbum]);

  useEffect(() => {
    if (resetSignal > 0) {
      cameraGoalRef.current = {
        active: true,
        pos: DEFAULT_CAMERA_POS.clone(),
        target: DEFAULT_TARGET.clone(),
      };
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0e0d12');
    scene.fog = new THREE.Fog('#0e0d12', 11, 22);

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.copy(DEFAULT_CAMERA_POS);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.copy(DEFAULT_TARGET);
    controls.minDistance = 3.5;
    controls.maxDistance = 11.5;
    controls.minPolarAngle = Math.PI * 0.24;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minAzimuthAngle = -Math.PI * 0.35;
    controls.maxAzimuthAngle = Math.PI * 0.35;

    // Cancel auto-camera lerp as soon as the user grabs the scene
    const handleControlStart = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight('#f4efe6', 0.68);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff4e0', 1.9);
    keyLight.position.set(4.5, 6.5, 6.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#60a5fa', 0.65);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight('#f59e0b', 0.55, 14);
    warmFill.position.set(0, -1.2, 4.2);
    scene.add(warmFill);

    // Disposables tracker
    const textures: THREE.Texture[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // Floor plane
    const floorGeo = new THREE.PlaneGeometry(32, 32);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#121118',
      roughness: 0.85,
      metalness: 0.1,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.28;
    floor.receiveShadow = true;
    scene.add(floor);
    geometries.push(floorGeo);
    materials.push(floorMat);

    // Build 2-Tier Walnut & Steel Display Shelf
    const woodTex = createWoodTexture();
    textures.push(woodTex);

    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.62,
      metalness: 0.06,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: '#1b1b22',
      roughness: 0.42,
      metalness: 0.72,
    });
    materials.push(woodMat, metalMat);

    const shelfGroup = new THREE.Group();
    const plankGeo = new THREE.BoxGeometry(8.6, 0.16, 1.35);
    const sideGeo = new THREE.BoxGeometry(0.14, 4.5, 1.28);
    const railGeo = new THREE.BoxGeometry(8.5, 0.05, 0.05);
    geometries.push(plankGeo, sideGeo, railGeo);

    // Top, middle, bottom planks
    const plankHeights = [0.22, -1.96, 2.38];
    plankHeights.forEach((py) => {
      const plank = new THREE.Mesh(plankGeo, woodMat);
      plank.position.set(0, py, -0.15);
      plank.castShadow = true;
      plank.receiveShadow = true;
      shelfGroup.add(plank);
    });

    // Left & right steel uprights
    [-4.24, 4.24].forEach((sx) => {
      const side = new THREE.Mesh(sideGeo, metalMat);
      side.position.set(sx, 0.21, -0.15);
      side.castShadow = true;
      side.receiveShadow = true;
      shelfGroup.add(side);
    });

    // Back support rails behind records
    [0.95, -1.25].forEach((ry) => {
      const rail = new THREE.Mesh(railGeo, metalMat);
      rail.position.set(0, ry, -0.68);
      shelfGroup.add(rail);
    });

    scene.add(shelfGroup);

    // Shared album & vinyl geometries
    const sleeveGeo = new THREE.BoxGeometry(1.48, 1.48, 0.056);
    const discGeo = new THREE.CylinderGeometry(0.66, 0.66, 0.014, 48);
    const grooveGeo = new THREE.RingGeometry(0.32, 0.58, 48);
    const labelGeo = new THREE.CircleGeometry(0.24, 36);
    const spindleGeo = new THREE.CircleGeometry(0.032, 18);
    geometries.push(sleeveGeo, discGeo, grooveGeo, labelGeo, spindleGeo);

    const vinylMat = new THREE.MeshStandardMaterial({
      color: '#101014',
      roughness: 0.26,
      metalness: 0.35,
    });
    const grooveMat = new THREE.MeshStandardMaterial({
      color: '#1f1f26',
      roughness: 0.22,
      metalness: 0.55,
      side: THREE.DoubleSide,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      color: '#18181f',
      roughness: 0.7,
    });
    const spindleMat = new THREE.MeshBasicMaterial({ color: '#09090b' });
    materials.push(vinylMat, grooveMat, spineMat, spindleMat);

    // Build interactive album rigs (2 rows x 4 columns)
    const rigs: AlbumRig[] = [];
    const hitTargets: THREE.Mesh[] = [];

    albums.forEach((album, index) => {
      const row = Math.floor(index / 4); // 0 = top row, 1 = bottom row
      const col = index % 4;
      const basePos = new THREE.Vector3(
        (col - 1.5) * 1.96,
        row === 0 ? 1.08 : -1.1,
        -0.12
      );

      const root = new THREE.Group();
      root.position.copy(basePos);

      const coverTex = createAlbumCoverTexture(album);
      const labelTex = createVinylLabelTexture(album);
      textures.push(coverTex, labelTex);

      const frontMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.45,
        metalness: 0.05,
      });
      const accentEdgeMat = new THREE.MeshStandardMaterial({
        color: album.accentColor,
        roughness: 0.5,
      });
      const labelMat = new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.35,
      });
      materials.push(frontMat, accentEdgeMat, labelMat);

      // BoxGeometry material order: +X, -X, +Y, -Y, +Z (front), -Z (back)
      const sleeveMaterials = [
        spineMat,
        accentEdgeMat,
        spineMat,
        spineMat,
        frontMat,
        spineMat,
      ];

      const sleeve = new THREE.Mesh(sleeveGeo, sleeveMaterials);
      sleeve.castShadow = true;
      sleeve.receiveShadow = true;
      sleeve.userData = { albumId: album.id };
      root.add(sleeve);

      // Vinyl disc inside sleeve
      const discGroup = new THREE.Group();
      discGroup.position.set(0, 0, -0.004);

      const disc = new THREE.Mesh(discGeo, vinylMat);
      disc.rotation.x = Math.PI / 2;
      disc.castShadow = true;
      discGroup.add(disc);

      const grooves = new THREE.Mesh(grooveGeo, grooveMat);
      grooves.position.z = 0.0085;
      discGroup.add(grooves);

      const labelFront = new THREE.Mesh(labelGeo, labelMat);
      labelFront.position.z = 0.0095;
      discGroup.add(labelFront);

      const spindle = new THREE.Mesh(spindleGeo, spindleMat);
      spindle.position.z = 0.011;
      discGroup.add(spindle);

      root.add(discGroup);
      scene.add(root);

      rigs.push({
        album,
        root,
        sleeve,
        discGroup,
        basePos,
        hitTarget: sleeve,
      });
      hitTargets.push(sleeve);
    });

    // Raycasting state
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredId: string | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (event: PointerEvent) => {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(hitTargets, false);

      if (intersects.length > 0) {
        const hitId = intersects[0].object.userData.albumId as string;
        hoveredId = hitId;
        renderer.domElement.style.cursor = 'pointer';
        const rig = rigs.find((r) => r.album.id === hitId);
        if (rig) {
          setHoveredAlbum({
            album: rig.album,
            x: event.clientX,
            y: event.clientY,
          });
        }
      } else {
        if (hoveredId !== null) {
          hoveredId = null;
          renderer.domElement.style.cursor = 'grab';
          setHoveredAlbum(null);
        }
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerDownPos = { x: event.clientX, y: event.clientY };
    };

    const handlePointerUp = (event: PointerEvent) => {
      const moved = Math.hypot(
        event.clientX - pointerDownPos.x,
        event.clientY - pointerDownPos.y
      );
      // Ignore orbit drags
      if (moved > 6) return;

      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(hitTargets, false);

      if (intersects.length > 0) {
        const hitId = intersects[0].object.userData.albumId as string;
        onSelectRef.current(hitId === selectedIdRef.current ? null : hitId);
      } else if (selectedIdRef.current !== null) {
        onSelectRef.current(null);
      }
    };

    const handlePointerLeave = () => {
      hoveredId = null;
      setHoveredAlbum(null);
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const lerpAlpha = 1 - Math.exp(-8 * delta);

      const currentSelectedId = selectedIdRef.current;
      const activeMatches = matchingIdsRef.current;
      const spinning = isPlayingRef.current;

      rigs.forEach((rig) => {
        const isSelected = rig.album.id === currentSelectedId;
        const isHovered = rig.album.id === hoveredId;
        const isMatch = activeMatches.has(rig.album.id);

        // Target position
        const targetZ = isSelected
          ? rig.basePos.z + 1.15
          : isHovered
          ? rig.basePos.z + 0.34
          : isMatch
          ? rig.basePos.z
          : rig.basePos.z - 0.28;

        const targetY = isSelected
          ? rig.basePos.y + 0.14
          : isHovered
          ? rig.basePos.y + 0.04
          : rig.basePos.y;

        const targetX = isSelected ? rig.basePos.x - 0.12 : rig.basePos.x;

        rig.root.position.x = THREE.MathUtils.lerp(rig.root.position.x, targetX, lerpAlpha);
        rig.root.position.y = THREE.MathUtils.lerp(rig.root.position.y, targetY, lerpAlpha);
        rig.root.position.z = THREE.MathUtils.lerp(rig.root.position.z, targetZ, lerpAlpha);

        // Subtle showcase tilt & scale
        const targetRotY = isSelected ? -0.14 : isHovered ? 0.08 : 0;
        const targetRotX = isSelected ? -0.05 : -0.08;
        rig.root.rotation.y = THREE.MathUtils.lerp(rig.root.rotation.y, targetRotY, lerpAlpha);
        rig.root.rotation.x = THREE.MathUtils.lerp(rig.root.rotation.x, targetRotX, lerpAlpha);

        const targetScale = isMatch || isSelected ? 1 : 0.9;
        rig.root.scale.setScalar(
          THREE.MathUtils.lerp(rig.root.scale.x, targetScale, lerpAlpha)
        );

        // Slide vinyl record out when selected
        const targetDiscX = isSelected ? 0.56 : 0;
        rig.discGroup.position.x = THREE.MathUtils.lerp(
          rig.discGroup.position.x,
          targetDiscX,
          lerpAlpha
        );

        // Spin vinyl while playing
        if (isSelected && spinning) {
          rig.discGroup.rotation.z -= delta * 2.4;
        }
      });

      // Smooth camera reset animation
      if (cameraGoalRef.current.active) {
        camera.position.lerp(cameraGoalRef.current.pos, lerpAlpha);
        controls.target.lerp(cameraGoalRef.current.target, lerpAlpha);
        if (
          camera.position.distanceTo(cameraGoalRef.current.pos) < 0.03 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.03
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);

      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [albums]);

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      {/* Floating hover badge */}
      {hoveredAlbum && hoveredAlbum.album.id !== selectedAlbumId && (
        <div
          className="pointer-events-none fixed z-20 -translate-x-1/2 -translate-y-full rounded-xl border border-white/15 bg-zinc-950/85 px-3 py-2 shadow-xl backdrop-blur-md"
          style={{
            left: hoveredAlbum.x,
            top: hoveredAlbum.y - 16,
          }}
        >
          <p className="text-xs font-semibold text-white">{hoveredAlbum.album.title}</p>
          <p className="text-[11px] text-zinc-400">
            {hoveredAlbum.album.artist} • {hoveredAlbum.album.year}
          </p>
        </div>
      )}
    </div>
  );
}
