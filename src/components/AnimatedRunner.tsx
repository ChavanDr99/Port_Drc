import { useEffect, useState } from "react";
import runnerSprite from "@/assets/runner-sprite.png";

interface AnimatedRunnerProps {
  isRunning: boolean;
  position: number;
}

export const AnimatedRunner = ({ isRunning, position }: AnimatedRunnerProps) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 5);
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div
      className="absolute bottom-32 transition-all duration-100 ease-out z-20"
      style={{
        left: `${position}px`,
        width: "80px",
        height: "80px",
        filter: "drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.3))",
      }}
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url(${runnerSprite})`,
          backgroundSize: "500% 100%",
          backgroundPosition: `${frame * 20}% 0%`,
          imageRendering: "pixelated",
          transform: isRunning ? "scaleX(1)" : "scaleX(1)",
        }}
      />
    </div>
  );
};
