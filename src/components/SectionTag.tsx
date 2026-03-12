interface Props {
  label: string;
  className?: string;
}

export default function SectionTag({ label, className = '' }: Props) {
  return (
    <span
      className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4 ${className}`}
    >
      {label}
    </span>
  );
}
