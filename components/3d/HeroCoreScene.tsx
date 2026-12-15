"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { ZYNOR_Z_CONTOURS } from "./zynorLogoContours";

interface QuantumCoreProps {
  isDark: boolean;
  isMobile: boolean;
  isHovered: boolean;
  scrollProgress: React.MutableRefObject<number>;
}

const DOMAIN_NODES = [
  { label: "AI & Data", orbitIndex: 0, phase: 0.35, color: "#22D3EE", latOffset: 0.12 },
  { label: "Cloud", orbitIndex: 1, phase: 1.55, color: "#E2E8F0", latOffset: -0.1 },
  { label: "Security", orbitIndex: 2, phase: 2.65, color: "#8B5CF6", latOffset: 0.14 },
  { label: "Engineering", orbitIndex: 0, phase: 3.55, color: "#22D3EE", latOffset: -0.14 },
  { label: "SaaS", orbitIndex: 1, phase: 4.75, color: "#38BDF8", latOffset: 0.1 },
  { label: "Future Tech", orbitIndex: 2, phase: 5.75, color: "#A78BFA", latOffset: -0.12 },
] as const;

interface OrbitConfig {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  ringColor: string;
  pulseColor: string;
  tubeRadius: number;
  hasTicks?: boolean;
}

const ORBIT_CONFIGS: OrbitConfig[] = [
  {
    radius: 2.02,
    tilt: [1.14, 0.3, 0.16],
    speed: 0.22,
    ringColor: "#22D3EE",
    pulseColor: "#E0F9FF",
    tubeRadius: 0.0085,
  },
  {
    radius: 2.42,
    tilt: [-0.84, 0.56, -0.24],
    speed: -0.16,
    ringColor: "#CBD5E1",
    pulseColor: "#22D3EE",
    tubeRadius: 0.0075,
    hasTicks: true,
  },
  {
    radius: 2.82,
    tilt: [0.62, -0.74, 0.34],
    speed: 0.13,
    ringColor: "#8B5CF6",
    pulseColor: "#C4B5FD",
    tubeRadius: 0.008,
  },
];

/** Sample a closed 2D polyline uniformly by arc length t in [0, 1) */
interface TrackSampler {
  pts: [number, number][];
  cumLen: number[];
  totalLen: number;
}

function createTrackSampler(pts: [number, number][]): TrackSampler {
  const cumLen = [0];
  let total = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    total += Math.hypot(b[0] - a[0], b[1] - a[1]);
    cumLen.push(total);
  }
  return { pts, cumLen, totalLen: Math.max(total, 1e-4) };
}

function sampleTrack(sampler: TrackSampler, u: number, out: THREE.Vector3, z: number) {
  const target = (((u % 1) + 1) % 1) * sampler.totalLen;
  const { pts, cumLen } = sampler;
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cumLen[mid] <= target) lo = mid;
    else hi = mid - 1;
  }
  const segLen = Math.max(cumLen[lo + 1] - cumLen[lo], 1e-6);
  const f = (target - cumLen[lo]) / segLen;
  const a = pts[lo];
  const b = pts[(lo + 1) % pts.length];
  out.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, z);
}

/**
 * Precision-engineered 3D Architectural ZYNOR Emblem
 * Matte dark obsidian/carbon glass body + crisp white/cyan/violet rim traces
 * + kinetic light pulses traveling along the twin parallel tracks
 */
