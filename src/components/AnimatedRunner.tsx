import { useEffect, useState } from "react";
import marioRunner from "@/assets/image11.png"; // Your uploaded sprite sheet

interface AnimatedRunnerProps {
  isRunning: boolean;
  position: number;
  isJumping?: boolean;
}

export const AnimatedRunner = ({ isRunning, position, isJumping = false }: AnimatedRunnerProps) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    // Slightly faster and smoother animation speed
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 5); // total 5 frames in your sprite
    }, 80); // adjust for smoothness (60–100ms is ideal)

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div
      className={`absolute bottom-16 z-18 ${isJumping ? 'animate-jump' : ''}`}
      style={{
        left: `${position}px`,
        width: "200px",
        height: "200px",
      }}
    >
      <div
        className="w-full h-full"
        style={{
          backgroundImage: `url(${marioRunner})`,
          backgroundSize: "500% 100%", // 5 frames horizontally
          backgroundPosition: `${frame * 25}% 0%`,
          imageRendering: "pixelated",
          backgroundRepeat: "no-repeat",
          filter: "drop-shadow(3px 5px 8px rgba(0, 0, 0, 0.5))",
        }}
      />
      {/* Character shadow */}
      <div 
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-2 bg-black/30 rounded-full blur-sm"
        style={{
          transform: isJumping ? 'scale(0.6)' : 'scale(1)',
          transition: 'transform 0.2s ease-out',
        }}
      />
    </div>
  );
};
