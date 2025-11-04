import { ReactNode } from "react";
import worldBgLoop from "@/assets/world-background-loop.png";
import groundSeamless from "@/assets/ground-seamless.png";

interface ParallaxBackgroundProps {
  children: ReactNode;
  backgroundOffset?: number;
  currentWorld?: number;
}

export const ParallaxBackground = ({ children, backgroundOffset = 0, currentWorld = 0 }: ParallaxBackgroundProps) => {
  // World themes with gradient colors
  const worldThemes = [
    { name: "Education", gradient: "from-[hsl(200_85%_75%)] via-[hsl(194_85%_80%)] to-[hsl(var(--game-sky-end))]" }, // Bright sky
    { name: "Skills", gradient: "from-[hsl(280_65%_65%)] via-[hsl(270_70%_70%)] to-[hsl(260_75%_75%)]" }, // Purple cave
    { name: "Experience", gradient: "from-[hsl(40_85%_75%)] via-[hsl(35_80%_65%)] to-[hsl(30_75%_60%)]" }, // Desert sunset
    { name: "Projects", gradient: "from-[hsl(200_75%_85%)] via-[hsl(210_80%_90%)] to-[hsl(220_85%_95%)]" }, // Snowy bright
    { name: "Achievements", gradient: "from-[hsl(280_50%_55%)] via-[hsl(260_60%_50%)] to-[hsl(240_70%_45%)]" }, // Castle twilight
    { name: "Contact", gradient: "from-[hsl(220_60%_25%)] via-[hsl(230_70%_20%)] to-[hsl(240_80%_15%)]" } // Night sky
  ];
  
  const currentTheme = worldThemes[currentWorld] || worldThemes[0];
  
  return (
    <div className={`relative w-full h-screen overflow-hidden bg-gradient-to-b ${currentTheme.gradient} transition-all duration-1000`}>
      
      {/* Seamless looping background - Mountains and hills */}
      <div 
        className="absolute inset-0 transition-all duration-1000"
        style={{ 
          backgroundImage: `url(${worldBgLoop})`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          backgroundPosition: `${-backgroundOffset * 0.2}px 0`,
          imageRendering: 'pixelated',
          opacity: 0.85
        }}
      />

      {/* Clouds Layer - Multiple sizes */}
      <div 
        className="absolute inset-0 flex items-start pt-8 gap-40 transition-transform duration-100"
        style={{ transform: `translateX(-${backgroundOffset * 0.25}px)` }}
      >
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="relative animate-float pixel-art"
            style={{
              animationDelay: `${i * 0.4}s`,
              marginTop: `${(i % 4) * 50 + 20}px`,
            }}
          >
            {/* Pixel cloud */}
            <div className="relative">
              <div className="absolute top-0 left-4 w-12 h-3 bg-white rounded-full" />
              <div className="absolute top-2 left-2 w-16 h-4 bg-white rounded-full" />
              <div className="absolute top-3 left-8 w-12 h-4 bg-white rounded-full" />
              <div className="absolute top-1 left-12 w-10 h-3 bg-white rounded-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Distant hills - Purple mountains */}
      <div 
        className="absolute bottom-24 left-0 right-0 h-48 transition-transform duration-100"
        style={{ transform: `translateX(-${backgroundOffset * 0.4}px)` }}
      >
        <div className="flex h-full">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i}
              viewBox="0 0 200 150" 
              className="h-full w-auto flex-shrink-0 pixel-art"
              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
            >
              <path 
                d="M0,150 Q50,80 100,90 Q150,100 200,60 L200,150 Z" 
                fill="hsl(280 40% 45%)" 
                opacity="0.6"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Seamless Ground Layer - Extends infinitely */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-28 border-t-4 border-black"
        style={{
          backgroundImage: `url(${groundSeamless})`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          backgroundPosition: `${-backgroundOffset}px 0`,
          imageRendering: 'pixelated',
          boxShadow: 'inset 0 10px 16px rgba(0,0,0,0.4)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};
