import type { Metadata } from "next";
import BlogForm from "@/components/BlogForm";

export const metadata: Metadata = {
  title: "Edit Story",
  description: "Edit your story on Inkwell.",
};

export default function EditBlogPage() {
  return <BlogForm mode="edit" />;
}
