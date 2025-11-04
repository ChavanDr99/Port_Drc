import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GraduationCap, Briefcase, Code, Award, Trophy, Mail } from "lucide-react";

interface PortfolioDialogProps {
  open: boolean;
  onClose: () => void;
  section: "education" | "skills" | "experience" | "projects" | "achievements" | "contact" | null;
  isLastSection?: boolean;
}

interface PortfolioItem {
  title: string;
  institution: string;
  period: string;
  description: string;
  highlights?: string[];
}

const sectionData = {
  education: {
    icon: GraduationCap,
    title: "Education",
    items: [
      {
        title: "B.Tech - Computer Science and Engineering",
        institution: "Veermata Jijabai Technological Institute (VJTI)",
        period: "2024 - 2027",
        description: "Currently pursuing Bachelor of Technology in Computer Science and Engineering at one of Mumbai's premier technical institutes.",
        highlights: ["Computer Science", "Software Engineering", "Mumbai, India"]
      },
      {
        title: "Diploma in Information Technology",
        institution: "Government Polytechnic Mumbai",
        period: "2021 - 2024",
        description: "Achieved 97.17% with 3rd Rank in Diploma. Recognized among Top 35 in Maharashtra state. Built strong foundation in programming and software development.",
        highlights: ["97.17% Score", "3rd Rank", "Top 35 in Maharashtra"]
      }
    ]
  },
  skills: {
    icon: Award,
    title: "Technical Skills",
    items: [
      {
        title: "Programming Languages",
        institution: "Java, JavaScript, HTML/CSS, SQL",
        period: "Expert Level",
        description: "Proficient in multiple programming languages with strong problem-solving skills. Solved 800+ questions on LeetCode, CodeChef, and Codeforces. Contest rating: 1050 at Codeforces and 2 Star at CodeChef.",
        highlights: ["Java", "JavaScript", "SQL", "800+ Problems Solved"]
      },
      {
        title: "Frameworks & Technologies",
        institution: "Spring Boot, React.js, Node.js, Tailwind CSS",
        period: "Advanced Level",
        description: "Full-stack development with modern frameworks and technologies. Experience with MySQL, MSSQL, MongoDB, Firebase. Built scalable applications with Spring Boot, Spring AI, and React ecosystem.",
        highlights: ["Spring Boot", "React", "Node.js", "MongoDB"]
      },
      {
        title: "Tools & Development",
        institution: "Docker, GitHub, Postman, VSCode, IntelliJ IDEA",
        period: "Proficient",
        description: "Experienced with containerization, version control, API testing, and modern development environments. Focus on writing clean, maintainable code with best practices.",
        highlights: ["Docker", "Git", "REST APIs", "DevOps"]
      }
    ]
  },
  experience: {
    icon: Briefcase,
    title: "Experience",
    items: [
      {
        title: "Software Developer Intern",
        institution: "Siemens Ltd",
        period: "Jan 2024 - Aug 2024",
        description: "Developed automated data management systems for Strategic Product Management division using Python, MSSQL, Docker, and MERN stack. Built PyQt5 desktop tool for automated report generation. Enhanced database performance and delivered production-ready applications supporting 500+ employees.",
        highlights: ["Python", "MSSQL", "Docker", "MERN Stack", "PyQt5"]
      },
      {
        title: "Software Engineer",
        institution: "Softel Technologies Inc.",
        period: "Dec 2023 - Jan 2024",
        description: "Delivered user interfaces and core functionality for SolarWinds project. Enhanced application stability, performance, and security. Collaborated with team members and clients for smooth project delivery and post-deployment support.",
        highlights: ["UI/UX Development", "Performance Optimization", "Client Collaboration"]
      }
    ]
  },
  projects: {
    icon: Code,
    title: "Projects",
    items: [
      {
        title: "MindSpring AI: Unified AI Hub",
        institution: "Spring Boot, Spring AI, React.js, Tailwind CSS",
        period: "Mar 2025 - Jun 2025",
        description: "AI-powered platform offering conversational intelligence, generative image synthesis, dynamic recipe recommendations, and automated audio transcription. Integrated Ollama, OpenAI, Stable Diffusion, and Whisper for multi-model inference with responsive React + Tailwind UI.",
        highlights: ["Spring Boot", "Spring AI", "OpenAI", "React.js"]
      },
      {
        title: "StudyBuddy: AI Learning Assistant",
        institution: "Electron, Next.js, Ollama, OpenAI, DeepSeek",
        period: "Sep 2024 - Nov 2024",
        description: "Cross-platform desktop tutor using Electron and Next.js. Implemented RAG-based learning assistance with smart search, real-time source parsing, and persistent local sessions. Privacy-first design enabling offline learning without API costs.",
        highlights: ["Electron", "Next.js", "RAG", "Privacy-First"]
      },
      {
        title: "CodeMaster Online Compiler",
        institution: "React.js, Node.js, MongoDB, Firebase",
        period: "Jan 2024 - 2025",
        description: "Multi-language online compiler supporting C++, Java, Python, and C with real-time execution. Designed 150+ practice problems with structured learning paths and student QA forum. Implemented progress tracking, analytics, and verifiable certification system.",
        highlights: ["Multi-Language Compiler", "150+ Problems", "Certification System"]
      }
    ]
  },
  achievements: {
    icon: Trophy,
    title: "Achievements",
    items: [
      {
        title: "Academic Excellence",
        institution: "Government Polytechnic Mumbai",
        period: "2021 - 2024",
        description: "Achieved 97.17% in Diploma with 3rd Rank. Recognized among Top 35 students in Maharashtra state. Demonstrated consistent academic excellence and dedication to learning.",
        highlights: ["97.17% Score", "3rd Rank", "Top 35 Maharashtra"]
      },
      {
        title: "Community Leadership",
        institution: "Hostel Developers Collective - VJTI",
        period: "2024 - Present",
        description: "Founding Member of Hostel Developers Collective. Established and mentored 50+ member coding community. Led development of 3 production systems supporting 700+ users.",
        highlights: ["50+ Members", "3 Production Systems", "700+ Users"]
      },
      {
        title: "Competitive Programming",
        institution: "LeetCode, CodeChef, Codeforces",
        period: "Ongoing",
        description: "Solved 800+ coding problems across multiple platforms. Achieved 1050 rating at Codeforces and 2 Star rating at CodeChef. Runner-up in Open Source Odyssey 2025 at VJTI.",
        highlights: ["800+ Problems", "Codeforces 1050", "2 Star CodeChef"]
      }
    ]
  },
  contact: {
    icon: Mail,
    title: "Contact Me",
    items: [
      {
        title: "Let's Connect!",
        institution: "Available for opportunities and collaboration",
        period: "Always Open",
        description: "I'm always interested in hearing about new opportunities, collaborations, or just connecting with fellow developers. Feel free to reach out through any of the channels below!",
        highlights: ["Open to Opportunities", "Available for Freelance", "Happy to Network"]
      },
      {
        title: "Email",
        institution: "drchavan_b23@ce.vjti.ac.in",
        period: "Primary Contact",
        description: "Best way to reach me for professional inquiries, project collaborations, or job opportunities. I typically respond within 24 hours.",
        highlights: ["Professional Inquiries", "Quick Response"]
      },
      {
        title: "Social & Professional",
        institution: "GitHub • LinkedIn • Portfolio",
        period: "Connect Online",
        description: "Check out my GitHub for open-source contributions and projects. Connect on LinkedIn for professional networking. Visit my portfolio for more detailed information about my work.",
        highlights: ["GitHub", "LinkedIn", "Portfolio Website"]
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
              <p className="text-foreground/90 leading-relaxed text-lg retro-font mb-3">
                {item.description}
              </p>
              {item.highlights && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {item.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-sm font-bold bg-[hsl(var(--accent))]/20 text-[hsl(var(--primary))] border-2 border-[hsl(var(--primary))]/30 rounded-md pixel-font"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              )}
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
