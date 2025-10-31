import { GraduationCap, Briefcase, Code, Award } from "lucide-react";

interface GameHUDProps {
  currentMilestone: number;
}

const sections = [
  { icon: GraduationCap, label: "Education", color: "text-blue-500" },
  { icon: Briefcase, label: "Experience", color: "text-green-500" },
  { icon: Code, label: "Projects", color: "text-purple-500" },
  { icon: Award, label: "Skills", color: "text-yellow-500" },
];

export const GameHUD = ({ currentMilestone }: GameHUDProps) => {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 animate-slide-in">
      <div className="bg-gradient-to-r from-card/95 via-background/95 to-card/95 backdrop-blur-md border-4 border-primary/40 rounded-xl shadow-[var(--shadow-glow)] px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="pixel-font text-lg text-destructive font-bold drop-shadow-lg">LEVEL</div>
          <div className="flex gap-3">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = index === currentMilestone;
              const isCompleted = index < currentMilestone;

              return (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-1 transition-all ${
                    isActive ? "scale-110" : ""
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all shadow-lg ${
                      isCompleted
                        ? "bg-accent border-accent/70"
                        : isActive
                        ? "bg-primary border-primary/70 animate-pulse shadow-[var(--shadow-glow)]"
                        : "bg-muted/50 border-muted opacity-60"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isCompleted || isActive
                          ? "text-white drop-shadow-lg"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  {isActive && (
                    <div className="text-xs font-bold text-foreground whitespace-nowrap pixel-font">
                      {section.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
