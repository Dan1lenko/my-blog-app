import type { Metadata } from "next";
import BlogForm from "@/components/BlogForm";

export const metadata: Metadata = {
  title: "Write a Story",
  description: "Create a new story on Inkwell.",
};

export default function CreateBlogPage() {
  return <BlogForm mode="create" />;
}
