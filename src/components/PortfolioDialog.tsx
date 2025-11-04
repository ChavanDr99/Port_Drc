import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, Code, Award } from "lucide-react";

interface PortfolioDialogProps {
  open: boolean;
  onClose: () => void;
  section: "education" | "experience" | "projects" | "skills" | null;
  isLastSection?: boolean;
}

const sectionData = {
  education: {
    icon: GraduationCap,
    title: "Education",
    items: [
      {
        title: "Bachelor of Computer Science",
        institution: "University Name",
        period: "2018 - 2022",
        description: "Graduated with honors, specialized in Software Engineering"
      },
      {
        title: "Full Stack Development Certificate",
        institution: "Online Academy",
        period: "2022",
        description: "Comprehensive training in modern web technologies"
      }
    ]
  },
  experience: {
    icon: Briefcase,
    title: "Experience",
    items: [
      {
        title: "Senior Developer",
        institution: "Tech Company Inc.",
        period: "2022 - Present",
        description: "Leading development of scalable web applications, mentoring junior developers"
      },
      {
        title: "Junior Developer",
        institution: "StartUp Co.",
        period: "2021 - 2022",
        description: "Built responsive web applications using React and Node.js"
      }
    ]
  },
  projects: {
    icon: Code,
    title: "Projects",
    items: [
      {
        title: "E-Commerce Platform",
        institution: "Personal Project",
        period: "2024",
        description: "Full-stack e-commerce solution with payment integration and admin panel"
      },
      {
        title: "Task Management App",
        institution: "Open Source",
        period: "2023",
        description: "Collaborative task management tool with real-time updates"
      },
      {
        title: "Portfolio Website",
        institution: "Freelance",
        period: "2023",
        description: "Modern portfolio website with game-style interactions"
      }
    ]
  },
  skills: {
    icon: Award,
    title: "Skills",
    items: [
      {
        title: "Frontend Development",
        institution: "React, TypeScript, Tailwind CSS",
        period: "Expert Level",
        description: "Building responsive and performant user interfaces"
      },
      {
        title: "Backend Development",
        institution: "Node.js, PostgreSQL, REST APIs",
        period: "Advanced Level",
        description: "Designing scalable backend architectures"
      },
      {
        title: "Tools & DevOps",
        institution: "Git, Docker, CI/CD",
        period: "Proficient",
        description: "Modern development workflow and deployment"
      }
    ]
  }
};

export const PortfolioDialog = ({ open, onClose, section, isLastSection = false }: PortfolioDialogProps) => {
  if (!section) return null;

  const data = sectionData[section];
  const Icon = data.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto animate-bounce-in bg-gradient-to-br from-[hsl(35_20%_98%)] via-[hsl(35_15%_96%)] to-[hsl(35_20%_98%)] backdrop-blur-xl border-8 border-[hsl(var(--primary))] shadow-[8px_8px_0px_rgba(0,0,0,0.3)] pixel-art rounded-xl">
        <DialogHeader className="border-b-4 border-[hsl(var(--primary))] pb-4">
          <DialogTitle className="flex items-center gap-4 text-4xl sm:text-5xl pixel-font text-[hsl(var(--primary))]">
            <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(43_95%_50%)] border-4 border-[hsl(43_70%_35%)] rounded-lg flex items-center justify-center animate-pulse shadow-[4px_4px_0px_rgba(0,0,0,0.3)]">
              <Icon className="w-9 h-9 text-[hsl(43_60%_25%)]" />
            </div>
            {data.title.toUpperCase()}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-6 pr-2">
          {data.items.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border-4 border-[hsl(var(--primary))]/40 bg-gradient-to-br from-white to-[hsl(35_15%_96%)] hover:border-[hsl(var(--primary))] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 shadow-[4px_4px_0px_rgba(0,0,0,0.15)] hover:shadow-[6px_6px_0px_rgba(0,0,0,0.2)] pixel-art group"
            >
              <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
                <h3 className="font-bold text-2xl sm:text-3xl text-[hsl(var(--primary))] retro-font group-hover:text-[hsl(4_95%_65%)] transition-colors">
                  {item.title}
                </h3>
                <span className="text-base text-white font-bold px-4 py-2 bg-gradient-to-b from-[hsl(var(--accent))] to-[hsl(43_95%_50%)] border-3 border-[hsl(43_70%_35%)] rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.3)] pixel-font">
                  {item.period}
                </span>
              </div>
              <p className="text-[hsl(var(--primary))] font-bold mb-3 text-xl retro-font flex items-center gap-2">
                <span className="text-2xl">📍</span>
                {item.institution}
              </p>
              <p className="text-foreground/90 leading-relaxed text-lg retro-font">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-8 pt-4 border-t-4 border-[hsl(var(--primary))]">
          <Button
            onClick={onClose}
            className="bg-gradient-to-b from-[hsl(142_50%_52%)] to-[hsl(142_45%_40%)] hover:from-[hsl(142_55%_60%)] hover:to-[hsl(142_50%_45%)] text-white font-bold px-10 py-7 text-2xl border-4 border-white rounded-xl shadow-[6px_6px_0px_rgba(0,0,0,0.4)] hover:shadow-[8px_8px_0px_rgba(0,0,0,0.5)] transition-all hover:scale-105 hover:-translate-y-1 active:translate-y-1 pixel-font"
          >
            {isLastSection ? "🏁 TO THE CASTLE! 🏰" : "➡️ CONTINUE ➡️"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
