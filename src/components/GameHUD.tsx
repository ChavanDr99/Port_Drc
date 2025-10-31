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
      <div className="bg-card/95 backdrop-blur-sm border-4 border-foreground rounded-lg shadow-[var(--shadow-pixel)] px-4 py-2">
        <div className="flex items-center gap-4">
          <div className="pixel-font text-xs text-primary">LEVEL</div>
          <div className="flex gap-2">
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
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                      isCompleted
                        ? "bg-primary border-primary"
                        : isActive
                        ? "bg-accent border-accent animate-pulse"
                        : "bg-muted border-border"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isCompleted || isActive
                          ? "text-white"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  {isActive && (
                    <div className="text-[10px] font-bold text-foreground whitespace-nowrap">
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
