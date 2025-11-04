interface MarioElementsProps {
  backgroundOffset?: number;
  onCoinCollect?: (coinId: number) => void;
  collectedCoins?: Set<number>;
}

export const MarioElements = ({ backgroundOffset = 0, onCoinCollect, collectedCoins = new Set() }: MarioElementsProps) => {
  
  const handleCoinClick = (coinId: number) => {
    if (!collectedCoins.has(coinId) && onCoinCollect) {
      onCoinCollect(coinId);
    }
  };

  // Generate elements for 6 worlds, each world ~1800px apart
  const worldSpacing = 1800;
  const worlds = 6;
  
  // Generate repeating elements for each world
  const generateElements = () => {
    const elements = [];
    
    for (let w = 0; w < worlds; w++) {
      const worldOffset = w * worldSpacing;
      
      // Question Blocks per world
      elements.push(
        <div key={`qblock1-${w}`} className="absolute bottom-40 pixel-art cursor-pointer hover:animate-block-hit group" style={{ left: `${worldOffset + 300}px` }}>
          <div className="w-14 h-14 bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
            <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </div>,
        <div key={`qblock2-${w}`} className="absolute bottom-48 pixel-art cursor-pointer hover:animate-block-hit" style={{ left: `${worldOffset + 550}px`, animationDelay: "0.5s" }}>
          <div className="w-14 h-14 bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
            <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </div>,
        <div key={`qblock3-${w}`} className="absolute bottom-40 pixel-art cursor-pointer hover:animate-block-hit" style={{ left: `${worldOffset + 950}px`, animationDelay: "1s" }}>
          <div className="w-14 h-14 bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
            <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </div>,
        <div key={`qblock4-${w}`} className="absolute bottom-48 pixel-art cursor-pointer hover:animate-block-hit" style={{ left: `${worldOffset + 1350}px`, animationDelay: "1.5s" }}>
          <div className="w-14 h-14 bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
            <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
            <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </div>
      );
      
      // Coins per world (4 coins)
      const coinIds = [w * 4 + 1, w * 4 + 2, w * 4 + 3, w * 4 + 4];
      const coinPositions = [
        { left: worldOffset + 380, bottom: 52 },
        { left: worldOffset + 650, bottom: 56 },
        { left: worldOffset + 1050, bottom: 52 },
        { left: worldOffset + 1450, bottom: 56 }
      ];
      
      coinPositions.forEach((pos, idx) => {
        const coinId = coinIds[idx];
        if (!collectedCoins.has(coinId)) {
          elements.push(
            <div 
              key={`coin-${coinId}`}
              onClick={() => handleCoinClick(coinId)}
              className="absolute w-10 h-10 cursor-pointer hover:scale-110 transition-transform pixel-art"
              style={{ left: `${pos.left}px`, bottom: `${pos.bottom * 4}px` }}
            >
              <div className="w-full h-full animate-spin-slow relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(43_100%_70%)] via-[hsl(43_100%_60%)] to-[hsl(43_95%_50%)] rounded-full border-3 border-[hsl(43_80%_40%)] shadow-[0_0_15px_hsl(43_100%_60%/0.6)]">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-[hsl(43_60%_30%)]">$</div>
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-full" />
                </div>
              </div>
            </div>
          );
        }
      });
      
      // Green Pipes per world (2 pipes)
      elements.push(
        <div key={`pipe1-${w}`} className="absolute bottom-24 flex flex-col items-center pixel-art" style={{ left: `${worldOffset + 750}px` }}>
          <div className="w-24 h-10 bg-gradient-to-b from-[hsl(142_55%_52%)] to-[hsl(142_50%_45%)] border-4 border-[hsl(142_45%_35%)] rounded-t-xl shadow-[4px_4px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute inset-2 border-2 border-[hsl(142_60%_60%)] rounded-t-lg" />
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
          <div className="w-20 h-20 bg-gradient-to-b from-[hsl(142_50%_45%)] to-[hsl(142_45%_38%)] border-4 border-[hsl(142_40%_30%)] shadow-[4px_6px_0px_rgba(0,0,0,0.3)] relative">
            <div className="absolute inset-2 border-2 border-[hsl(142_40%_32%)]" />
          </div>
        </div>,
        <div key={`pipe2-${w}`} className="absolute bottom-24 flex flex-col items-center pixel-art" style={{ left: `${worldOffset + 1250}px` }}>
          <div className="w-24 h-10 bg-gradient-to-b from-[hsl(142_55%_52%)] to-[hsl(142_50%_45%)] border-4 border-[hsl(142_45%_35%)] rounded-t-xl shadow-[4px_4px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute inset-2 border-2 border-[hsl(142_60%_60%)] rounded-t-lg" />
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
          <div className="w-20 h-24 bg-gradient-to-b from-[hsl(142_50%_45%)] to-[hsl(142_45%_38%)] border-4 border-[hsl(142_40%_30%)] shadow-[4px_6px_0px_rgba(0,0,0,0.3)] relative">
            <div className="absolute inset-2 border-2 border-[hsl(142_40%_32%)]" />
          </div>
        </div>
      );
      
      // Brick Blocks per world (3 blocks)
      [480, 850, 1150].forEach((offset, idx) => {
        elements.push(
          <div key={`brick-${w}-${idx}`} className="absolute bottom-44 w-14 h-14 pixel-art" style={{ left: `${worldOffset + offset}px` }}>
            <div className="w-full h-full bg-gradient-to-br from-[hsl(15_70%_52%)] via-[hsl(15_65%_45%)] to-[hsl(15_60%_38%)] border-4 border-[hsl(15_55%_30%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="w-full h-full grid grid-cols-2 gap-1 p-1.5">
                <div className="bg-[hsl(15_75%_55%)] border border-[hsl(15_60%_40%)]"></div>
                <div className="bg-[hsl(15_75%_55%)] border border-[hsl(15_60%_40%)]"></div>
                <div className="bg-[hsl(15_75%_55%)] border border-[hsl(15_60%_40%)]"></div>
                <div className="bg-[hsl(15_75%_55%)] border border-[hsl(15_60%_40%)]"></div>
              </div>
              <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
          </div>
        );
      });
      
      // Power-ups per world (2 mushrooms)
      elements.push(
        <div key={`mushroom1-${w}`} className="absolute bottom-32 animate-bounce pixel-art" style={{ left: `${worldOffset + 600}px`, animationDelay: "0.2s" }}>
          <div className="relative">
            <div className="w-12 h-8 bg-gradient-to-b from-[hsl(4_90%_58%)] to-[hsl(4_85%_50%)] rounded-t-full border-3 border-[hsl(4_70%_40%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="absolute top-1.5 left-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
              <div className="absolute top-1.5 right-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full" />
            </div>
            <div className="w-12 h-10 bg-gradient-to-b from-[hsl(35_15%_90%)] to-[hsl(35_15%_82%)] rounded-b-lg border-3 border-[hsl(35_15%_70%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)]"></div>
          </div>
        </div>,
        <div key={`mushroom2-${w}`} className="absolute bottom-32 animate-bounce pixel-art" style={{ left: `${worldOffset + 1400}px`, animationDelay: "0.7s" }}>
          <div className="relative">
            <div className="w-12 h-8 bg-gradient-to-b from-[hsl(142_50%_52%)] to-[hsl(142_45%_45%)] rounded-t-full border-3 border-[hsl(142_40%_35%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
              <div className="absolute top-1.5 left-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
              <div className="absolute top-1.5 right-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full" />
            </div>
            <div className="w-12 h-10 bg-gradient-to-b from-[hsl(35_15%_90%)] to-[hsl(35_15%_82%)] rounded-b-lg border-3 border-[hsl(35_15%_70%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)]"></div>
          </div>
        </div>
      );
    }
    
    // Final Flag at the end
    if (backgroundOffset > 9000) {
      elements.push(
        <div key="end-flag" className="absolute bottom-24 flex flex-col items-center pixel-art" style={{ left: `${worlds * worldSpacing + 200}px` }}>
          <div className="w-4 h-64 bg-gradient-to-b from-[hsl(35_15%_85%)] to-[hsl(35_15%_75%)] border-2 border-[hsl(35_15%_60%)] shadow-[2px_2px_0px_rgba(0,0,0,0.3)] relative">
            <div className="absolute top-0 left-full w-20 h-16 animate-flag-raise origin-top-left">
              <div className="w-full h-full bg-gradient-to-br from-[hsl(4_90%_58%)] to-[hsl(4_85%_48%)] border-2 border-[hsl(4_70%_38%)] shadow-lg">
                <div className="w-full h-1/2 bg-white/20" />
              </div>
            </div>
          </div>
          <div className="w-8 h-8 bg-gradient-to-b from-[hsl(35_15%_85%)] to-[hsl(35_15%_75%)] border-2 border-[hsl(35_15%_60%)]" />
        </div>
      );
    }
    
    return elements;
  };

  return (
    <div 
      className="absolute inset-0 transition-transform duration-100"
      style={{ transform: `translateX(-${backgroundOffset}px)` }}
    >
      {generateElements()}
    </div>
  );
};
