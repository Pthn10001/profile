'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  createParticleFieldPositions,
  dampValue,
  HERO_3D_PALETTE,
  type SceneQualityConfig,
} from '@/extensions/three-scene';

interface HeroSceneContentProps {
  quality: SceneQualityConfig;
}

export function HeroSceneContent({ quality }: HeroSceneContentProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const pointerTargetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!quality.enablePointerParallax) {
      pointerTargetRef.current = { x: 0, y: 0 };
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerTargetRef.current.x = nx;
      pointerTargetRef.current.y = ny;
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [quality.enablePointerParallax]);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions = createParticleFieldPositions(quality.particleCount);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [quality.particleCount]);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    const { x: pointerX, y: pointerY } = pointerTargetRef.current;

    if (rootGroupRef.current) {
      const targetRotY = pointerX * 0.32;
      const targetRotX = -pointerY * 0.2;
      rootGroupRef.current.rotation.y = dampValue(
        rootGroupRef.current.rotation.y,
        targetRotY,
        4.5,
        delta
      );
      rootGroupRef.current.rotation.x = dampValue(
        rootGroupRef.current.rotation.x,
        targetRotX,
        4.5,
        delta
      );
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = elapsed * 0.22;
      coreMeshRef.current.rotation.x = Math.sin(elapsed * 0.35) * 0.18;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = elapsed * 0.16;
      outerRingRef.current.rotation.x = Math.PI / 2.7 + Math.sin(elapsed * 0.25) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -elapsed * 0.24;
      innerRingRef.current.rotation.y = elapsed * 0.12;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = elapsed * 0.03;
      particlesRef.current.rotation.x = Math.sin(elapsed * 0.08) * 0.05;
    }
  });

  const isMobileLow = quality.tier === 'low';
  const techGroupPosition: [number, number, number] = isMobileLow ? [0, -0.35, -0.8] : [2.35, 0.05, -0.4];
  const techGroupScale = isMobileLow ? 0.78 : 1.05;

  return (
    <group ref={rootGroupRef}>
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 4, 5]} intensity={1.8} color={HERO_3D_PALETTE.sky} />
      <pointLight position={[-5, -3, 3]} intensity={1.1} color={HERO_3D_PALETTE.indigo} />

      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          color={HERO_3D_PALETTE.sky}
          size={isMobileLow ? 0.038 : 0.034}
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        <group position={techGroupPosition} scale={techGroupScale}>
          <mesh ref={coreMeshRef}>
            <icosahedronGeometry args={[1.25, quality.geometryDetail]} />
            <meshStandardMaterial
              color={HERO_3D_PALETTE.sky}
              emissive={HERO_3D_PALETTE.core}
              emissiveIntensity={0.45}
              wireframe
              transparent
              opacity={0.48}
            />
          </mesh>

          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial
              color={HERO_3D_PALETTE.indigo}
              emissive={HERO_3D_PALETTE.indigo}
              emissiveIntensity={0.35}
              roughness={0.35}
              metalness={0.65}
              transparent
              opacity={0.24}
            />
          </mesh>

          <mesh ref={outerRingRef} rotation={[Math.PI / 2.7, 0.25, 0]}>
            <torusGeometry args={[1.95, 0.015, 12, 72]} />
            <meshBasicMaterial color={HERO_3D_PALETTE.sky} transparent opacity={0.4} />
          </mesh>

          <mesh ref={innerRingRef} rotation={[Math.PI / 3.4, -0.45, 0.4]}>
            <torusGeometry args={[1.58, 0.012, 12, 64]} />
            <meshBasicMaterial color={HERO_3D_PALETTE.emerald} transparent opacity={0.32} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
