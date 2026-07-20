import GradientLine from "./GradientLine";

interface HeaderProps {
  children?: React.ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface-primary/80 backdrop-blur-lg border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/blogs" className="flex items-center gap-3 group">
            <span className="text-2xl font-heading font-bold text-text-primary tracking-tight group-hover:text-accent transition-colors duration-200">
              Inkwell
            </span>
            <span className="hidden sm:block text-xs text-text-muted uppercase tracking-[0.2em] mt-1">
              Where stories live
            </span>
          </a>

          {/* Navigation slot */}
          {children}
        </div>
      </div>
      <GradientLine />
    </header>
  );
}
