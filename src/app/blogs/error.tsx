"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function BlogsError({ error, reset }: ErrorProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-danger-muted mb-5">
          <AlertTriangle className="h-7 w-7 text-danger" />
        </div>
        <h2 className="text-xl font-heading font-bold text-text-primary mb-2">
          Failed to load stories
        </h2>
        <p className="text-text-secondary text-sm max-w-md mx-auto mb-6">
          {error.message || "Something went wrong while loading blog posts."}
        </p>
        <Button
          variant="secondary"
          size="sm"
          onClick={reset}
          icon={<RefreshCw className="h-4 w-4" />}
        >
          Retry
        </Button>
      </div>
    </div>
  );
}
