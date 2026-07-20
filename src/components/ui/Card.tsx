interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverable = false,
}: CardProps) {
  return (
    <div
      className={`
        bg-surface-card border border-border-subtle rounded-xl p-6
        transition-all duration-300
        ${hoverable ? "hover:border-border-medium hover:bg-surface-elevated cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