function ZynorEmblem3D({
  isDark,
  hoverRef,
}: {
  isDark: boolean;
  hoverRef: React.MutableRefObject<number>;
}) {
  const DEPTH = 0.24;
  const BEVEL_THICKNESS = 0.036;
  const BEVEL_SIZE = 0.022;
  const FRONT_Z = DEPTH / 2 + BEVEL_THICKNESS + 0.005;

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(isDark ? "#0A1020" : "#111827"),
        metalness: 0.82,
        roughness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
        sheen: 0.7,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color("#22D3EE"),
        emissive: new THREE.Color("#102542"),
        emissiveIntensity: 0.18,
      }),
    [isDark]
  );

  const outerRimMatRef = useRef<THREE.LineBasicMaterial>(null);
  const innerRimMatRef = useRef<THREE.LineBasicMaterial>(null);
  const trackPulseGroupRef = useRef<THREE.Group>(null);
  const pulsePhaseRef = useRef(0);
  const scratchVec = useMemo(() => new THREE.Vector3(), []);

  // Build extruded geometries + crisp front/back hairline rim traces + track samplers
  const built = useMemo(() => {
    const geometries: THREE.ExtrudeGeometry[] = [];
    const outerLines: THREE.LineLoop[] = [];
    const innerLines: THREE.LineLoop[] = [];
    const samplers: TrackSampler[] = [];

    const outerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#E0F7FF"),
      transparent: true,
      opacity: 0.78,
    });
    const innerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#22D3EE"),
      transparent: true,
      opacity: 0.56,
    });

    const makeLoopGeo = (pts: [number, number][], z: number) => {
      const positions = new Float32Array(pts.length * 3);
      for (let i = 0; i < pts.length; i++) {
        positions[i * 3] = pts[i][0];
        positions[i * 3 + 1] = pts[i][1];
        positions[i * 3 + 2] = z;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      return g;
    };

    ZYNOR_Z_CONTOURS.forEach((contour) => {
      const shape = new THREE.Shape();
      contour.outer.forEach(([x, y], idx) => {
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
      shape.closePath();

      contour.holes.forEach((holePts) => {
        const hole = new THREE.Path();
        holePts.forEach(([x, y], idx) => {
          if (idx === 0) hole.moveTo(x, y);
          else hole.lineTo(x, y);
        });
        hole.closePath();
        shape.holes.push(hole);

        // Inner parallel track rim lines (front + back)
        innerLines.push(new THREE.LineLoop(makeLoopGeo(holePts, FRONT_Z), innerMat));
        innerLines.push(new THREE.LineLoop(makeLoopGeo(holePts, -FRONT_Z), innerMat));
      });

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: DEPTH,
        bevelEnabled: true,
        bevelThickness: BEVEL_THICKNESS,
        bevelSize: BEVEL_SIZE,
        bevelOffset: 0,
        bevelSegments: 5,
        curveSegments: 16,
      });
      geo.translate(0, 0, -DEPTH / 2);
      geo.computeVertexNormals();
      geometries.push(geo);

      // Crisp outer rim traces (front + back)
      outerLines.push(new THREE.LineLoop(makeLoopGeo(contour.outer, FRONT_Z), outerMat));
      outerLines.push(new THREE.LineLoop(makeLoopGeo(contour.outer, -FRONT_Z), outerMat));

      // Sampler for signal pulses tracing this piece's parallel track contour
      samplers.push(createTrackSampler(contour.outer));
    });

    return { geometries, outerLines, innerLines, outerMat, innerMat, samplers };
  }, [FRONT_Z]);

  useEffect(() => {
    outerRimMatRef.current = built.outerMat;
    innerRimMatRef.current = built.innerMat;
    return () => {
      built.geometries.forEach((g) => g.dispose());
      built.outerLines.forEach((l) => l.geometry.dispose());
      built.innerLines.forEach((l) => l.geometry.dispose());
      built.outerMat.dispose();
      built.innerMat.dispose();
    };
  }, [built]);

  useEffect(() => {
    return () => {
      obsidianMat.dispose();
    };
  }, [obsidianMat]);

  // 2 signal pulses per contour piece (front + opposite phase on back/front) = 8 crisp light pulses tracing the Z
  const trackPulses = useMemo(
    () => [
      { piece: 0, offset: 0.0, speed: 0.19, zSign: 1, color: "#FFFFFF" },
      { piece: 0, offset: 0.52, speed: 0.19, zSign: -1, color: "#22D3EE" },
      { piece: 1, offset: 0.22, speed: -0.23, zSign: 1, color: "#22D3EE" },
      { piece: 1, offset: 0.72, speed: -0.23, zSign: -1, color: "#A78BFA" },
      { piece: 2, offset: 0.14, speed: 0.23, zSign: 1, color: "#22D3EE" },
      { piece: 2, offset: 0.64, speed: 0.23, zSign: -1, color: "#A78BFA" },
      { piece: 3, offset: 0.36, speed: -0.19, zSign: 1, color: "#FFFFFF" },
      { piece: 3, offset: 0.86, speed: -0.19, zSign: -1, color: "#22D3EE" },
    ],
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const h = hoverRef.current;

    // Smoothly accelerate Z-track signal pulses on hover
    pulsePhaseRef.current += dt * (1 + h * 1.1);
    const t = pulsePhaseRef.current;

    obsidianMat.emissiveIntensity = THREE.MathUtils.lerp(0.14, 0.44, h);
    obsidianMat.clearcoatRoughness = THREE.MathUtils.lerp(0.1, 0.03, h);
    if (outerRimMatRef.current) {
      outerRimMatRef.current.opacity = THREE.MathUtils.lerp(isDark ? 0.72 : 0.62, 1.0, h);
    }
    if (innerRimMatRef.current) {
      innerRimMatRef.current.opacity = THREE.MathUtils.lerp(isDark ? 0.5 : 0.42, 0.92, h);
    }

    if (trackPulseGroupRef.current) {
      const children = trackPulseGroupRef.current.children;
      trackPulses.forEach((cfg, idx) => {
        const mesh = children[idx];
        const sampler = built.samplers[cfg.piece];
        if (!mesh || !sampler) return;
        const u = t * cfg.speed + cfg.offset;
        sampleTrack(sampler, u, scratchVec, cfg.zSign * (FRONT_Z + 0.012));
        mesh.position.copy(scratchVec);
        const s = 0.85 + h * 0.35;
        mesh.scale.setScalar(s);
      });
    }
  });

  return (
    <group scale={0.94}>
      {/* Extruded 3D Obsidian / Carbon-Glass ZYNOR Emblem Pieces (1 shared physical material) */}
      {built.geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo} material={obsidianMat} />
      ))}

      {/* Crisp Luminous Front & Back Outer Rim Lines */}
      {built.outerLines.map((lineObj, idx) => (
        <primitive key={`outer-${idx}`} object={lineObj} />
      ))}

      {/* Subtle Electric Cyan Inner Parallel Track Highlights */}
      {built.innerLines.map((lineObj, idx) => (
        <primitive key={`inner-${idx}`} object={lineObj} />
      ))}

      {/* Subtle Central Ambient Specular Core Halo inside the Z Diagonal Cross-Gap */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={isDark ? 0.22 : 0.14} />
      </mesh>

      {/* Light Pulses Tracing the Exact Parallel Tracks of the Z Emblem */}
      <group ref={trackPulseGroupRef}>
        {trackPulses.map((cfg, idx) => (
          <group key={idx}>
            <mesh>
              <sphereGeometry args={[0.026, 12, 12]} />
              <meshBasicMaterial color={cfg.color} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.062, 12, 12]} />
              <meshBasicMaterial color="#22D3EE" transparent opacity={0.28} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Precision Gyroscopic Orbital Ring + Comet Signal Pulses + Optional Swiss Micro-Ticks
 */
function GyroOrbitRing({
  config,
  isDark,
  hoverRef,
}: {
  config: OrbitConfig;
  isDark: boolean;
  hoverRef: React.MutableRefObject<number>;
}) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const pulse1Ref = useRef<THREE.Group>(null);
  const pulse2Ref = useRef<THREE.Group>(null);
  const angleRef = useRef(0);

  // Subtle architectural degree ticks along the middle ring (Apple/Stripe hardware keynote polish)
  const tickLines = useMemo(() => {
    if (!config.hasTicks) return null;
    const count = 48;
    const positions = new Float32Array(count * 2 * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const major = i % 6 === 0;
      const rIn = config.radius - (major ? 0.055 : 0.025);
      const rOut = config.radius + (major ? 0.055 : 0.025);
      positions[i * 6] = Math.cos(a) * rIn;
      positions[i * 6 + 1] = Math.sin(a) * rIn;
      positions[i * 6 + 2] = 0;
      positions[i * 6 + 3] = Math.cos(a) * rOut;
      positions[i * 6 + 4] = Math.sin(a) * rOut;
      positions[i * 6 + 5] = 0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: isDark ? "#94A3B8" : "#64748B",
      transparent: true,
      opacity: isDark ? 0.24 : 0.2,
    });
    return new THREE.LineSegments(geo, mat);
  }, [config.hasTicks, config.radius, isDark]);

  useEffect(() => {
    return () => {
      if (tickLines) {
        tickLines.geometry.dispose();
        (tickLines.material as THREE.Material).dispose();
      }
    };
  }, [tickLines]);

  const trailOffsets = useMemo(() => [0, -0.055, -0.11, -0.165], []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const h = hoverRef.current;
    const speedMult = 1 + h * 1.15;

    angleRef.current += dt * config.speed * speedMult;

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z = angleRef.current * 0.35;
    }

    const pulseSpeed = config.speed * 3.1;
    const dir = Math.sign(config.speed) || 1;
    const a1 = angleRef.current * (pulseSpeed / config.speed);
    const a2 = a1 + Math.PI;

    const placeComet = (grp: THREE.Group | null, headAngle: number) => {
      if (!grp) return;
      grp.children.forEach((child, idx) => {
        const a = headAngle + dir * trailOffsets[idx];
        child.position.set(Math.cos(a) * config.radius, Math.sin(a) * config.radius, 0);
      });
    };

    placeComet(pulse1Ref.current, a1);
    placeComet(pulse2Ref.current, a2);
  });

  return (
    <group rotation={config.tilt}>
      <group ref={ringGroupRef}>
        {/* Ultra-thin precision machined orbital hairline ring */}
        <mesh>
          <torusGeometry args={[config.radius, config.tubeRadius, 12, 160]} />
          <meshStandardMaterial
            color={config.ringColor}
            emissive={config.ringColor}
            emissiveIntensity={isDark ? 0.65 : 0.45}
            metalness={0.85}
            roughness={0.2}
            transparent
            opacity={isDark ? 0.46 : 0.36}
          />
        </mesh>

        {/* Precision chronograph ticks on middle ring */}
        {tickLines && <primitive object={tickLines} />}

        {/* Signal Pulse Comet 1 */}
        <group ref={pulse1Ref}>
          {trailOffsets.map((_, i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.036 * (1 - i * 0.2), 12, 12]} />
              <meshBasicMaterial
                color={i === 0 ? "#FFFFFF" : config.pulseColor}
                transparent
                opacity={1 - i * 0.24}
              />
            </mesh>
          ))}
        </group>

        {/* Signal Pulse Comet 2 (antipodal) */}
        <group ref={pulse2Ref}>
          {trailOffsets.map((_, i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.028 * (1 - i * 0.2), 10, 10]} />
              <meshBasicMaterial
                color={i === 0 ? "#E0F7FF" : config.ringColor}
                transparent
                opacity={0.88 - i * 0.22}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

/**
 * 6 Minimal Glassmorphic Domain Micro-Nodes + Subtle HUD Data Tags
 */
function DomainMicroNodes({
  isDark,
  isMobile,
  hoverRef,
}: {
  isDark: boolean;
  isMobile: boolean;
  hoverRef: React.MutableRefObject<number>;
}) {
  const nodesRef = useRef<THREE.Group>(null);
  const phaseRef = useRef(0);

  // Precompute Euler matrices matching the 3 precision gyroscopic planes
  const planeEulers = useMemo(
    () => ORBIT_CONFIGS.map((o) => new THREE.Euler(o.tilt[0], o.tilt[1], o.tilt[2])),
    []
  );
  const scratchPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const h = hoverRef.current;
    phaseRef.current += dt * (0.2 + h * 0.14);

    if (!nodesRef.current) return;
    DOMAIN_NODES.forEach((node, idx) => {
      const child = nodesRef.current?.children[idx];
      if (!child) return;
      const orbit = ORBIT_CONFIGS[node.orbitIndex];
      const dir = Math.sign(orbit.speed);
      const angle = node.phase + phaseRef.current * dir * (0.9 + node.orbitIndex * 0.1);
      const r = orbit.radius + 0.04;

      scratchPos.set(Math.cos(angle) * r, Math.sin(angle) * r, node.latOffset);
      scratchPos.applyEuler(planeEulers[node.orbitIndex]);
      child.position.copy(scratchPos);
    });
  });

  return (
    <group ref={nodesRef}>
      {DOMAIN_NODES.map((node) => (
        <group key={node.label}>
          {/* Minimal dark-glass precision micro-beacon */}
          <mesh>
            <octahedronGeometry args={[0.055, 0]} />
            <meshPhysicalMaterial
              color="#0B1224"
              emissive={node.color}
              emissiveIntensity={1.4}
              metalness={0.85}
              roughness={0.15}
              clearcoat={1}
            />
          </mesh>

          {/* Whisper-thin halo ring around the beacon */}
          <mesh>
            <sphereGeometry args={[0.095, 14, 14]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.18} />
          </mesh>

          {/* Subtle Executive Glassmorphic HUD Tag (Desktop & Tablet) */}
          {!isMobile && (
            <Html
              position={[0.14, 0.12, 0]}
              center
              distanceFactor={10.5}
              zIndexRange={[10, 0]}
              style={{ pointerEvents: "none", userSelect: "none" }}
            >
              <div
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase backdrop-blur-md transition-opacity ${
                  isDark
                    ? "border-white/12 bg-[#060913]/75 text-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
                    : "border-slate-900/12 bg-white/82 text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.12)]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: node.color,
                    boxShadow: `0 0 8px ${node.color}`,
                  }}
                />
                <span>{node.label}</span>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Main ZYNOR Quantum Core 3D Scene
 */
function ZynorQuantumCore({ isDark, isMobile, isHovered, scrollProgress }: QuantumCoreProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const dustRef = useRef<THREE.Points>(null);
  const cyanRimRef = useRef<THREE.PointLight>(null);
  const whiteKeyRef = useRef<THREE.DirectionalLight>(null);
  const hoverRef = useRef(0);
  const { camera, pointer } = useThree();

  // Ultra-refined minimal ambient micro-dust (sparse, high-taste, zero visual clutter)
  const dustPositions = useMemo(() => {
    const count = isMobile ? 55 : 110;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.1 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.78;
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.2;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgress.current;

    // Smooth hover state interpolation
    const targetHover = isHovered ? 1 : 0;
    hoverRef.current = THREE.MathUtils.lerp(
      hoverRef.current,
      targetHover,
      1 - Math.exp(-5.0 * dt)
    );
    const h = hoverRef.current;

    // Effortless damped camera orbit tracking with mouse pointer inertia
    const targetCamX = pointer.x * (isMobile ? 0.25 : 0.92);
    const targetCamY = 0.08 + pointer.y * (isMobile ? 0.2 : 0.62) - scroll * 0.3;
    const baseZ = isMobile ? 7.6 : 6.65;
    const targetCamZ = baseZ - h * 0.22 + scroll * 1.15;

    const damp = 1 - Math.exp(-3.2 * dt);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, damp);
    camera.lookAt(0, 0, 0);

    // Smooth damped 3D tilt & subtle continuous sculptural breathing on the core assembly
    if (rootGroup.current) {
      const idleYaw = Math.sin(t * 0.34) * 0.24;
      const idlePitch = Math.cos(t * 0.26) * 0.08;
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        pointer.x * 0.56 + idleYaw + scroll * 0.65,
        1 - Math.exp(-3.6 * dt)
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        -pointer.y * 0.34 + idlePitch + scroll * 0.18,
        1 - Math.exp(-3.6 * dt)
      );
    }

    // Dynamic rim lighting brightening on hover for crisp obsidian specular highlights
    if (cyanRimRef.current) {
      cyanRimRef.current.intensity = THREE.MathUtils.lerp(3.4, 5.4, h);
    }
    if (whiteKeyRef.current) {
      whiteKeyRef.current.intensity = THREE.MathUtils.lerp(isDark ? 1.85 : 2.1, isDark ? 2.7 : 2.8, h);
    }

    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.022;
    }
  });

  return (
    <>
      {/* Precision Studio Keynote Lighting: Crisp White Key + Electric Cyan & Subtle Violet Rim */}
      <ambientLight intensity={isDark ? 0.45 : 0.85} />
      <directionalLight
        ref={whiteKeyRef}
        position={[4.5, 5.5, 5.5]}
        intensity={isDark ? 1.85 : 2.1}
        color="#F8FAFC"
      />
      <directionalLight position={[-4.5, 2.0, -3.5]} intensity={1.35} color="#FFFFFF" />
      <pointLight
        ref={cyanRimRef}
        position={[3.2, 2.2, 3.2]}
        intensity={3.6}
        distance={14}
        color="#22D3EE"
      />
      <pointLight
        position={[-3.4, -2.4, 2.4]}
        intensity={2.6}
        distance={14}
        color="#8B5CF6"
      />
      <pointLight
        position={[0, 3.5, -2.8]}
        intensity={2.2}
        distance={12}
        color="#E0F7FF"
      />

      {/* Interactive ZYNOR Quantum Core Assembly */}
      <group ref={rootGroup}>
        {/* Centerpiece: Floating 3D Architectural ZYNOR "Z" Emblem */}
        <Float speed={1.45} rotationIntensity={0.14} floatIntensity={0.3}>
          <ZynorEmblem3D isDark={isDark} hoverRef={hoverRef} />
        </Float>

        {/* 3 Ultra-Thin Precision-Tilted Gyroscopic Orbital Rings */}
        {ORBIT_CONFIGS.map((cfg, idx) => (
          <GyroOrbitRing key={idx} config={cfg} isDark={isDark} hoverRef={hoverRef} />
        ))}

        {/* 6 Minimal Glassmorphic Domain Micro-Nodes & Subtle HUD Tags */}
        <DomainMicroNodes isDark={isDark} isMobile={isMobile} hoverRef={hoverRef} />
      </group>

      {/* Whisper-Subtle Architectural Ambient Particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.022 : 0.028}
          color={isDark ? "#94A3B8" : "#64748B"}
          transparent
          opacity={isDark ? 0.45 : 0.3}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function HeroCoreScene({
  isDark,
  isMobile,
  inView,
  isHovered,
}: {
  isDark: boolean;
  isMobile: boolean;
  inView: boolean;
  isHovered: boolean;
}) {
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = Math.max(window.innerHeight, 700);
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      frameloop={inView ? "always" : "never"}
      camera={{ position: [0, 0.08, isMobile ? 7.6 : 6.65], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      style={{ background: "transparent" }}
      className="h-full w-full"
    >
      <ZynorQuantumCore
        isDark={isDark}
        isMobile={isMobile}
        isHovered={isHovered}
        scrollProgress={scrollProgress}
      />
    </Canvas>
  );
}
