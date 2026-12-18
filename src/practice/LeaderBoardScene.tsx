import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, ContactShadows } from "@react-three/drei";
import LeaderBoardCard3d from "./LeaderBoardCard3d";
import type { LeaderItem } from "./Experience";
import { Suspense } from "react";

type Props = {
  leaders: LeaderItem[];
  animatedScores: Record<number, number>;
};

export default function LeaderBoardScene({ leaders, animatedScores }: Props) {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Canvas
        camera={{ position: [0, 1.5, 6], fov: 45 }}
        gl={{ antialias: true }}
      >
        {/* LIGHTING & ENVIRONMENT */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={2048}
        />
        <Environment preset="city" />

        {/* LOADING BOUNDARY - CRITICAL FOR TEXTURES */}
        <Suspense fallback={null}>
          {/* THE THREE INTERACTIVE CARDS */}
          {leaders.map((leader, index) => {
            // Position the cards in a horizontal row
            const position = [(index - 1) * 2.8, 0, 0];

            return (
              <LeaderBoardCard3d
                key={leader.rank}
                item={leader}
                animatedScore={animatedScores[leader.rank]}
                position={position}
              />
            );
          })}

          {/* Add a shadow plane underneath */}
          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.65}
            scale={15}
            blur={1}
            far={3}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
