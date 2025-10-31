import { useState, useEffect } from "react";
import { ParallaxBackground } from "@/components/ParallaxBackground";
import { AnimatedRunner } from "@/components/AnimatedRunner";
import { Milestone } from "@/components/Milestone";
import { PortfolioDialog } from "@/components/PortfolioDialog";
import { StartScreen } from "@/components/StartScreen";
import { GameHUD } from "@/components/GameHUD";

type Section = "education" | "experience" | "projects" | "skills" | null;

const milestones = [
  { position: 400, section: "education" as Section, label: "Education" },
  { position: 800, section: "experience" as Section, label: "Experience" },
  { position: 1200, section: "projects" as Section, label: "Projects" },
  { position: 1600, section: "skills" as Section, label: "Skills" },
];

const Index = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [runnerPosition, setRunnerPosition] = useState(100);
  const [isRunning, setIsRunning] = useState(false);
  const [currentMilestone, setCurrentMilestone] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<Section>(null);

  useEffect(() => {
    if (!gameStarted || !isRunning) return;

    const targetPosition = milestones[currentMilestone]?.position;
    if (!targetPosition) return;

    const interval = setInterval(() => {
      setRunnerPosition((prev) => {
        if (prev >= targetPosition - 50) {
          setIsRunning(false);
          setDialogOpen(true);
          setCurrentSection(milestones[currentMilestone].section);
          clearInterval(interval);
          return targetPosition - 50;
        }
        return prev + 3;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isRunning, currentMilestone, gameStarted]);

  const handleStart = () => {
    setGameStarted(true);
    setTimeout(() => {
      setIsRunning(true);
    }, 500);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setCurrentSection(null);

    if (currentMilestone < milestones.length - 1) {
      setTimeout(() => {
        setCurrentMilestone((prev) => prev + 1);
        setIsRunning(true);
      }, 500);
    }
  };

  return (
    <ParallaxBackground>
      {!gameStarted && <StartScreen onStart={handleStart} />}
      
      {/* Game HUD */}
      {gameStarted && <GameHUD currentMilestone={currentMilestone} />}

      {/* Milestones */}
      {gameStarted && milestones.map((milestone, index) => (
        <Milestone
          key={index}
          position={milestone.position}
          label={milestone.label}
        />
      ))}

      {/* Runner */}
      {gameStarted && (
        <AnimatedRunner isRunning={isRunning} position={runnerPosition} />
      )}

      {/* Portfolio Dialog */}
      <PortfolioDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        section={currentSection}
      />
    </ParallaxBackground>
  );
};

export default Index;
