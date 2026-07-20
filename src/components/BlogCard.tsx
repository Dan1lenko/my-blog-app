"use client";

import Link from "next/link";
import { Eye, Calendar } from "lucide-react";
import type { Blog } from "@/types/blog";
import { timeAgo } from "@/lib/formatDate";
import Card from "@/components/ui/Card";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link href={`/blogs/${blog.id}`} className="block group">
      <Card hoverable className="h-full">
        <article className="flex flex-col h-full">
          {/* Title */}
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-200">
            {blog.title}
          </h2>

          {/* Content preview */}
          <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
            {blog.content}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
            <span className="text-xs text-text-muted truncate max-w-[140px]">
              {blog.authorEmail}
            </span>

            <div className="flex items-center gap-3 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {blog.views}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {timeAgo(blog.createdAt)}
              </span>
            </div>
          </div>
        </article>
      </Card>
    </Link>
  );
}
