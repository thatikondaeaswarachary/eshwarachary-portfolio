interface SkillBadgesProps {
  skills?: string[];
  className?: string;
}

export default function SkillBadges({
  skills,
  className = "mt-3",
}: SkillBadgesProps): React.JSX.Element | null {
  if (!skills || skills.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-500/30 text-purple-200 text-xs"
        >
          {skill}
        </span>
      ))}
    </div>
  );
}
