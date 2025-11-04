import { GraduationCap, Briefcase, Code, Award, Trophy, Mail } from "lucide-react";

interface GameHUDProps {
  currentMilestone: number;
}

const sections = [
  { icon: GraduationCap, label: "Education", color: "text-blue-500" },
  { icon: Award, label: "Skills", color: "text-yellow-500" },
  { icon: Briefcase, label: "Experience", color: "text-green-500" },
  { icon: Code, label: "Projects", color: "text-purple-500" },
  { icon: Trophy, label: "Achievements", color: "text-orange-500" },
  { icon: Mail, label: "Contact", color: "text-pink-500" },
];

export const GameHUD = ({ currentMilestone }: GameHUDProps) => {
  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 animate-slide-in">
      <div className="bg-gradient-to-b from-[hsl(var(--primary))] to-[hsl(4_85%_48%)] backdrop-blur-sm border-4 border-[hsl(0_0%_0%)] rounded-lg shadow-[6px_6px_0px_rgba(0,0,0,0.5)] px-8 py-4 pixel-art">
        <div className="flex items-center gap-6">
          <div className="pixel-font text-base text-primary-foreground font-bold drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)] tracking-wider">
            WORLD 1-{currentMilestone + 1}
          </div>
          <div className="h-8 w-1 bg-primary-foreground/30" />
          <div className="flex gap-4">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = index === currentMilestone;
              const isCompleted = index < currentMilestone;

              return (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-2 transition-all duration-300 ${
                    isActive ? "scale-125 -translate-y-1" : ""
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-lg border-4 flex items-center justify-center transition-all duration-300 shadow-[4px_4px_0px_rgba(0,0,0,0.4)] pixel-art relative ${
                      isCompleted
                        ? "bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(43_95%_50%)] border-[hsl(43_80%_40%)]"
                        : isActive
                        ? "bg-gradient-to-br from-white to-[hsl(var(--secondary))] border-white animate-pulse"
                        : "bg-gradient-to-br from-[hsl(var(--muted))] to-[hsl(220_15%_75%)] border-[hsl(var(--muted-foreground))] opacity-50"
                    }`}
                    style={isActive ? {
                      boxShadow: "0 0 20px hsl(var(--secondary) / 0.8), 4px 4px 0px rgba(0,0,0,0.4)"
                    } : {}}
                  >
                    <Icon
                      className={`w-7 h-7 transition-all ${
                        isCompleted
                          ? "text-[hsl(43_60%_25%)] drop-shadow-[2px_2px_0px_rgba(0,0,0,0.3)]"
                          : isActive
                          ? "text-[hsl(var(--primary))] drop-shadow-[2px_2px_0px_rgba(255,255,255,0.5)]"
                          : "text-muted-foreground"
                      }`}
                    />
                    {isCompleted && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-[hsl(142_50%_45%)] border-2 border-white rounded-full flex items-center justify-center text-white text-xs pixel-font shadow-[2px_2px_0px_rgba(0,0,0,0.4)]">
                        ✓
                      </div>
                    )}
                  </div>
                  {isActive && (
                    <div className="text-xs font-bold text-primary-foreground whitespace-nowrap pixel-font drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)] animate-bounce">
                      {section.label.toUpperCase()}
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
