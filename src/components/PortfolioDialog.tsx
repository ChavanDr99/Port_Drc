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
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto animate-bounce-in bg-gradient-to-br from-card via-card to-card/95 backdrop-blur-xl border-4 border-primary/20 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-3xl sm:text-4xl pixel-font text-primary">
            <Icon className="w-10 h-10 text-primary animate-pulse" />
            {data.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {data.items.map((item, index) => (
            <div
              key={index}
              className="p-5 rounded-xl border-4 border-primary/30 bg-gradient-to-br from-background to-background/80 hover:border-primary hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                <h3 className="font-bold text-xl sm:text-2xl text-primary">{item.title}</h3>
                <span className="text-sm text-primary-foreground font-bold px-3 py-1.5 bg-primary rounded-lg shadow-[var(--shadow-pixel)]">
                  {item.period}
                </span>
              </div>
              <p className="text-accent font-bold mb-3 text-lg">{item.institution}</p>
              <p className="text-foreground/90 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-6">
          <Button
            onClick={onClose}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 text-lg shadow-[var(--shadow-pixel)] hover:shadow-[var(--shadow-glow)] transition-all"
          >
            {isLastSection ? "Complete Journey 🏁" : "Continue Adventure →"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
