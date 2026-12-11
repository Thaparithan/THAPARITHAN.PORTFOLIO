"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isDark: boolean;
  isMobile: boolean;
  scrollProgress: React.MutableRefObject<number>;
}

function TechCore({ isDark, isMobile, scrollProgress }: SceneProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);
  const primaryLightRef = useRef<THREE.PointLight>(null);
  const secondaryLightRef = useRef<THREE.PointLight>(null);
  const { camera, pointer } = useThree();

  const colorCyan = useMemo(() => new THREE.Color("#00E5FF"), []);
  const colorViolet = useMemo(() => new THREE.Color("#7C3AED"), []);
  const colorEmerald = useMemo(() => new THREE.Color("#10B981"), []);
  const scratchColor = useMemo(() => new THREE.Color(), []);

  const orbitNodes = useMemo(
    () => [
      { radius: 2.35, speed: 0.55, phase: 0, tilt: 0.45, color: "#00E5FF", size: 0.085 },
      { radius: 2.35, speed: 0.55, phase: Math.PI, tilt: 0.45, color: "#7C3AED", size: 0.075 },
      { radius: 2.85, speed: -0.38, phase: 1.2, tilt: -0.65, color: "#10B981", size: 0.08 },
      { radius: 2.85, speed: -0.38, phase: 4.3, tilt: -0.65, color: "#00E5FF", size: 0.065 },
      { radius: 1.95, speed: 0.72, phase: 2.4, tilt: 1.05, color: "#A78BFA", size: 0.06 },
    ],
    []
  );

  // Depth-layered custom starfield particles
  const particlePositions = useMemo(() => {
    const count = isMobile ? 110 : 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    return positions;
  }, [isMobile]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress.current;
    const dt = Math.min(delta, 0.05);

    // Smooth camera parallax + gentle scroll pullback
    const targetCamX = pointer.x * (isMobile ? 0.25 : 0.65);
    const targetCamY = pointer.y * (isMobile ? 0.2 : 0.45) - scroll * 0.45;
    const targetCamZ = (isMobile ? 7.6 : 6.4) + scroll * 1.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 1 - Math.exp(-3.5 * dt));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 1 - Math.exp(-3.5 * dt));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 1 - Math.exp(-3.5 * dt));
    camera.lookAt(0, 0, 0);

    if (rootGroup.current) {
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        pointer.x * 0.35 + scroll * 1.1,
        1 - Math.exp(-4 * dt)
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        -pointer.y * 0.25 + scroll * 0.3,
        1 - Math.exp(-4 * dt)
      );
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.x = t * 0.16;
      outerShellRef.current.rotation.y = t * 0.24;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x = -t * 0.32;
      innerCoreRef.current.rotation.z = t * 0.28;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
      ring1Ref.current.rotation.x = 1.12 + Math.sin(t * 0.4) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.y = 0.65 + Math.cos(t * 0.35) * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -0.82;
      ring3Ref.current.rotation.z = t * 0.12;
    }

    // Orbiting glowing nodes
    if (nodesGroupRef.current) {
      nodesGroupRef.current.children.forEach((child, idx) => {
        const cfg = orbitNodes[idx];
        if (!cfg) return;
        const angle = t * cfg.speed + cfg.phase;
        const x = Math.cos(angle) * cfg.radius;
        const y = Math.sin(angle) * cfg.radius * Math.sin(cfg.tilt);
        const z = Math.sin(angle) * cfg.radius * Math.cos(cfg.tilt);
        child.position.set(x, y, z);
      });
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.03;
      pointsRef.current.rotation.x = scroll * 0.2;
    }

    // Scroll-driven lighting transition: Cyan -> Violet -> Emerald
    if (primaryLightRef.current) {
      if (scroll < 0.5) {
        scratchColor.copy(colorCyan).lerp(colorViolet, scroll * 2);
      } else {
        scratchColor.copy(colorViolet).lerp(colorEmerald, (scroll - 0.5) * 2);
      }
      primaryLightRef.current.color.copy(scratchColor);
    }

    if (secondaryLightRef.current) {
      secondaryLightRef.current.intensity = isDark ? 2.6 : 1.8;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.45 : 0.95} />
      <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.4 : 1.8} color="#F8FAFC" />
      <pointLight ref={primaryLightRef} position={[3.2, 2.2, 3.5]} intensity={3.2} color="#00E5FF" />
      <pointLight ref={secondaryLightRef} position={[-3.5, -2.2, 2.5]} intensity={2.6} color="#7C3AED" />
      <pointLight position={[0, -3.5, -2.5]} intensity={1.8} color="#10B981" />

      <group ref={rootGroup}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
          {/* Glassmorphic faceted geometric shell */}
          <mesh ref={outerShellRef}>
            <icosahedronGeometry args={[1.48, 1]} />
            <meshPhysicalMaterial
              color={isDark ? "#0D1A35" : "#CFE8F7"}
              roughness={0.14}
              metalness={0.22}
              transmission={isDark ? 0.65 : 0.45}
              thickness={1.4}
              ior={1.38}
              clearcoat={1}
              clearcoatRoughness={0.1}
              transparent
              opacity={isDark ? 0.86 : 0.78}
            />
          </mesh>

          {/* Outer precision wireframe lattice */}
          <mesh rotation={[0.4, 0.2, 0]}>
            <icosahedronGeometry args={[1.53, 1]} />
            <meshBasicMaterial
              color={isDark ? "#00E5FF" : "#0095B3"}
              wireframe
              transparent
              opacity={isDark ? 0.28 : 0.35}
            />
          </mesh>

          {/* Inner glowing quantum octahedron core */}
          <mesh ref={innerCoreRef}>
            <octahedronGeometry args={[0.78, 0]} />
            <meshStandardMaterial
              color="#7C3AED"
              emissive="#00E5FF"
              emissiveIntensity={isDark ? 1.15 : 0.7}
              roughness={0.2}
              metalness={0.8}
              wireframe
            />
          </mesh>

          {/* Inner solid glowing core heart */}
          <mesh>
            <icosahedronGeometry args={[0.42, 2]} />
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#7C3AED"
              emissiveIntensity={isDark ? 1.3 : 0.65}
              roughness={0.15}
              metalness={0.5}
            />
          </mesh>
        </Float>

        {/* Precision orbital rings */}
        <mesh ref={ring1Ref} rotation={[1.12, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.014, 16, 96]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={isDark ? 0.55 : 0.45} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-0.75, 0.65, 0]}>
          <torusGeometry args={[2.85, 0.012, 16, 96]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={isDark ? 0.48 : 0.42} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[-0.82, -0.45, 0]}>
          <torusGeometry args={[1.95, 0.01, 12, 80]} />
          <meshBasicMaterial color="#10B981" transparent opacity={isDark ? 0.42 : 0.36} />
        </mesh>

        {/* Orbiting glowing nodes */}
        <group ref={nodesGroupRef}>
          {orbitNodes.map((node, index) => (
            <mesh key={index}>
              <sphereGeometry args={[node.size, 16, 16]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={2.0}
                roughness={0.1}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Depth particle field */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.032 : 0.038}
          color={isDark ? "#94A3B8" : "#475569"}
          transparent
          opacity={isDark ? 0.68 : 0.45}
          sizeAttenuation
        />
      </points>

      {!isMobile && (
        <Sparkles
          count={48}
          scale={7.5}
          size={2.2}
          speed={0.35}
          opacity={isDark ? 0.45 : 0.3}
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
      camera={{ position: [0, 0, isMobile ? 7.6 : 6.4], fov: 44 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <TechCore isDark={isDark} isMobile={isMobile} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
