import { useState, useEffect } from "react";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { AnimatedRunner } from "@/components/AnimatedRunner";
import { PortfolioDialog } from "@/components/PortfolioDialog";
import { StartScreen } from "@/components/StartScreen";
import { GameHUD } from "@/components/GameHUD";
import { MarioElements } from "@/components/MarioElements";

type Section = "education" | "experience" | "projects" | "skills" | null;

const sections: Section[] = ["education", "experience", "projects", "skills"];

const Index = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [runnerPosition, setRunnerPosition] = useState(150);
  const [isRunning, setIsRunning] = useState(false);
  const [currentMilestone, setCurrentMilestone] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<Section>(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [backgroundOffset, setBackgroundOffset] = useState(0);

  useEffect(() => {
    if (!gameStarted || !isRunning) return;

    const runDuration = 2000; // 2 seconds
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / runDuration, 1);
      
      // Move background instead of character going off screen
      setBackgroundOffset((prev) => prev + 2);
      
      // Keep runner in a visible position (slight movement for realism)
      const bounce = Math.sin(elapsed * 0.01) * 20;
      setRunnerPosition(150 + bounce);

      if (progress >= 1) {
        setIsRunning(false);
        setDialogOpen(true);
        setCurrentSection(sections[currentMilestone]);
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
  };

  return (
    <ParallaxBackground backgroundOffset={backgroundOffset}>
      {!gameStarted && <StartScreen onStart={handleStart} />}
      
      {/* Game HUD */}
      {gameStarted && !gameComplete && <GameHUD currentMilestone={currentMilestone} />}

      {/* Mario Elements - decorative only */}
      {gameStarted && !gameComplete && <MarioElements backgroundOffset={backgroundOffset} />}

      {/* Runner */}
      {gameStarted && !gameComplete && (
        <AnimatedRunner isRunning={isRunning} position={runnerPosition} />
      )}

      {/* Portfolio Dialog */}
      <PortfolioDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        section={currentSection}
        isLastSection={currentMilestone === sections.length - 1}
      />

      {/* Game Complete Screen */}
      {gameComplete && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-gradient-to-b from-[hsl(var(--game-sky-start))]/95 to-[hsl(var(--game-sky-end))]/95 backdrop-blur-sm">
          <div className="text-center space-y-8 animate-bounce-in px-4">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-7xl font-bold text-primary pixel-font" style={{
                textShadow: "4px 4px 0px hsl(var(--foreground) / 0.3)"
              }}>
                GAME COMPLETE!
              </h1>
              <p className="text-xl sm:text-2xl text-foreground">
                Thanks for exploring my portfolio journey!
              </p>
            </div>
            <button
              onClick={handleRestart}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 text-xl rounded-lg shadow-[var(--shadow-pixel)] hover:shadow-[var(--shadow-glow)] transition-all hover:scale-105 border-4 border-foreground"
            >
              🔄 RESTART
            </button>
          </div>
        </div>
      )}
    </ParallaxBackground>
  );
};

export default Index;
