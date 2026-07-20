"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const { user, isAuthenticated, isHydrated, logoutAndRedirect } = useAuth();
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  if (!isHydrated || !isAuthenticated) return null;

  const navLinks = [
    { href: "/blogs", label: "All Posts" },
    { href: "/blogs/create", label: "Write", icon: <PenLine className="h-4 w-4" /> },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`
              flex items-center gap-1.5 text-sm font-medium transition-colors duration-200
              ${pathname === link.href ? "text-accent" : "text-text-secondary hover:text-text-primary"}
            `}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}

        <div className="h-5 w-px bg-border-subtle" />

        <span className="text-sm text-text-muted truncate max-w-[160px]">
          {user?.email}
        </span>

        <Button
          variant="ghost"
          size="sm"
          icon={<LogOut className="h-4 w-4" />}
          onClick={logoutAndRedirect}
        >
          Logout
        </Button>
      </nav>

      {/* Mobile Toggle */}
      <button
        className="md:hidden text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-surface-card border-b border-border-subtle md:hidden animate-slide-down">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                  transition-colors duration-200
                  ${pathname === link.href
                    ? "text-accent bg-accent-muted"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
                  }
                `}
                onClick={() => setIsMobileOpen(false)}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}

            <div className="gradient-line my-3" />

            <div className="flex items-center justify-between px-3">
              <span className="text-sm text-text-muted truncate">
                {user?.email}
              </span>
              <Button
                variant="ghost"
                size="sm"
                icon={<LogOut className="h-4 w-4" />}
                onClick={logoutAndRedirect}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
