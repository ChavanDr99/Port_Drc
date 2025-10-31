import flagImg from "@/assets/flag.png";

interface MilestoneProps {
  position: number;
  label: string;
}

export const Milestone = ({ position, label }: MilestoneProps) => {
  return (
    <div
      className="absolute bottom-24 flex flex-col items-center gap-2"
      style={{ left: `${position}px` }}
    >
      <img
        src={flagImg}
        alt={label}
        className="w-16 h-16 object-contain animate-float"
        style={{ imageRendering: "pixelated" }}
      />
      <div className="bg-primary text-primary-foreground px-3 py-1 rounded-md font-bold text-sm shadow-[var(--shadow-pixel)]">
        {label}
      </div>
    </div>
  );
};
