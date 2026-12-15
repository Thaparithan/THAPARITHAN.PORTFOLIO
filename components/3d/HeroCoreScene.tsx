"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isDark: boolean;
  isMobile: boolean;
  scrollProgress: React.MutableRefObject<number>;
}

/**
 * Custom 3D Developer Laptop with illuminated code terminal & holographic HUD
 */
function CyberLaptop({ isDark }: { isDark: boolean }) {
  const cursorRef = useRef<THREE.Mesh>(null);
  const hudPanelRef = useRef<THREE.Group>(null);
  const codeLines = useMemo(
    () => [
      { y: 0.34, x: -0.44, w: 0.52, color: "#00E5FF" },
      { y: 0.22, x: -0.34, w: 0.72, color: "#A78BFA" },
      { y: 0.1, x: -0.26, w: 0.88, color: "#38BDF8" },
      { y: -0.02, x: -0.36, w: 0.68, color: "#10B981" },
      { y: -0.14, x: -0.42, w: 0.56, color: "#00E5FF" },
      { y: -0.26, x: -0.22, w: 0.94, color: "#818CF8" },
      { y: -0.38, x: -0.48, w: 0.42, color: "#10B981" },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cursorRef.current) {
      const mat = cursorRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = Math.sin(t * 5.2) > 0 ? 2.4 : 0.2;
    }
    if (hudPanelRef.current) {
      hudPanelRef.current.position.y = 0.78 + Math.sin(t * 1.8) * 0.06;
    }
  });

  const bodyColor = isDark ? "#111A2E" : "#1E293B";
  const metalTrim = isDark ? "#263656" : "#475569";

  return (
    <group position={[0, -0.25, 0]} rotation={[0.16, -0.28, 0]}>
      {/* Laptop Aluminum Base */}
      <RoundedBox args={[2.15, 0.1, 1.48]} radius={0.04} smoothness={4} position={[0, -0.05, 0.18]}>
        <meshStandardMaterial color={bodyColor} metalness={0.78} roughness={0.26} />
      </RoundedBox>

      {/* Neon cyan under-edge glow strip */}
      <mesh position={[0, -0.05, 0.92]}>
        <boxGeometry args={[1.9, 0.022, 0.02]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.9} />
      </mesh>

      {/* Backlit Keyboard Deck */}
      <mesh position={[0, 0.008, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.82, 0.84]} />
        <meshStandardMaterial color="#070C1B" metalness={0.4} roughness={0.5} />
      </mesh>
      {[-0.28, -0.1, 0.08, 0.26].map((zOff, rowIdx) => (
        <mesh key={rowIdx} position={[0, 0.014, zOff]}>
          <boxGeometry args={[1.68, 0.012, 0.11]} />
          <meshStandardMaterial
            color="#1E293B"
            emissive={rowIdx % 2 === 0 ? "#00E5FF" : "#7C3AED"}
            emissiveIntensity={0.35}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Glowing Trackpad */}
      <mesh position={[0, 0.01, 0.62]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.62, 0.34]} />
        <meshStandardMaterial
          color="#0F172A"
          emissive="#00E5FF"
          emissiveIntensity={0.22}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* Hinged Display Lid */}
      <group position={[0, 0.02, -0.52]} rotation={[-0.22, 0, 0]}>
        {/* Outer Screen Chassis */}
        <RoundedBox args={[2.15, 1.38, 0.075]} radius={0.04} smoothness={4} position={[0, 0.69, 0]}>
          <meshStandardMaterial color={bodyColor} metalness={0.8} roughness={0.24} />
        </RoundedBox>

        {/* Metallic Rim */}
        <mesh position={[0, 0.69, 0.04]}>
          <planeGeometry args={[2.02, 1.25]} />
          <meshStandardMaterial color="#040814" roughness={0.18} metalness={0.3} />
        </mesh>

        {/* Top Terminal Bar */}
        <mesh position={[0, 1.22, 0.045]}>
          <planeGeometry args={[1.92, 0.09]} />
          <meshStandardMaterial color="#0C1630" emissive="#00E5FF" emissiveIntensity={0.15} />
        </mesh>
        {[-0.84, -0.75, -0.66].map((xPos, i) => (
          <mesh key={i} position={[xPos, 1.22, 0.05]}>
            <circleGeometry args={[0.024, 16]} />
            <meshBasicMaterial color={i === 0 ? "#F43F5E" : i === 1 ? "#F59E0B" : "#10B981"} />
          </mesh>
        ))}

        {/* Glowing Syntax Code Bars */}
        {codeLines.map((line, idx) => (
          <mesh key={idx} position={[line.x + line.w / 2 - 0.35, 0.66 + line.y, 0.05]}>
            <boxGeometry args={[line.w, 0.045, 0.008]} />
            <meshStandardMaterial
              color={line.color}
              emissive={line.color}
              emissiveIntensity={1.45}
            />
          </mesh>
        ))}

        {/* Blinking Terminal Cursor */}
        <mesh ref={cursorRef} position={[-0.36, 0.28, 0.052]}>
          <boxGeometry args={[0.05, 0.065, 0.01]} />
          <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={2.2} />
        </mesh>

        {/* Right Side Mini Analytics Bars on Screen */}
        {[0.18, 0.34, 0.26, 0.44, 0.38].map((h, i) => (
          <mesh key={i} position={[0.42 + i * 0.1, 0.25 + h / 2, 0.05]}>
            <boxGeometry args={[0.055, h, 0.01]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#00E5FF" : "#10B981"}
              emissive={i % 2 === 0 ? "#00E5FF" : "#10B981"}
              emissiveIntensity={1.3}
            />
          </mesh>
        ))}

        {/* Floating Holographic Code HUD Card in Front of Screen */}
        <group ref={hudPanelRef} position={[0.92, 0.78, 0.42]} rotation={[0, -0.35, 0]}>
          <RoundedBox args={[0.76, 0.46, 0.025]} radius={0.03} smoothness={3}>
            <meshPhysicalMaterial
              color="#0B1933"
              emissive="#00E5FF"
              emissiveIntensity={0.22}
              roughness={0.15}
              metalness={0.2}
              transparent
              opacity={0.78}
            />
          </RoundedBox>
          <mesh position={[0, 0.08, 0.018]}>
            <boxGeometry args={[0.52, 0.04, 0.006]} />
            <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.9} />
          </mesh>
          <mesh position={[-0.08, -0.02, 0.018]}>
            <boxGeometry args={[0.36, 0.035, 0.006]} />
            <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={1.6} />
          </mesh>
          <mesh position={[-0.04, -0.11, 0.018]}>
            <boxGeometry args={[0.44, 0.035, 0.006]} />
            <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.6} />
          </mesh>
        </group>

        {/* Back Lid Accent Stripe */}
        <mesh position={[0, 0.69, -0.045]}>
          <boxGeometry args={[0.52, 0.52, 0.012]} />
          <meshStandardMaterial color={metalTrim} emissive="#7C3AED" emissiveIntensity={0.65} wireframe />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3D Microchip / CPU Processor Node
 */
