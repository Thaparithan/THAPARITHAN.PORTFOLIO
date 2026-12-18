"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { ZYNOR_Z_CONTOURS } from "./zynorLogoContours";

interface SculpturalZProps {
  isDark: boolean;
  isMobile: boolean;
  isHovered: boolean;
  scrollProgress: React.MutableRefObject<number>;
}

/**
 * Minimal, sculptural extruded 3D Z emblem in brushed dark graphite / silver
 * with crisp neutral hairline edge traces and studio lighting.
 */
function ZynorEmblem3D({
  isDark,
  hoverRef,
}: {
  isDark: boolean;
  hoverRef: React.MutableRefObject<number>;
}) {
  const DEPTH = 0.24;
  const BEVEL_THICKNESS = 0.032;
  const BEVEL_SIZE = 0.02;
  const FRONT_Z = DEPTH / 2 + BEVEL_THICKNESS + 0.004;

  const graphiteMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(isDark ? "#232329" : "#27272A"),
        metalness: 0.86,
        roughness: 0.28,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18,
        reflectivity: 0.85,
        emissive: new THREE.Color(isDark ? "#18181B" : "#09090B"),
        emissiveIntensity: 0.12,
      }),
    [isDark]
  );

  const outerRimMatRef = useRef<THREE.LineBasicMaterial>(null);
  const innerRimMatRef = useRef<THREE.LineBasicMaterial>(null);

  const built = useMemo(() => {
    const geometries: THREE.ExtrudeGeometry[] = [];
    const outerLines: THREE.LineLoop[] = [];
    const innerLines: THREE.LineLoop[] = [];

    const outerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(isDark ? "#D4D4D8" : "#52525B"),
      transparent: true,
      opacity: isDark ? 0.52 : 0.45,
    });
    const innerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(isDark ? "#71717A" : "#A1A1AA"),
      transparent: true,
      opacity: isDark ? 0.38 : 0.35,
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

      outerLines.push(new THREE.LineLoop(makeLoopGeo(contour.outer, FRONT_Z), outerMat));
      outerLines.push(new THREE.LineLoop(makeLoopGeo(contour.outer, -FRONT_Z), outerMat));
    });

    return { geometries, outerLines, innerLines, outerMat, innerMat };
  }, [FRONT_Z, isDark]);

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
      graphiteMat.dispose();
    };
  }, [graphiteMat]);

  useFrame(() => {
    const h = hoverRef.current;
    graphiteMat.clearcoatRoughness = THREE.MathUtils.lerp(0.2, 0.08, h);
    if (outerRimMatRef.current) {
      outerRimMatRef.current.opacity = THREE.MathUtils.lerp(
        isDark ? 0.5 : 0.44,
        isDark ? 0.8 : 0.72,
        h
      );
    }
  });

  return (
    <group scale={0.96}>
      {built.geometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo} material={graphiteMat} />
      ))}
      {built.outerLines.map((lineObj, idx) => (
        <primitive key={`outer-${idx}`} object={lineObj} />
      ))}
      {built.innerLines.map((lineObj, idx) => (
        <primitive key={`inner-${idx}`} object={lineObj} />
      ))}
    </group>
  );
}

/**
 * Two understated architectural hairline rings rotating slowly in monochrome silver.
 */
function HairlineRings({ isDark }: { isDark: boolean }) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.09;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.06;
  });

  const ringColor = isDark ? "#71717A" : "#A1A1AA";

  return (
    <>
      <mesh ref={ring1Ref} rotation={[1.18, 0.34, 0.12]}>
        <torusGeometry args={[1.92, 0.006, 10, 140]} />
        <meshStandardMaterial
          color={ringColor}
          metalness={0.7}
          roughness={0.35}
          transparent
          opacity={isDark ? 0.3 : 0.38}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-0.78, 0.52, -0.22]}>
        <torusGeometry args={[2.22, 0.005, 10, 140]} />
        <meshStandardMaterial
          color={ringColor}
          metalness={0.7}
          roughness={0.35}
          transparent
          opacity={isDark ? 0.18 : 0.25}
        />
      </mesh>
    </>
  );
}

function SculpturalZScene({ isDark, isMobile, isHovered, scrollProgress }: SculpturalZProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const hoverRef = useRef(0);
  const { camera, pointer, size } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgress.current;

    hoverRef.current = THREE.MathUtils.lerp(
      hoverRef.current,
      isHovered ? 1 : 0,
      1 - Math.exp(-4.5 * dt)
    );
    const h = hoverRef.current;

    const aspect = size.width / Math.max(size.height, 1);
    const narrowAspectBoost = aspect < 1.12 ? (1.12 - aspect) * 3.2 : 0;
    const targetCamX = pointer.x * (isMobile ? 0.18 : 0.55);
    const targetCamY = 0.05 + pointer.y * (isMobile ? 0.14 : 0.38) - scroll * 0.2;
    const baseZ = (isMobile ? 5.85 : 6.15) + narrowAspectBoost;
    const targetCamZ = baseZ - h * 0.15 + scroll * 0.85;

    const damp = 1 - Math.exp(-3.0 * dt);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, damp);
    camera.lookAt(0, 0, 0);

    if (rootGroup.current) {
      const idleYaw = Math.sin(t * 0.28) * 0.22;
      const idlePitch = Math.cos(t * 0.22) * 0.06;
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(
        rootGroup.current.rotation.y,
        pointer.x * 0.38 + idleYaw + scroll * 0.45,
        1 - Math.exp(-3.2 * dt)
      );
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(
        rootGroup.current.rotation.x,
        -pointer.y * 0.24 + idlePitch + scroll * 0.12,
        1 - Math.exp(-3.2 * dt)
      );
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        isDark ? 2.4 : 2.6,
        isDark ? 3.1 : 3.2,
        h
      );
    }
  });

  return (
    <>
      {/* Neutral studio lighting — white key, cool silver rim, soft neutral fill */}
      <ambientLight intensity={isDark ? 0.6 : 0.95} color="#F4F4F5" />
      <directionalLight
        ref={keyLightRef}
        position={[4.5, 5.5, 5.5]}
        intensity={isDark ? 2.4 : 2.6}
        color="#FFFFFF"
      />
      <directionalLight position={[-4.5, 2.0, -3.5]} intensity={1.5} color="#E4E4E7" />
      <directionalLight position={[0, -4.0, 3.0]} intensity={0.7} color="#D4D4D8" />
      <pointLight
        position={[3.0, 2.5, 3.0]}
        intensity={1.6}
        distance={14}
        color="#E4E4E7"
      />

      <group ref={rootGroup}>
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
          <ZynorEmblem3D isDark={isDark} hoverRef={hoverRef} />
        </Float>
        <HairlineRings isDark={isDark} />
      </group>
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
      camera={{ position: [0, 0.05, isMobile ? 5.85 : 6.25], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      style={{ background: "transparent" }}
      className="h-full w-full"
    >
      <SculpturalZScene
        isDark={isDark}
        isMobile={isMobile}
        isHovered={isHovered}
        scrollProgress={scrollProgress}
      />
    </Canvas>
  );
}
