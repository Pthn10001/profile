'use client';

import { useEffect, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { dampValue, PASTEL_ROOM_PALETTE } from '@/extensions/three-scene';

export interface IsometricRoomSceneProps {
  hopSignal: number;
  greetSignal: number;
  feedSignal: number;
  resetSignal: number;
  onSpeech: (message: string) => void;
}

export function IsometricRoomScene({
  hopSignal,
  greetSignal,
  feedSignal,
  resetSignal,
  onSpeech,
}: IsometricRoomSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const bunnyRef = useRef<THREE.Group>(null);
  const bunnyLeftEarRef = useRef<THREE.Mesh>(null);
  const bunnyRightEarRef = useRef<THREE.Mesh>(null);
  const kittenRef = useRef<THREE.Group>(null);
  const kittenTailRef = useRef<THREE.Mesh>(null);
  const drawerRef = useRef<THREE.Group>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const bunnyTargetRef = useRef({ x: -0.18, z: 0.48 });
  const bunnyPosRef = useRef({ x: -0.18, z: 0.48 });
  const bunnyHopRef = useRef(0);
  const kittenHopRef = useRef(0);

  useEffect(() => {
    if (hopSignal > 0) {
      bunnyHopRef.current = 1;
    }
  }, [hopSignal]);

  useEffect(() => {
    if (greetSignal > 0) {
      kittenHopRef.current = 1;
    }
  }, [greetSignal]);

  useEffect(() => {
    if (feedSignal > 0) {
      bunnyTargetRef.current = { x: -0.58, z: 0.88 };
      bunnyHopRef.current = 1;
    }
  }, [feedSignal]);

  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  const handleFloorClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const clampedX = Math.min(Math.max(event.point.x, -1.25), 1.25);
    const clampedZ = Math.min(Math.max(event.point.z, -0.15), 1.3);
    bunnyTargetRef.current = { x: clampedX, z: clampedZ };
    bunnyHopRef.current = 1;
    onSpeech('Mochi nhảy tới đây!');
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (bunnyRef.current) {
      bunnyPosRef.current.x = dampValue(
        bunnyPosRef.current.x,
        bunnyTargetRef.current.x,
        4.5,
        delta
      );
      bunnyPosRef.current.z = dampValue(
        bunnyPosRef.current.z,
        bunnyTargetRef.current.z,
        4.5,
        delta
      );

      if (bunnyHopRef.current > 0) {
        bunnyHopRef.current = Math.max(0, bunnyHopRef.current - delta * 2.2);
      }
      const hopOffset = Math.sin(bunnyHopRef.current * Math.PI) * 0.44;
      const breathe = Math.sin(t * 2.4) * 0.022;

      bunnyRef.current.position.set(
        bunnyPosRef.current.x,
        0.02 + hopOffset,
        bunnyPosRef.current.z
      );
      bunnyRef.current.scale.set(
        1 - breathe * 0.35,
        1 + breathe + hopOffset * 0.14,
        1 - breathe * 0.35
      );
    }

    if (bunnyLeftEarRef.current && bunnyRightEarRef.current) {
      bunnyLeftEarRef.current.rotation.z = 0.1 + Math.sin(t * 2.4) * 0.08;
      bunnyRightEarRef.current.rotation.z = -0.1 - Math.sin(t * 2.4 + 0.6) * 0.08;
    }

    if (kittenRef.current) {
      if (kittenHopRef.current > 0) {
        kittenHopRef.current = Math.max(0, kittenHopRef.current - delta * 2.4);
      }
      const hopOffset = Math.sin(kittenHopRef.current * Math.PI) * 0.36;
      const breathe = Math.sin(t * 2.1 + 1.2) * 0.02;
      kittenRef.current.position.y = 0.02 + hopOffset;
      kittenRef.current.scale.set(1, 1 + breathe + hopOffset * 0.12, 1);
    }

    if (kittenTailRef.current) {
      kittenTailRef.current.rotation.z = 0.55 + Math.sin(t * 3.6) * 0.24;
    }

    if (drawerRef.current) {
      const targetZ = drawerOpen ? 0.28 : 0;
      drawerRef.current.position.z = dampValue(drawerRef.current.position.z, targetZ, 7, delta);
    }
  });

  return (
    <>
      <hemisphereLight args={['#FFF9FC', '#F7C6DA', 1.45]} />
      <directionalLight
        position={[6, 10, 5]}
        intensity={1.05}
        color="#FFFDFB"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
      />
      <pointLight position={[-0.4, 1.35, -0.7]} intensity={0.55} distance={4.5} color="#BAE6FD" />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 4.2}
        maxPolarAngle={Math.PI / 2.35}
        minAzimuthAngle={0.22}
        maxAzimuthAngle={Math.PI / 2 - 0.22}
      />

      <group position={[0, -0.52, 0]}>
        {/* Đế phòng Pastel */}
        <mesh position={[0, -0.22, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.9, 0.44, 3.9]} />
          <meshStandardMaterial color={PASTEL_ROOM_PALETTE.baseOuter} roughness={0.82} />
        </mesh>

        {/* Sàn phòng — bấm sàn để bé Thỏ nhảy tới */}
        <mesh position={[0, 0.01, 0]} receiveShadow onClick={handleFloorClick}>
          <boxGeometry args={[3.72, 0.04, 3.72]} />
          <meshStandardMaterial color={PASTEL_ROOM_PALETTE.floor} roughness={0.86} />
        </mesh>

        {/* Thảm tròn lớn & thảm nhỏ */}
        <mesh position={[-0.2, 0.035, 0.46]} receiveShadow onClick={handleFloorClick}>
          <cylinderGeometry args={[0.72, 0.72, 0.02, 36]} />
          <meshStandardMaterial color="#FBE3EE" roughness={0.92} />
        </mesh>
        <mesh position={[0.76, 0.035, 0.92]} receiveShadow onClick={handleFloorClick}>
          <cylinderGeometry args={[0.42, 0.42, 0.02, 28]} />
          <meshStandardMaterial color={PASTEL_ROOM_PALETTE.rug} roughness={0.92} />
        </mesh>

        {/* Vách tường sau (Z âm) */}
        <mesh position={[0, 1.25, -1.88]} receiveShadow castShadow>
          <boxGeometry args={[3.9, 2.5, 0.14]} />
          <meshStandardMaterial color={PASTEL_ROOM_PALETTE.wallLeft} roughness={0.84} />
        </mesh>

        {/* Vách tường trái (X âm) */}
        <mesh position={[-1.88, 1.25, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.14, 2.5, 3.9]} />
          <meshStandardMaterial color={PASTEL_ROOM_PALETTE.wallRight} roughness={0.84} />
        </mesh>

        {/* Cửa sổ trời xanh có mây trên tường sau */}
        <group position={[-0.2, 1.62, -1.79]}>
          <mesh castShadow>
            <boxGeometry args={[1.38, 0.96, 0.06]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.034]}>
            <planeGeometry args={[1.24, 0.82]} />
            <meshStandardMaterial
              color="#BFE0F5"
              emissive="#D8EEFC"
              emissiveIntensity={0.28}
              roughness={0.4}
            />
          </mesh>
          {/* Khung chia ô cửa sổ */}
          <mesh position={[0, 0, 0.044]}>
            <boxGeometry args={[0.05, 0.84, 0.02]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.04, 0.044]}>
            <boxGeometry args={[1.26, 0.05, 0.02]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.55} />
          </mesh>
          {/* Đám mây nhỏ */}
          <mesh position={[-0.32, 0.2, 0.04]}>
            <sphereGeometry args={[0.11, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-0.2, 0.22, 0.04]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.3, -0.14, 0.04]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>

        {/* Tranh bé thỏ trên tường trái */}
        <group position={[-1.79, 1.68, -0.78]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.68, 0.05]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.44, 0.56]} />
            <meshStandardMaterial color="#FCE7F0" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.05, 0.035]}>
            <circleGeometry args={[0.11, 20]} />
            <meshBasicMaterial color="#D67B9C" />
          </mesh>
        </group>

        {/* Bàn làm việc trắng, Màn hình PC, Ghế hồng & Đèn bàn */}
        <group position={[-0.38, 0.03, -0.92]}>
          <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 0.08, 0.86]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.58} />
          </mesh>
          {[
            [-0.66, 0.35, -0.34],
            [0.66, 0.35, -0.34],
            [-0.66, 0.35, 0.34],
            [0.66, 0.35, 0.34],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]} castShadow>
              <cylinderGeometry args={[0.04, 0.035, 0.7, 12]} />
              <meshStandardMaterial color="#E5B2C8" roughness={0.75} />
            </mesh>
          ))}

          {/* Màn hình PC + dòng code */}
          <mesh position={[0, 0.8, -0.18]} castShadow>
            <boxGeometry args={[0.26, 0.04, 0.2]} />
            <meshStandardMaterial color="#E8D8EE" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.92, -0.2]} castShadow>
            <boxGeometry args={[0.08, 0.22, 0.06]} />
            <meshStandardMaterial color="#E8D8EE" roughness={0.6} />
          </mesh>
          <mesh position={[0, 1.22, -0.18]} castShadow>
            <boxGeometry args={[0.98, 0.62, 0.07]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.22, -0.14]}>
            <planeGeometry args={[0.88, 0.52]} />
            <meshStandardMaterial
              color="#88B2D4"
              emissive="#7DD3FC"
              emissiveIntensity={0.25}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[-0.14, 1.32, -0.134]}>
            <planeGeometry args={[0.42, 0.04]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-0.08, 1.23, -0.134]}>
            <planeGeometry args={[0.54, 0.04]} />
            <meshBasicMaterial color="#FCE7F0" />
          </mesh>
          <mesh position={[-0.18, 1.14, -0.134]}>
            <planeGeometry args={[0.34, 0.04]} />
            <meshBasicMaterial color="#E6E6FA" />
          </mesh>

          {/* Bàn phím, chuột, cốc & đèn bàn hồng */}
          <mesh position={[-0.06, 0.775, 0.14]} castShadow>
            <boxGeometry args={[0.54, 0.03, 0.19]} />
            <meshStandardMaterial color="#FCE7F0" roughness={0.65} />
          </mesh>
          <mesh position={[0.32, 0.775, 0.15]} castShadow>
            <capsuleGeometry args={[0.035, 0.05, 6, 10]} />
            <meshStandardMaterial color="#F8C8DC" roughness={0.6} />
          </mesh>
          <mesh position={[-0.58, 0.83, -0.05]} castShadow>
            <cylinderGeometry args={[0.065, 0.055, 0.13, 16]} />
            <meshStandardMaterial color="#D67B9C" roughness={0.55} />
          </mesh>
          <group position={[0.58, 0.76, -0.14]}>
            <mesh position={[0, 0.02, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.1, 0.04, 16]} />
              <meshStandardMaterial color="#E6A8C2" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.16, 0]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.24, 10]} />
              <meshStandardMaterial color="#E6A8C2" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.3, 0]} castShadow>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial
                color="#F9C5DA"
                emissive="#F9A8D4"
                emissiveIntensity={0.28}
                roughness={0.5}
              />
            </mesh>
          </group>

          {/* Ghế hồng nhỏ trước bàn */}
          <group position={[-0.04, 0, 0.56]}>
            <mesh position={[0, 0.42, 0]} castShadow>
              <boxGeometry args={[0.48, 0.07, 0.44]} />
              <meshStandardMaterial color="#EEA9C5" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.68, 0.19]} castShadow>
              <boxGeometry args={[0.46, 0.46, 0.07]} />
              <meshStandardMaterial color="#E89AB9" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.21, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.04, 0.4, 12]} />
              <meshStandardMaterial color="#D690AE" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.02, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.04, 18]} />
              <meshStandardMaterial color="#D690AE" roughness={0.7} />
            </mesh>
          </group>
        </group>

        {/* Tủ 4 ngăn kéo Pastel + sách & chậu cây trên nóc */}
        <group
          position={[1.18, 0.03, -1.25]}
          onClick={(event) => {
            event.stopPropagation();
            setDrawerOpen((prev) => !prev);
            onSpeech(drawerOpen ? 'Đóng tủ gọn gàng!' : 'Mở tủ dụng cụ dev ✨');
          }}
        >
          <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.88, 1.56, 0.72]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.cabinetBody} roughness={0.72} />
          </mesh>
          {[1.32, 0.96, 0.24].map((yPos, i) => (
            <group key={i}>
              <mesh position={[0, yPos, 0.365]} castShadow>
                <boxGeometry args={[0.74, 0.28, 0.04]} />
                <meshStandardMaterial color={PASTEL_ROOM_PALETTE.cabinetDrawer} roughness={0.7} />
              </mesh>
              <mesh position={[0, yPos, 0.398]}>
                <boxGeometry args={[0.22, 0.035, 0.035]} />
                <meshStandardMaterial color={PASTEL_ROOM_PALETTE.cabinetHandle} roughness={0.6} />
              </mesh>
            </group>
          ))}
          {/* Ngăn kéo trượt */}
          <group ref={drawerRef}>
            <mesh position={[0, 0.6, 0.14]} castShadow>
              <boxGeometry args={[0.72, 0.26, 0.5]} />
              <meshStandardMaterial color="#FFF5F9" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.6, 0.39]} castShadow>
              <boxGeometry args={[0.74, 0.28, 0.04]} />
              <meshStandardMaterial color={PASTEL_ROOM_PALETTE.cabinetDrawer} roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.6, 0.422]}>
              <boxGeometry args={[0.22, 0.035, 0.035]} />
              <meshStandardMaterial color={PASTEL_ROOM_PALETTE.cabinetHandle} roughness={0.6} />
            </mesh>
          </group>

          {/* Sách & Chậu cây nhỏ trên nóc tủ */}
          <mesh position={[-0.22, 1.68, 0]} castShadow>
            <boxGeometry args={[0.08, 0.24, 0.22]} />
            <meshStandardMaterial color="#FDE68A" roughness={0.7} />
          </mesh>
          <mesh position={[-0.12, 1.66, 0]} castShadow>
            <boxGeometry args={[0.08, 0.2, 0.22]} />
            <meshStandardMaterial color="#C4B5FD" roughness={0.7} />
          </mesh>
          <group position={[0.22, 1.56, 0]}>
            <mesh position={[0, 0.11, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.1, 0.22, 16]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.28, 0]} castShadow>
              <sphereGeometry args={[0.14, 14, 14]} />
              <meshStandardMaterial color={PASTEL_ROOM_PALETTE.plantLeaf} roughness={0.78} />
            </mesh>
            <mesh position={[0.09, 0.36, 0.04]} castShadow>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color="#95D5B2" roughness={0.78} />
            </mesh>
          </group>
        </group>

        {/* Khối đồ chơi pastel góc trái */}
        <group position={[-1.35, 0.03, 0.92]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <boxGeometry args={[0.22, 0.22, 0.22]} />
            <meshStandardMaterial color="#D8C7F7" roughness={0.7} />
          </mesh>
          <mesh position={[0.24, 0.09, 0.1]} castShadow>
            <boxGeometry args={[0.18, 0.18, 0.18]} />
            <meshStandardMaterial color="#FCE1EE" roughness={0.7} />
          </mesh>
          <mesh position={[0.08, 0.29, 0.02]} rotation={[0, 0.4, 0]} castShadow>
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color="#BFE4D0" roughness={0.7} />
          </mesh>
        </group>

        {/* Chậu hoa nhỏ góc phải */}
        <group position={[1.32, 0.03, 0.48]}>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[0.26, 0.24, 0.26]} />
            <meshStandardMaterial color="#FBF0D9" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.24, 8]} />
            <meshStandardMaterial color="#88C9A1" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.48, 0]} castShadow>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#F48FB1" roughness={0.6} />
          </mesh>
        </group>

        {/* Cà rốt & Dâu tây trên sàn */}
        <group position={[-0.78, 0.08, 1.05]}>
          <mesh rotation={[0, 0.4, Math.PI / 2.2]} castShadow>
            <coneGeometry args={[0.065, 0.24, 12]} />
            <meshStandardMaterial color="#F59E6C" roughness={0.7} />
          </mesh>
          <mesh position={[0.14, 0.02, 0.04]} castShadow>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#7EC49A" roughness={0.75} />
          </mesh>
        </group>
        <group position={[-0.36, 0.09, 1.12]}>
          <mesh castShadow>
            <sphereGeometry args={[0.095, 14, 14]} />
            <meshStandardMaterial color="#F2789F" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.05, 0.02, 0.04, 8]} />
            <meshStandardMaterial color="#7EC49A" roughness={0.75} />
          </mesh>
        </group>

        {/* Bé Thỏ Trắng (Mochi) */}
        <group
          ref={bunnyRef}
          position={[-0.18, 0.02, 0.48]}
          rotation={[0, 0.35, 0]}
          onClick={(event) => {
            event.stopPropagation();
            bunnyHopRef.current = 1;
            onSpeech('Mochi: Hihi, chào bạn!');
          }}
        >
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.26, 24, 24]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyBody} roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.56, 0.02]} castShadow>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyBody} roughness={0.75} />
          </mesh>
          <mesh ref={bunnyLeftEarRef} position={[-0.09, 0.87, 0]} rotation={[0, 0, 0.1]} castShadow>
            <capsuleGeometry args={[0.055, 0.24, 8, 14]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyBody} roughness={0.75} />
          </mesh>
          <mesh position={[-0.09, 0.86, 0.04]} rotation={[0, 0, 0.1]}>
            <capsuleGeometry args={[0.028, 0.16, 6, 10]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyInnerEar} roughness={0.8} />
          </mesh>
          <mesh ref={bunnyRightEarRef} position={[0.09, 0.87, 0]} rotation={[0, 0, -0.1]} castShadow>
            <capsuleGeometry args={[0.055, 0.24, 8, 14]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyBody} roughness={0.75} />
          </mesh>
          <mesh position={[0.09, 0.86, 0.04]} rotation={[0, 0, -0.1]}>
            <capsuleGeometry args={[0.028, 0.16, 6, 10]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.bunnyInnerEar} roughness={0.8} />
          </mesh>
          <mesh position={[-0.075, 0.58, 0.2]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.petEye} roughness={0.3} />
          </mesh>
          <mesh position={[0.075, 0.58, 0.2]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.petEye} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.53, 0.22]}>
            <sphereGeometry args={[0.02, 10, 10]} />
            <meshStandardMaterial color="#F48FB1" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.18, -0.24]} castShadow>
            <sphereGeometry args={[0.08, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.85} />
          </mesh>
        </group>

        {/* Bé Mèo Kem (Mèo Bông) */}
        <group
          ref={kittenRef}
          position={[0.78, 0.02, 0.92]}
          rotation={[0, -0.45, 0]}
          onClick={(event) => {
            event.stopPropagation();
            kittenHopRef.current = 1;
            onSpeech('Mèo Bông: Meow!');
          }}
        >
          <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.23, 24, 24]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.kittenBody} roughness={0.76} />
          </mesh>
          <mesh position={[0, 0.46, 0.04]} castShadow>
            <sphereGeometry args={[0.19, 24, 24]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.kittenBody} roughness={0.76} />
          </mesh>
          <mesh position={[-0.11, 0.65, 0.03]} rotation={[0, 0, 0.22]} castShadow>
            <coneGeometry args={[0.068, 0.15, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.kittenBody} roughness={0.76} />
          </mesh>
          <mesh position={[0.11, 0.65, 0.03]} rotation={[0, 0, -0.22]} castShadow>
            <coneGeometry args={[0.068, 0.15, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.kittenBody} roughness={0.76} />
          </mesh>
          <mesh position={[-0.07, 0.48, 0.2]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.petEye} roughness={0.3} />
          </mesh>
          <mesh position={[0.07, 0.48, 0.2]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.petEye} roughness={0.3} />
          </mesh>
          <mesh ref={kittenTailRef} position={[-0.2, 0.27, -0.12]} rotation={[0.2, 0, 0.55]} castShadow>
            <capsuleGeometry args={[0.036, 0.24, 6, 12]} />
            <meshStandardMaterial color={PASTEL_ROOM_PALETTE.kittenBody} roughness={0.76} />
          </mesh>
        </group>
      </group>
    </>
  );
}