function CpuChipNode() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.getElapsedTime() * 0.85;
      ref.current.rotation.x = Math.sin(s.clock.getElapsedTime() * 0.7) * 0.35;
    }
  });

  const pinOffsets = [-0.18, -0.06, 0.06, 0.18];

  return (
    <group ref={ref}>
      <RoundedBox args={[0.54, 0.12, 0.54]} radius={0.03} smoothness={3}>
        <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[0.28, 0.03, 0.28]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.8} />
      </mesh>
      {pinOffsets.map((p, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[p, 0, 0.32]}>
            <boxGeometry args={[0.035, 0.035, 0.12]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[p, 0, -0.32]}>
            <boxGeometry args={[0.035, 0.035, 0.12]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.32, 0, p]}>
            <boxGeometry args={[0.12, 0.035, 0.035]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[-0.32, 0, p]}>
            <boxGeometry args={[0.12, 0.035, 0.035]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
}

/**
 * 3D Database / Cloud Server Cylinder Stack
 */
function DatabaseNode() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = -s.clock.getElapsedTime() * 0.6;
    }
  });

  return (
    <group ref={ref}>
      {[-0.22, 0, 0.22].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.28, 0.28, 0.15, 24]} />
            <meshStandardMaterial color="#0F172A" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.285, 0.016, 12, 32]} />
            <meshStandardMaterial
              color={idx === 1 ? "#7C3AED" : "#10B981"}
              emissive={idx === 1 ? "#7C3AED" : "#10B981"}
              emissiveIntensity={1.9}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * 3D Android Smartphone Node
 */
