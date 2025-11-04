import { useEffect, useState } from "react";
import marioRunner from "@/assets/runner-sprite.png";

interface AnimatedRunnerProps {
  isRunning: boolean;
  position: number;
  isJumping?: boolean;
}

export const AnimatedRunner = ({ isRunning, position, isJumping = false }: AnimatedRunnerProps) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 4); // 4 frames for running animation
    }, 120); // Smooth frame rate for fluid motion

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div
      className={`absolute bottom-32 transition-all duration-100 ease-out z-20 ${isJumping ? 'animate-jump' : ''}`}
      style={{
        left: `${position}px`,
        width: "120px",
        height: "120px",
      }}
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url(${marioRunner})`,
          backgroundSize: "400% 300%",
          backgroundPosition: `${frame * (100 / 3)}% 0%`,
          imageRendering: "pixelated",
          backgroundRepeat: "no-repeat",
          filter: "drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.5))",
        }}
      />
      {/* Character shadow */}
      <div 
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-black/30 rounded-full blur-sm"
        style={{
          transform: isJumping ? 'scale(0.7)' : 'scale(1)',
          transition: 'transform 0.3s ease-out'
        }}
      />
    </div>
  );
};
