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

  return (
    <div 
      className="absolute inset-0 transition-transform duration-100"
      style={{ transform: `translateX(-${backgroundOffset}px)` }}
    >
      {/* Question Blocks - Enhanced pixel art style */}
      <div className="absolute bottom-40 left-[300px] w-14 h-14 pixel-art cursor-pointer hover:animate-block-hit group">
        <div className="w-full h-full bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
          <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
          <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>
      
      <div className="absolute bottom-48 left-[550px] w-14 h-14 pixel-art cursor-pointer hover:animate-block-hit" style={{ animationDelay: "0.5s" }}>
        <div className="w-full h-full bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
          <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
          <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>

      <div className="absolute bottom-40 left-[950px] w-14 h-14 pixel-art cursor-pointer hover:animate-block-hit" style={{ animationDelay: "1s" }}>
        <div className="w-full h-full bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
          <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
          <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>

      <div className="absolute bottom-48 left-[1350px] w-14 h-14 pixel-art cursor-pointer hover:animate-block-hit" style={{ animationDelay: "1.5s" }}>
        <div className="w-full h-full bg-gradient-to-br from-[hsl(43_100%_65%)] via-[hsl(43_95%_55%)] to-[hsl(43_85%_45%)] border-4 border-[hsl(43_70%_35%)] rounded-sm shadow-[4px_4px_0px_rgba(0,0,0,0.3)] animate-float relative overflow-hidden">
          <div className="absolute inset-1 border-2 border-[hsl(43_90%_70%)]" />
          <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[hsl(43_60%_25%)] pixel-font">?</div>
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>

      {/* Animated Coins - Collectible */}
      {!collectedCoins.has(1) && (
        <div 
          onClick={() => handleCoinClick(1)}
          className="absolute bottom-52 left-[380px] w-10 h-10 cursor-pointer hover:scale-110 transition-transform pixel-art"
        >
          <div className="w-full h-full animate-spin-slow relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(43_100%_70%)] via-[hsl(43_100%_60%)] to-[hsl(43_95%_50%)] rounded-full border-3 border-[hsl(43_80%_40%)] shadow-[0_0_15px_hsl(43_100%_60%/0.6)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-[hsl(43_60%_30%)]">$</div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-full" />
            </div>
          </div>
        </div>
      )}

      {!collectedCoins.has(2) && (
        <div 
          onClick={() => handleCoinClick(2)}
          className="absolute bottom-56 left-[650px] w-10 h-10 cursor-pointer hover:scale-110 transition-transform pixel-art"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="w-full h-full animate-spin-slow relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(43_100%_70%)] via-[hsl(43_100%_60%)] to-[hsl(43_95%_50%)] rounded-full border-3 border-[hsl(43_80%_40%)] shadow-[0_0_15px_hsl(43_100%_60%/0.6)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-[hsl(43_60%_30%)]">$</div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-full" />
            </div>
          </div>
        </div>
      )}

      {!collectedCoins.has(3) && (
        <div 
          onClick={() => handleCoinClick(3)}
          className="absolute bottom-52 left-[1050px] w-10 h-10 cursor-pointer hover:scale-110 transition-transform pixel-art"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="w-full h-full animate-spin-slow relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(43_100%_70%)] via-[hsl(43_100%_60%)] to-[hsl(43_95%_50%)] rounded-full border-3 border-[hsl(43_80%_40%)] shadow-[0_0_15px_hsl(43_100%_60%/0.6)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-[hsl(43_60%_30%)]">$</div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-full" />
            </div>
          </div>
        </div>
      )}

      {!collectedCoins.has(4) && (
        <div 
          onClick={() => handleCoinClick(4)}
          className="absolute bottom-56 left-[1450px] w-10 h-10 cursor-pointer hover:scale-110 transition-transform pixel-art"
          style={{ animationDelay: "0.9s" }}
        >
          <div className="w-full h-full animate-spin-slow relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(43_100%_70%)] via-[hsl(43_100%_60%)] to-[hsl(43_95%_50%)] rounded-full border-3 border-[hsl(43_80%_40%)] shadow-[0_0_15px_hsl(43_100%_60%/0.6)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-[hsl(43_60%_30%)]">$</div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-full" />
            </div>
          </div>
        </div>
      )}

      {/* Green Pipes - Classic Mario style */}
      <div className="absolute bottom-24 left-[750px] flex flex-col items-center pixel-art">
        <div className="w-24 h-10 bg-gradient-to-b from-[hsl(142_55%_52%)] to-[hsl(142_50%_45%)] border-4 border-[hsl(142_45%_35%)] rounded-t-xl shadow-[4px_4px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
          <div className="absolute inset-2 border-2 border-[hsl(142_60%_60%)] rounded-t-lg" />
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
        <div className="w-20 h-20 bg-gradient-to-b from-[hsl(142_50%_45%)] to-[hsl(142_45%_38%)] border-4 border-[hsl(142_40%_30%)] shadow-[4px_6px_0px_rgba(0,0,0,0.3)] relative">
          <div className="absolute inset-2 border-2 border-[hsl(142_40%_32%)]" />
        </div>
      </div>

      <div className="absolute bottom-24 left-[1250px] flex flex-col items-center pixel-art">
        <div className="w-24 h-10 bg-gradient-to-b from-[hsl(142_55%_52%)] to-[hsl(142_50%_45%)] border-4 border-[hsl(142_45%_35%)] rounded-t-xl shadow-[4px_4px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
          <div className="absolute inset-2 border-2 border-[hsl(142_60%_60%)] rounded-t-lg" />
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
        <div className="w-20 h-24 bg-gradient-to-b from-[hsl(142_50%_45%)] to-[hsl(142_45%_38%)] border-4 border-[hsl(142_40%_30%)] shadow-[4px_6px_0px_rgba(0,0,0,0.3)] relative">
          <div className="absolute inset-2 border-2 border-[hsl(142_40%_32%)]" />
        </div>
      </div>

      {/* Brick Blocks - Enhanced with texture */}
      <div className="absolute bottom-44 left-[480px] w-14 h-14 pixel-art">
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

      <div className="absolute bottom-44 left-[850px] w-14 h-14 pixel-art">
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

      <div className="absolute bottom-44 left-[1150px] w-14 h-14 pixel-art">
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

      {/* Super Mushroom Power-ups */}
      <div className="absolute bottom-32 left-[600px] animate-bounce pixel-art" style={{ animationDelay: "0.2s" }}>
        <div className="relative">
          <div className="w-12 h-8 bg-gradient-to-b from-[hsl(4_90%_58%)] to-[hsl(4_85%_50%)] rounded-t-full border-3 border-[hsl(4_70%_40%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute top-1.5 left-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
            <div className="absolute top-1.5 right-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full" />
          </div>
          <div className="w-12 h-10 bg-gradient-to-b from-[hsl(35_15%_90%)] to-[hsl(35_15%_82%)] rounded-b-lg border-3 border-[hsl(35_15%_70%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)]"></div>
        </div>
      </div>

      <div className="absolute bottom-32 left-[1400px] animate-bounce pixel-art" style={{ animationDelay: "0.7s" }}>
        <div className="relative">
          <div className="w-12 h-8 bg-gradient-to-b from-[hsl(142_50%_52%)] to-[hsl(142_45%_45%)] rounded-t-full border-3 border-[hsl(142_40%_35%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <div className="absolute top-1.5 left-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
            <div className="absolute top-1.5 right-3 w-2.5 h-2.5 bg-white rounded-full shadow-inner"></div>
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-full" />
          </div>
          <div className="w-12 h-10 bg-gradient-to-b from-[hsl(35_15%_90%)] to-[hsl(35_15%_82%)] rounded-b-lg border-3 border-[hsl(35_15%_70%)] shadow-[3px_3px_0px_rgba(0,0,0,0.3)]"></div>
        </div>
      </div>

      {/* End Flag - Only visible at backgroundOffset > 7000 */}
      {backgroundOffset > 7000 && (
        <div className="absolute bottom-24 left-[1600px] flex flex-col items-center pixel-art">
          <div className="w-4 h-64 bg-gradient-to-b from-[hsl(35_15%_85%)] to-[hsl(35_15%_75%)] border-2 border-[hsl(35_15%_60%)] shadow-[2px_2px_0px_rgba(0,0,0,0.3)] relative">
            <div className="absolute top-0 left-full w-20 h-16 animate-flag-raise origin-top-left">
              <div className="w-full h-full bg-gradient-to-br from-[hsl(4_90%_58%)] to-[hsl(4_85%_48%)] border-2 border-[hsl(4_70%_38%)] shadow-lg">
                <div className="w-full h-1/2 bg-white/20" />
              </div>
            </div>
          </div>
          <div className="w-8 h-8 bg-gradient-to-b from-[hsl(35_15%_85%)] to-[hsl(35_15%_75%)] border-2 border-[hsl(35_15%_60%)]" />
        </div>
      )}
    </div>
  );
};