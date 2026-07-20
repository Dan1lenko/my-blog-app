interface GradientLineProps {
  className?: string;
}

export default function GradientLine({ className = "" }: GradientLineProps) {
  return <div className={`gradient-line w-full ${className}`} />;
}
