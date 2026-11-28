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
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-2 py-0.5 rounded bg-[#272727] border border-[#313131] caption-4 text-white"
        >
          {skill}
        </span>
      ))}
    </div>
  );
}
