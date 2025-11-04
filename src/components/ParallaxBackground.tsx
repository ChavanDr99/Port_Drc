import { ReactNode } from "react";
import marioBg from "@/assets/mario-background.png";
import groundTiles from "@/assets/ground-tiles.png";

interface ParallaxBackgroundProps {
  children: ReactNode;
  backgroundOffset?: number;
}

export const ParallaxBackground = ({ children, backgroundOffset = 0 }: ParallaxBackgroundProps) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[hsl(var(--game-sky-start))] via-[hsl(194_85%_80%)] to-[hsl(var(--game-sky-end))]">
      
      {/* Far Background - Mountains and sky */}
      <div 
        className="absolute inset-0 transition-transform duration-100"
        style={{ transform: `translateX(-${backgroundOffset * 0.15}px)` }}
      >
        <img 
          src={marioBg} 
          alt="" 
          className="w-full h-full object-cover pixel-art opacity-70"
        />
      </div>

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

      {/* Ground Layer - Pixel brick pattern */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-24 border-t-4 border-[hsl(var(--game-ground-dark))]"
        style={{
          backgroundImage: `url(${groundTiles})`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          backgroundPosition: `${-backgroundOffset}px 0`,
          imageRendering: 'pixelated',
          boxShadow: 'inset 0 8px 12px rgba(0,0,0,0.2)',
        }}
      >
        {/* Ground detail lines */}
        <div className="h-full w-full" style={{
          backgroundImage: `repeating-linear-gradient(90deg, 
            transparent 0px, 
            transparent 31px, 
            hsl(var(--game-ground-dark)) 31px, 
            hsl(var(--game-ground-dark)) 33px)`,
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};
