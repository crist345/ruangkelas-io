export function ProgressRing({
  value,
  size = 76,
  stroke = 8,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const keliling = 2 * Math.PI * r;
  const sisa = keliling * (1 - Math.min(100, Math.max(0, value)) / 100);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `${Math.round(value)} persen`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E5EBF7" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#1D2F5C"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={keliling}
        strokeDashoffset={sisa}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset .5s cubic-bezier(.2,.8,.2,1)' }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#0A1332"
        fontWeight={600}
        fontSize={size * 0.26}
        style={{ fontFamily: '"Literata Variable", Georgia, serif' }}
      >
        {label ?? `${Math.round(value)}%`}
      </text>
    </svg>
  );
}
