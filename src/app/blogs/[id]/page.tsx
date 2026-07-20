import type { Metadata } from "next";
import BlogDetail from "@/components/BlogDetail";

export const metadata: Metadata = {
  title: "Story",
  description: "Read the full story on Inkwell.",
};

export default function BlogDetailPage() {
  return <BlogDetail />;
}
