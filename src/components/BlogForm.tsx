"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { blogSchema, type BlogFormData } from "@/lib/validation";
import { useBlogs } from "@/hooks/useBlogs";
import { useAuthStore } from "@/store/authStore";
import Input from "@/components/ui/Input";
import TextArea from "@/components/ui/TextArea";
import Button from "@/components/ui/Button";

interface BlogFormProps {
  mode: "create" | "edit";
}

export default function BlogForm({ mode }: BlogFormProps) {
  const params = useParams();
  const router = useRouter();
  const { addBlog, updateBlog, getBlogById, loadBlogs } = useBlogs();
  const user = useAuthStore((state) => state.user);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const blogId = params?.id as string | undefined;
  const isEdit = mode === "edit";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BlogFormData>({
    resolver: zodResolver(blogSchema),
  });

  // Load blog data for edit mode
  useEffect(() => {
    if (isEdit && blogId) {
      loadBlogs();
    }
  }, [isEdit, blogId, loadBlogs]);

  useEffect(() => {
    if (isEdit && blogId) {
      const blog = getBlogById(blogId);
      if (blog) {
        // Check if user is the author
        if (user && blog.authorEmail !== user.email) {
          router.replace("/blogs");
          return;
        }
        reset({ title: blog.title, content: blog.content });
      }
    }
  }, [isEdit, blogId, getBlogById, reset, user, router]);

  const onSubmit = (data: BlogFormData) => {
    if (!user) return;

    setIsSubmitting(true);

    setTimeout(() => {
      if (isEdit && blogId) {
        updateBlog(blogId, data.title, data.content);
        router.push(`/blogs/${blogId}`);
      } else {
        addBlog(data.title, data.content, user.email);
        router.push("/blogs");
      }
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Back link */}
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to stories
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-2">
          {isEdit ? "Edit story" : "Write a new story"}
        </h1>
        <p className="text-text-secondary text-sm">
          {isEdit
            ? "Update your story below"
            : "Share your thoughts with the world"}
        </p>
      </div>

      {/* Form */}
      <div className="bg-surface-card border border-border-subtle rounded-2xl p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Title"
            type="text"
            placeholder="Give your story a compelling title"
            error={errors.title?.message}
            {...register("title")}
          />

          <TextArea
            label="Content"
            placeholder="Tell your story..."
            rows={12}
            error={errors.content?.message}
            {...register("content")}
          />

          <div className="flex items-center justify-end gap-3 pt-4">
            <Button
              variant="ghost"
              type="button"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              icon={
                isEdit ? (
                  <Save className="h-4 w-4" />
                ) : (
                  <Send className="h-4 w-4" />
                )
              }
            >
              {isEdit ? "Save changes" : "Publish"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