function SmartphoneNode() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(s.clock.getElapsedTime() * 0.9) * 0.55;
      ref.current.rotation.z = -0.18 + Math.cos(s.clock.getElapsedTime() * 0.7) * 0.08;
    }
  });

  return (
    <group ref={ref}>
      <RoundedBox args={[0.36, 0.68, 0.06]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#111827" metalness={0.82} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[0.3, 0.58]} />
        <meshStandardMaterial color="#061224" emissive="#00E5FF" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0.14, 0.038]}>
        <boxGeometry args={[0.2, 0.12, 0.008]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, -0.06, 0.038]}>
        <boxGeometry args={[0.2, 0.05, 0.008]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, -0.16, 0.038]}>
        <boxGeometry args={[0.14, 0.04, 0.008]} />
        <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={1.5} />
      </mesh>
    </group>
  );
}

/**
 * 3D Network Cloud / Wireless Router Node
 */
function NetworkNode() {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.getElapsedTime() * 0.7;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color="#7C3AED"
          emissive="#A78BFA"
          emissiveIntensity={1.35}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

function IctTechCore({ isDark, isMobile, scrollProgress }: SceneProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const packetsGroupRef = useRef<THREE.Group>(null);
  const primaryLightRef = useRef<THREE.PointLight>(null);
  const { camera, pointer } = useThree();

  const colorCyan = useMemo(() => new THREE.Color("#00E5FF"), []);
  const colorViolet = useMemo(() => new THREE.Color("#7C3AED"), []);
  const colorEmerald = useMemo(() => new THREE.Color("#10B981"), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);

  const packetConfigs = useMemo(
    () => [
      { radius: 2.38, speed: 0.95, phase: 0, tilt: 0.42, color: "#00E5FF" },
      { radius: 2.38, speed: 0.95, phase: Math.PI, tilt: 0.42, color: "#7C3AED" },
      { radius: 2.86, speed: -0.7, phase: 1.1, tilt: -0.55, color: "#10B981" },
      { radius: 2.86, speed: -0.7, phase: 4.2, tilt: -0.55, color: "#00E5FF" },
      { radius: 2.1, speed: 1.15, phase: 2.3, tilt: 0.95, color: "#A78BFA" },
    ],
    []
  );

  const particlePositions = useMemo(() => {
    const count = isMobile ? 120 : 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.4;
    }
    return positions;
  }, [isMobile]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress.current;
    const dt = Math.min(delta, 0.05);

    // Responsive 3D pointer camera orbit + scroll pullback
    const targetCamX = pointer.x * (isMobile ? 0.3 : 1.05);
    const targetCamY = 0.28 + pointer.y * (isMobile ? 0.25 : 0.7) - scroll * 0.4;
    const targetCamZ = (isMobile ? 7.8 : 6.6) + scroll * 1.3;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 1 - Math.exp(-3.8 * dt));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 1 - Math.exp(-3.8 * dt));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 1 - Math.exp(-3.8 * dt));
    camera.lookAt(0, 0.1, 0);

    if (rootGroup.current) {
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        pointer.x * 0.5 + Math.sin(t * 0.38) * 0.16 + scroll * 0.9,
        1 - Math.exp(-4 * dt)
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        -pointer.y * 0.28 + scroll * 0.22,
        1 - Math.exp(-4 * dt)
      );
    }

    // Orbit the 4 ICT hardware modules (CPU, Database, Smartphone, Network)
    if (orbitGroupRef.current) {
      const children = orbitGroupRef.current.children;
      const baseAngles = [0.2, Math.PI * 0.58, Math.PI * 1.12, Math.PI * 1.62];
      const radii = [2.25, 2.32, 2.22, 2.18];
      const heights = [0.75, -0.62, 0.55, -0.45];

      children.forEach((child, idx) => {
        const angle = baseAngles[idx] + t * 0.34;
        const r = radii[idx];
        child.position.set(
          Math.cos(angle) * r,
          heights[idx] + Math.sin(t * 1.2 + idx * 1.5) * 0.18,
          Math.sin(angle) * r * 0.85
        );
      });
    }

    // Data packets zipping along network rings
    if (packetsGroupRef.current) {
      packetsGroupRef.current.children.forEach((child, idx) => {
        const cfg = packetConfigs[idx];
        if (!cfg) return;
        const a = t * cfg.speed + cfg.phase;
        child.position.set(
          Math.cos(a) * cfg.radius,
          Math.sin(a) * cfg.radius * Math.sin(cfg.tilt),
          Math.sin(a) * cfg.radius * Math.cos(cfg.tilt)
        );
      });
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.18;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.14;
    if (ring3Ref.current) ring3Ref.current.rotation.z = t * 0.22;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035;
    }

    if (primaryLightRef.current) {
      if (scroll < 0.5) {
        scratchColor.copy(colorCyan).lerp(colorViolet, scroll * 2);
      } else {
        scratchColor.copy(colorViolet).lerp(colorEmerald, (scroll - 0.5) * 2);
      }
      primaryLightRef.current.color.copy(scratchColor);
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.6 : 1.05} />
      <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.55 : 1.9} color="#F8FAFC" />
      <pointLight ref={primaryLightRef} position={[3.2, 2.5, 3.6]} intensity={3.4} color="#00E5FF" />
      <pointLight position={[-3.5, -2.0, 2.5]} intensity={2.6} color="#7C3AED" />
      <pointLight position={[0, -3.2, -2.2]} intensity={2.0} color="#10B981" />

      <group ref={rootGroup}>
        {/* Centerpiece: Floating 3D Cyber Developer Workstation Laptop */}
        <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.38}>
          <CyberLaptop isDark={isDark} />
        </Float>

        {/* Orbiting ICT Hardware Modules: CPU Chip, Database Server Stack, Android Phone, Network Node */}
        <group ref={orbitGroupRef}>
          <CpuChipNode />
          <DatabaseNode />
          <SmartphoneNode />
          <NetworkNode />
        </group>

        {/* Network Orbital Rings */}
        <mesh ref={ring1Ref} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[2.38, 0.015, 16, 100]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={isDark ? 0.5 : 0.42} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.75, 0.62, 0]}>
          <torusGeometry args={[2.86, 0.012, 16, 100]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={isDark ? 0.44 : 0.38} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.92, -0.5, 0]}>
          <torusGeometry args={[2.1, 0.011, 14, 90]} />
          <meshBasicMaterial color="#10B981" transparent opacity={isDark ? 0.4 : 0.34} />
        </mesh>

        {/* Traveling Network Data Packets */}
        <group ref={packetsGroupRef}>
          {packetConfigs.map((cfg, idx) => (
            <mesh key={idx}>
              <sphereGeometry args={[0.065, 14, 14]} />
              <meshStandardMaterial
                color={cfg.color}
                emissive={cfg.color}
                emissiveIntensity={2.2}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Depth Particle Matrix */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.032 : 0.04}
          color={isDark ? "#94A3B8" : "#475569"}
          transparent
          opacity={isDark ? 0.72 : 0.45}
          sizeAttenuation
        />
      </points>

      {!isMobile && (
        <Sparkles
          count={56}
          scale={7.8}
          size={2.4}
          speed={0.42}
          opacity={isDark ? 0.5 : 0.32}
          color="#00E5FF"
        />
      )}
    </>
  );
}

export default function HeroCoreScene({
  isDark,
  isMobile,
  inView,
}: {
  isDark: boolean;
  isMobile: boolean;
  inView: boolean;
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
      dpr={[1, 1.5]}
      frameloop={inView ? "always" : "never"}
      camera={{ position: [0, 0.28, isMobile ? 7.8 : 6.6], fov: 44 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <IctTechCore isDark={isDark} isMobile={isMobile} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
