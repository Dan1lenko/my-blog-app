"use client";

import { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, Calendar, ArrowLeft, Pencil, User } from "lucide-react";
import { useBlogs } from "@/hooks/useBlogs";
import { useAuthStore } from "@/store/authStore";
import { formatDate } from "@/lib/formatDate";
import Button from "@/components/ui/Button";
import DeleteBlogButton from "@/components/DeleteBlogButton";

export default function BlogDetail() {
  const params = useParams();
  const router = useRouter();
  const { getBlogById, incrementViews, loadBlogs } = useBlogs();
  const user = useAuthStore((state) => state.user);
  const viewIncremented = useRef(false);

  const blogId = params.id as string;

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const blog = getBlogById(blogId);

  // Increment views once on mount
  useEffect(() => {
    if (blog && !viewIncremented.current) {
      incrementViews(blogId);
      viewIncremented.current = true;
    }
  }, [blog, blogId, incrementViews]);

  if (!blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-center animate-fade-in">
        <h2 className="text-2xl font-heading font-bold text-text-primary mb-3">
          Post not found
        </h2>
        <p className="text-text-secondary mb-6">
          This story may have been removed or doesn&apos;t exist.
        </p>
        <Button variant="secondary" onClick={() => router.push("/blogs")}>
          Back to stories
        </Button>
      </div>
    );
  }

  const isAuthor = user?.email === blog.authorEmail;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Back link */}
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        All stories
      </Link>

      {/* Article header */}
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-text-primary leading-tight mb-6">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {blog.authorEmail}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDate(blog.createdAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="h-4 w-4" />
            {blog.views + 1} views
          </span>
        </div>

        {/* Author actions */}
        {isAuthor && (
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border-subtle">
            <Link href={`/blogs/${blog.id}/edit`}>
              <Button
                variant="secondary"
                size="sm"
                icon={<Pencil className="h-4 w-4" />}
              >
                Edit
              </Button>
            </Link>
            <DeleteBlogButton blogId={blog.id} />
          </div>
        )}
      </header>

      {/* Gradient separator */}
      <div className="gradient-line mb-8" />

      {/* Article content */}
      <article className="prose-custom">
        {blog.content.split("\n").map((paragraph, index) => (
          <p
            key={index}
            className="text-text-primary/90 leading-relaxed text-base mb-4"
          >
            {paragraph}
          </p>
        ))}
      </article>
    </div>
  );
}
