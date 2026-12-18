import { Html, useTexture } from "@react-three/drei";
import { type LeaderItem } from "./Experience";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import { useRef, useState } from "react";

type Props = {
  item: LeaderItem;
  animatedScore: number;
  position: Vector3;
};

export default function LeaderBoardCard3d({
  item,
  animatedScore,
  position,
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  // 1. LOAD THE TEXTURE (This fixed your original error)
  // We use the avatarUrl as the image source, and crossOrigin for safety.
  // We assume the texture files look exactly like the UI cards you designed.
  const texture = useTexture({
    path: item.avatarUrl,
    crossOrigin: "anonymous",
  });

  // 2. CREATE INTERACTIVE MOVEMENT LOGIC
  // This state tracks the mouse position relative to the element
  const mouseState = useRef({
    rx: 0,
    ry: 0,
    lx: 0,
    ly: 0,
  });

  // Calculate the rotation target based on mouse position when hovered
  const handlePointerMove = (event: any) => {
    // Basic mouse tracking for tilting
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = (event.clientY / window.innerHeight) * 2 - 1;

    mouseState.current = {
      rx: y * -1 * 0.15, // Rotate X based on Y
      ry: x * 0.15, // Rotate Y based on X
      lx: x,
      ly: y,
    };
  };

  // 3. APPLY SMOOTH ROTATION ANIMATION (The core interaction)
  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (hovered) {
      // Lerp (smoothly transition) to the target rotation
      THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mouseState.current.rx,
        0.1,
      );
      meshRef.current.rotation.x = mouseState.current.rx;

      THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        mouseState.current.ry,
        0.1,
      );
      meshRef.current.rotation.y = mouseState.current.ry;

      // Small Z-scale effect to show pop
      THREE.MathUtils.lerp(meshRef.current.scale.z, 1.05, 0.1);
      meshRef.current.scale.z = 1.05;
    } else {
      // Return to neutral rotation when not hovered
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        0,
        0.1,
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        0,
        0.1,
      );
      meshRef.current.scale.z = THREE.MathUtils.lerp(
        meshRef.current.scale.z,
        1,
        0.1,
      );
    }
  });

  // 4. THE RENDERED 3D GEOMETRY
  return (
    <group position={position}>
      {/* Plane that holds the leader data texture */}
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onPointerMove={handlePointerMove}
      >
        {/* We use a thin box for 'depth', making the side edges visible during tilt */}
        <boxGeometry args={[2.5, 3.5, 0.05]} />

        {/* The Material that shows your image */}
        <meshStandardMaterial
          map={texture}
          color={hovered ? "#ffffff" : "#f0f0f0"} // Slight visual highlight
          metalness={0.1}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
