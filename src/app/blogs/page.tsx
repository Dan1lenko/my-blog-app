import type { Metadata } from "next";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "All Stories",
  description: "Browse all stories and posts on Inkwell.",
};

export default function BlogsPage() {
  return <BlogList />;
}
