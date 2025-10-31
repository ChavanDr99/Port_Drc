import { ReactNode } from "react";
import mountainsBg from "@/assets/mountains.png";
import cloudImg from "@/assets/cloud.png";

export const ParallaxBackground = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[hsl(var(--game-sky-start))] to-[hsl(var(--game-sky-end))]">
      {/* Clouds Layer */}
      <div className="absolute inset-0 flex items-start pt-10 gap-32 animate-parallax-slow opacity-80">
        {[...Array(8)].map((_, i) => (
          <img
            key={i}
            src={cloudImg}
            alt=""
            className="w-32 h-16 object-contain animate-float"
            style={{
              animationDelay: `${i * 0.5}s`,
              marginTop: `${(i % 3) * 60}px`,
            }}
          />
        ))}
      </div>

      {/* Mountains Layer */}
      <div className="absolute bottom-24 left-0 right-0 h-64 opacity-90">
        <img
          src={mountainsBg}
          alt=""
          className="h-full w-auto object-cover"
          style={{ imageRendering: "pixelated" }}
        />
      </div>

      {/* Ground Layer */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-[hsl(var(--game-ground))] to-[hsl(15_65%_35%)] border-t-4 border-[hsl(15_50%_30%)]">
        <div className="h-full w-full" style={{
          backgroundImage: `repeating-linear-gradient(90deg, hsl(15 70% 40%) 0px, hsl(15 70% 40%) 40px, hsl(15 65% 38%) 40px, hsl(15 65% 38%) 80px)`,
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};
