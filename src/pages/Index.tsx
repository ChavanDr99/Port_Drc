import { useState, useEffect } from "react";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { AnimatedRunner } from "@/components/AnimatedRunner";
import { PortfolioDialog } from "@/components/PortfolioDialog";
import { StartScreen } from "@/components/StartScreen";
import { GameHUD } from "@/components/GameHUD";
import { MarioElements } from "@/components/MarioElements";

type Section = "education" | "skills" | "experience" | "projects" | "achievements" | "contact" | null;

const sections: Section[] = ["education", "skills", "experience", "projects", "achievements", "contact"];

const Index = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [runnerPosition, setRunnerPosition] = useState(150);
  const [isRunning, setIsRunning] = useState(false);
  const [currentMilestone, setCurrentMilestone] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<Section>(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [backgroundOffset, setBackgroundOffset] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [collectedCoins, setCollectedCoins] = useState<Set<number>>(new Set());
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [coinCount, setCoinCount] = useState(0);

  // Coin collection handler
  const handleCoinCollect = (coinId: number) => {
    if (!collectedCoins.has(coinId)) {
      setCollectedCoins(new Set([...collectedCoins, coinId]));
      setCoinCount(prev => prev + 1);
      // Play coin sound effect
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZizcIGWi77eufTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkUALFF603+yoVRQKRaDf8r5sIQUsgs/y2Ik3CBlouu7sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZFAC1Rem+Drq1UUCkah3/K+bCAFLIHO8tmJNwgZZ7nt7J9NEAxQqOPwtmMcBjiS2PLMeSwFJHfH8N2RQAtVXpzg66tVFApGod/yvmwgBSyBzvLZiTcIGWe57eyfTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkUALVF6c4OurVRQKRqHf8r5sIAUsgs/y2Yk3CBlnue3sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZFAC1VerODrq1YUCkWg3/K+bCAFLIHO8tmJNwgZZ7nt7J9NEAxQqOPwtmMcBjiS2PLMeSwFJHfH8N2RQAtUXqzg66tWFApFoN/yvmwgBSyCz/LZiTcIGWe57eyfTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkUALVF6s4OurVhQKRaDf8r5sIAUsgs/y2Yk3CBlnue3sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZFAC1VesODrq1YUCkWg3/K+bCAFLIHP8tmJNwgZZ7nt7J9NEAxQqOPwtmMcBjiS2PLMeSwFJHfH8N2RQAtUXqzg66tWFApFoN/yvmwgBSyCz/LZiTcIGWe57eyfTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkUALVV6s4OurVhQKRaDf8r5sIAUsgs/y2Yk3CBlnue3sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZFAC1RerODrq1YUCkah3/K+bCAFLILP8tmJNwgZZ7nt7J9NEAxQqOPwtmMcBjiS2PLMeSwFJHfH8N2RQAtUXqzg66tWFApGod/yvmwgBSyCz/LZiTcIGWe57eyfTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkEALVV6s4OurVhQKRqHf8r5sIAUsgs/y2Yk3CBlnue3sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZFAC1VerODrq1YUCkah3/K+bCAFLILP8tmJNwgZZ7nt7J9NEAxQqOPwtmMcBjiS2PLMeSwFJHfH8N2RQAtUXqzg66tWFApGod/yvmwgBSyCz/LZiTcIGWe57eyfTRAMUKjj8LZjHAY4ktjyzHksBSR3x/DdkEALVF6s4OurVhQKRqHf8r5sIAUsgs/y2Yk3CBlnue3sn00QDFCo4/C2YxwGOJLY8sx5LAUkd8fw3ZBA==');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (!gameStarted || !isRunning) return;

    const runDuration = 3000; // 3 seconds for each section
    const startTime = Date.now();
    let hasJumped = false;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / runDuration, 1);
      
      // Move background instead of character going off screen
      setBackgroundOffset((prev) => prev + 3);
      
      // Keep runner in a visible position (slight movement for realism)
      const bounce = Math.sin(elapsed * 0.015) * 15;
      setRunnerPosition(150 + bounce);

      // Trigger jump at pipes (around 40% progress)
      if (progress > 0.4 && progress < 0.5 && !hasJumped) {
        setIsJumping(true);
        hasJumped = true;
        setTimeout(() => setIsJumping(false), 600);
      }

      if (progress >= 1) {
        setIsRunning(false);
        setShowLevelComplete(true);
        
        // Show level complete animation briefly before dialog
        setTimeout(() => {
          setShowLevelComplete(false);
          setDialogOpen(true);
          setCurrentSection(sections[currentMilestone]);
        }, 1000);
        
        clearInterval(interval);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [isRunning, currentMilestone, gameStarted]);

  const handleStart = () => {
    setGameStarted(true);
    setGameComplete(false);
    setCurrentMilestone(0);
    setRunnerPosition(150);
    setBackgroundOffset(0);
    setTimeout(() => {
      setIsRunning(true);
    }, 500);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setCurrentSection(null);
    
    // Award coins for completing the world
    setCoinCount(prev => prev + 10);

    if (currentMilestone < sections.length - 1) {
      setTimeout(() => {
        setCurrentMilestone((prev) => prev + 1);
        setIsRunning(true);
      }, 500);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    setGameStarted(false);
    setGameComplete(false);
    setCurrentMilestone(0);
    setRunnerPosition(150);
    setBackgroundOffset(0);
    setIsRunning(false);
    setDialogOpen(false);
    setCurrentSection(null);
    setCoinCount(0);
    setCollectedCoins(new Set());
  };

  return (
    <ParallaxBackground backgroundOffset={backgroundOffset} currentWorld={currentMilestone}>
      {!gameStarted && <StartScreen onStart={handleStart} />}
      
      {/* Game HUD with coin counter */}
      {gameStarted && !gameComplete && (
        <>
          <GameHUD currentMilestone={currentMilestone} />
          <div className="absolute top-6 right-6 z-40 animate-slide-in">
            <div className="bg-gradient-to-b from-[hsl(var(--primary))] to-[hsl(4_85%_48%)] border-4 border-black rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.5)] px-6 py-3 pixel-art flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[hsl(43_100%_70%)] to-[hsl(43_95%_50%)] rounded-full border-2 border-[hsl(43_80%_40%)] flex items-center justify-center text-sm font-bold animate-spin-slow">
                $
              </div>
              <div className="pixel-font text-xl text-primary-foreground">
                × {coinCount}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Level Complete Animation */}
      {showLevelComplete && (
        <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="animate-level-complete pixel-font text-6xl font-bold text-[hsl(var(--accent))] drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]" style={{
            textShadow: "0 0 40px hsl(var(--accent) / 0.9), 4px 4px 0px rgba(0,0,0,0.5)"
          }}>
            LEVEL {currentMilestone + 1} ★ COMPLETE!
          </div>
        </div>
      )}

      {/* Mario Elements with coin collection */}
      {gameStarted && !gameComplete && (
        <MarioElements 
          backgroundOffset={backgroundOffset} 
          onCoinCollect={handleCoinCollect}
          collectedCoins={collectedCoins}
        />
      )}

      {/* Runner with jump animation */}
      {gameStarted && !gameComplete && (
        <AnimatedRunner 
          isRunning={isRunning} 
          position={runnerPosition}
          isJumping={isJumping}
        />
      )}

      {/* Portfolio Dialog */}
      <PortfolioDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        section={currentSection}
        isLastSection={currentMilestone === sections.length - 1}
      />

      {/* Game Complete Screen - Castle ending */}
      {gameComplete && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-gradient-to-b from-[hsl(var(--game-sky-start))]/98 via-[hsl(194_85%_80%)]/98 to-[hsl(var(--game-sky-end))]/98 backdrop-blur-md">
          <div className="text-center space-y-10 animate-bounce-in px-4">
            {/* Victory fireworks effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-[hsl(var(--accent))] rounded-full animate-bounce"
                  style={{
                    left: `${10 + i * 12}%`,
                    top: `${20 + (i % 3) * 20}%`,
                    animationDelay: `${i * 0.2}s`,
                    boxShadow: "0 0 20px hsl(var(--accent))"
                  }}
                />
              ))}
            </div>

            <div className="space-y-6 relative z-10">
              <div className="text-8xl animate-bounce mb-4">🏰</div>
              <h1 className="text-6xl sm:text-8xl font-bold text-[hsl(var(--accent))] pixel-font animate-pulse" style={{
                textShadow: "6px 6px 0px hsl(0 0% 0% / 0.4), 0 0 40px hsl(var(--accent) / 0.8)",
                WebkitTextStroke: "3px hsl(var(--accent-foreground))"
              }}>
                QUEST COMPLETE!
              </h1>
              <div className="flex justify-center gap-4 text-5xl animate-bounce" style={{ animationDelay: "0.2s" }}>
                <span>⭐</span>
                <span>⭐</span>
                <span>⭐</span>
              </div>
              <div className="space-y-3 mt-6">
                <p className="text-2xl sm:text-3xl text-foreground retro-font font-bold">
                  Thank You Mario!
                </p>
                <p className="text-xl sm:text-2xl text-foreground/80 retro-font">
                  Your journey has been saved! 💾
                </p>
                <div className="text-3xl font-bold text-[hsl(var(--accent))] pixel-font mt-4">
                  COINS: {coinCount} × 💰
                </div>
              </div>
            </div>
            <button
              onClick={handleRestart}
              className="relative bg-gradient-to-b from-[hsl(142_50%_52%)] to-[hsl(142_45%_40%)] hover:from-[hsl(142_55%_60%)] hover:to-[hsl(142_50%_45%)] text-white font-bold px-12 py-8 text-2xl rounded-xl border-4 border-white shadow-[6px_6px_0px_rgba(0,0,0,0.4)] hover:shadow-[8px_8px_0px_rgba(0,0,0,0.5)] transition-all hover:scale-105 hover:-translate-y-1 active:translate-y-1 pixel-font z-10"
            >
              🔄 PLAY AGAIN 🔄
            </button>
          </div>
        </div>
      )}
    </ParallaxBackground>
  );
};

export default Index;
