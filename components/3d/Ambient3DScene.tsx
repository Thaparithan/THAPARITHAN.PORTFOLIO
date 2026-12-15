"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Full-page continuous 3D Cyber-Network & Floating Wireframe Polyhedra field.
 * Scrolls smoothly with the page to give true 3D depth across every single section.
 */
function Ambient3DField({
  isDark,
  scrollRef,
}: {
  isDark: boolean;
  scrollRef: React.MutableRefObject<number>;
}) {
  const fieldRef = useRef<THREE.Group>(null);
  const shapesRef = useRef<THREE.Group>(null);

  const starPositions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = -3 - Math.random() * 12;
    }
    return arr;
  }, []);

  const shapes = useMemo(
    () => [
      { pos: [-5.6, 2.8, -5.5] as [number, number, number], scale: 0.72, color: "#00E5FF", speed: 0.25, kind: "cube" },
      { pos: [5.8, -1.9, -6.2] as [number, number, number], scale: 0.85, color: "#7C3AED", speed: -0.22, kind: "octa" },
      { pos: [-4.9, -3.1, -7.0] as [number, number, number], scale: 0.65, color: "#10B981", speed: 0.3, kind: "ico" },
      { pos: [4.6, 3.3, -6.8] as [number, number, number], scale: 0.58, color: "#00E5FF", speed: -0.28, kind: "cube" },
      { pos: [0.4, -3.8, -8.0] as [number, number, number], scale: 0.9, color: "#A78BFA", speed: 0.18, kind: "torus" },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollRef.current;
    const dt = Math.min(delta, 0.05);

    if (fieldRef.current) {
      fieldRef.current.rotation.y = THREE.MathUtils.lerp(
        fieldRef.current.rotation.y,
        t * 0.025 + scroll * 0.85,
        1 - Math.exp(-3 * dt)
      );
      fieldRef.current.position.y = THREE.MathUtils.lerp(
        fieldRef.current.position.y,
        scroll * 2.2 - 0.8,
        1 - Math.exp(-3 * dt)
      );
    }

    if (shapesRef.current) {
      shapesRef.current.children.forEach((child, idx) => {
        const cfg = shapes[idx];
        if (!cfg) return;
        child.rotation.x = t * cfg.speed + scroll * 1.4;
        child.rotation.y = t * cfg.speed * 1.3;
        child.position.y = cfg.pos[1] + Math.sin(t * 0.65 + idx * 1.4) * 0.35;
      });
    }
  });

  return (
    <group ref={fieldRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color={isDark ? "#00E5FF" : "#0095B3"}
          transparent
          opacity={isDark ? 0.36 : 0.22}
          sizeAttenuation
        />
      </points>

      <group ref={shapesRef}>
        {shapes.map((s, idx) => (
          <mesh key={idx} position={s.pos} scale={s.scale}>
            {s.kind === "cube" ? (
              <boxGeometry args={[1, 1, 1]} />
            ) : s.kind === "octa" ? (
              <octahedronGeometry args={[0.8, 0]} />
            ) : s.kind === "torus" ? (
              <torusGeometry args={[0.7, 0.16, 10, 28]} />
            ) : (
              <icosahedronGeometry args={[0.8, 0]} />
            )}
            <meshBasicMaterial
              color={s.color}
              wireframe
              transparent
              opacity={isDark ? 0.16 : 0.11}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function Ambient3DScene({ isDark }: { isDark: boolean }) {
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <Ambient3DField isDark={isDark} scrollRef={scrollRef} />
    </Canvas>
  );
}
