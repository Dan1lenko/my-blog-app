"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-danger-muted mb-6">
          <AlertTriangle className="h-8 w-8 text-danger" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-text-primary mb-3">
          Something went wrong
        </h2>
        <p className="text-text-secondary text-sm max-w-md mb-6">
          {error.message || "An unexpected error occurred. Please try again."}
        </p>
        <Button
          variant="secondary"
          onClick={reset}
          icon={<RefreshCw className="h-4 w-4" />}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
