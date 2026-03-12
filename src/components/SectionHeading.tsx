interface Props {
  label: string;
  className?: string;
}

export default function SectionHeading({ label, className = '' }: Props) {
  return (
    <h2
      className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 ${className}`}
    >
      {label}
    </h2>
  );
}
