export function ProgressRing({
  percent,
  size = 64,
  label,
}: {
  percent: number;
  size?: number;
  label?: string;
}) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, percent) / 100) * circumference;

  return (
    <div className="inline-flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="-rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#FFF3E8"
            strokeWidth="6"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F97316"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="font-stat absolute inset-0 flex items-center justify-center text-xs font-extrabold text-[#0F172A]">
          {percent}%
        </span>
      </div>
      {label && <span className="mt-1 text-[11px] font-semibold text-[#64748B]">{label}</span>}
    </div>
  );
}
