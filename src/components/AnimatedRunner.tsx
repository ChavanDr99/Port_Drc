import { useEffect, useState } from "react";
import marioRunner from "@/assets/mario-runner-transparent.png";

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
      setFrame((prev) => (prev + 1) % 6); // 6 frames for smoother animation
    }, 80); // Faster frame rate for fluid motion

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div
      className={`absolute bottom-32 transition-all duration-100 ease-out z-20 ${isJumping ? 'animate-jump' : ''}`}
      style={{
        left: `${position}px`,
        width: "80px",
        height: "80px",
        filter: "drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.5))",
      }}
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url(${marioRunner})`,
          backgroundSize: "400% 100%",
          backgroundPosition: `${frame * (100/4)}% 0%`,
          imageRendering: "pixelated",
          backgroundRepeat: "no-repeat",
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
