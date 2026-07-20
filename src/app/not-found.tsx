import Link from "next/link";
import { Ghost } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-elevated mb-6">
          <Ghost className="h-8 w-8 text-text-muted" />
        </div>
        <h2 className="text-2xl font-heading font-bold text-text-primary mb-3">
          Page not found
        </h2>
        <p className="text-text-secondary text-sm max-w-md mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/blogs">
          <Button variant="secondary">Back to stories</Button>
        </Link>
      </div>
    </div>
  );
}
