interface SafetyBadgeProps {
  status: 'safe' | 'moderate' | 'danger';
}

export function SafetyBadge({ status }: SafetyBadgeProps) {
  const config = {
    safe: {
      bg: 'bg-[#22C55E]/20',
      text: 'text-[#22C55E]',
      label: '🟢 Safe',
    },
    moderate: {
      bg: 'bg-[#FACC15]/20',
      text: 'text-[#FACC15]',
      label: '🟡 Moderate',
    },
    danger: {
      bg: 'bg-[#DC2626]/20',
      text: 'text-[#DC2626]',
      label: '🔴 High Alert',
    },
  };

  const { bg, text, label } = config[status];

  return (
    <div className={`${bg} ${text} px-4 py-2 rounded-full inline-flex items-center gap-2`}>
      <span className="font-semibold">{label}</span>
    </div>
  );
}
