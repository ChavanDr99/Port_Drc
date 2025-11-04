import { Button } from "@/components/ui/button";
import { Play, Mail } from "lucide-react";

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen = ({ onStart }: StartScreenProps) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-50 bg-gradient-to-b from-[hsl(var(--game-sky-start))]/95 to-[hsl(var(--game-sky-end))]/95 backdrop-blur-sm">
      <div className="text-center space-y-8 animate-bounce-in px-4">
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-primary pixel-font leading-relaxed" style={{
            textShadow: "4px 4px 0px hsl(var(--foreground) / 0.3)"
          }}>
            DIPESH CHAVAN
          </h1>
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-destructive pixel-font">
            SOFTWARE DEVELOPER QUEST
          </div>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground pixel-font">
            🎮 PRESS START 🎮
          </h2>
          <p className="text-base sm:text-lg text-foreground/90 retro-font">
            B.Tech CSE Student | Full-Stack Developer | AI Enthusiast
          </p>
          <p className="text-sm sm:text-base text-foreground/70 retro-font">
            Run through 6 worlds: Education, Skills, Experience, Projects, Achievements & Contact
          </p>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            onClick={onStart}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 sm:px-8 py-5 sm:py-6 text-lg sm:text-xl shadow-[var(--shadow-pixel)] hover:shadow-[var(--shadow-glow)] transition-all hover:scale-105"
          >
            <Play className="mr-2 w-5 h-5 sm:w-6 sm:h-6" />
            START GAME
          </Button>
          {/* <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-6 sm:px-8 py-5 sm:py-6 text-lg sm:text-xl border-4 border-foreground shadow-[var(--shadow-pixel)] hover:shadow-[var(--shadow-glow)] transition-all hover:scale-105"
            onClick={() => window.location.href = 'mailto:drchavan_b23@ce.vjti.ac.in'}
          >
            <Mail className="mr-2 w-5 h-5 sm:w-6 sm:h-6" />
            CONTACT
          </Button> */}
        </div>
      </div>
    </div>
  );
};
