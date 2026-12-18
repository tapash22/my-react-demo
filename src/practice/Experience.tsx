import gsap from "gsap";
import React, { useEffect, useRef, useState } from "react";
// import LeaderBoardCard from "../componants/card/LeaderBoardCard";
import LeaderBoardScene from "./LeaderBoardScene";

export type LeaderItem = {
  rank: number;
  name: string;
  avatar: string;
  score: number;
  isWinner?: boolean;
};

export default function Experience() {
  const leaders: LeaderItem[] = [
    {
      rank: 2,
      name: "Fariha Sultana",
      avatar: "https://i.pravatar.cc/150?u=fariha",
      score: 40200,
    },
    {
      rank: 1,
      name: "Tania Akhter S.",
      avatar: "https://i.pravatar.cc/150?u=tania",
      score: 50449,
      isWinner: true,
    },
    {
      rank: 3,
      name: "Pranta Chandra",
      avatar: "https://i.pravatar.cc/150?u=pranta",
      score: 30526,
    },
  ];

  // DOM refs for animation
  const colRefs = useRef<Record<number, HTMLDivElement | null>>({
    1: null,
    2: null,
    3: null,
  });

  // ✅ SAFE reactive state for animated scores
  const [animatedScores, setAnimatedScores] = useState<Record<number, number>>({
    1: 0,
    2: 0,
    3: 0,
  });

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "back.out(1.2)" } });

    const col1 = colRefs.current[1];
    const col2 = colRefs.current[2];
    const col3 = colRefs.current[3];

    // initial state
    gsap.set([col1, col2, col3], {
      y: 100,
      opacity: 0,
    });

    // reset scores visually
    setAnimatedScores({ 1: 0, 2: 0, 3: 0 });

    // column animation (2 → 3 → 1)
    tl.to([col2, col3], {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
    }).to(
      col1,
      {
        y: 0,
        opacity: 1,
        duration: 1,
      },
      "-=0.4",
    );

    // local object for GSAP tweening (NOT React state)
    const scores = {
      1: 0,
      2: 0,
      3: 0,
    };

    const targetScores = {
      1: leaders.find((l) => l.rank === 1)!.score,
      2: leaders.find((l) => l.rank === 2)!.score,
      3: leaders.find((l) => l.rank === 3)!.score,
    };

    // counter animation
    tl.to(
      scores,
      {
        1: targetScores[1],
        2: targetScores[2],
        3: targetScores[3],
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          setAnimatedScores({
            1: Math.floor(scores[1]),
            2: Math.floor(scores[2]),
            3: Math.floor(scores[3]),
          });
        },
      },
      "-=0.5",
    );
  }, []);

  return (
    <div
      className="leaderboard-wrapper"
      style={{
        backgroundImage: "url(/src/assets/images/Frame.svg)",
      }}
    >
      <div className="podium-container">
        {leaders.map((leader) => (
          <div
            key={leader.rank}
            ref={(el) => {
              colRefs.current[leader.rank] = el;
            }}
          >
            <LeaderBoardScene
              leaders={leaders}
              animatedScores={animatedScores}
            />
            {/* <LeaderBoardCard
              item={leader}
              animatedScore={animatedScores[leader.rank]}
            /> */}
          </div>
        ))}
      </div>
    </div>
  );
}
