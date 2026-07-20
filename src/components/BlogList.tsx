"use client";

import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import { useBlogs } from "@/hooks/useBlogs";
import BlogCard from "@/components/BlogCard";
import SearchBar from "@/components/shared/SearchBar";
import SortControls from "@/components/shared/SortControls";
import EmptyState from "@/components/ui/EmptyState";

export default function BlogList() {
  const router = useRouter();
  const {
    filteredBlogs,
    searchQuery,
    sortBy,
    sortOrder,
    setSearchQuery,
    setSortBy,
    toggleSortOrder,
    blogs,
  } = useBlogs();

  // Truly empty: no blogs at all
  if (blogs.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <EmptyState
          icon={<BookOpen className="h-16 w-16" />}
          title="No stories yet"
          description="Be the first to share something. Your words matter."
          actionLabel="Write your first post"
          onAction={() => router.push("/blogs/create")}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-2">
          All Stories
        </h1>
        <p className="text-text-secondary text-sm">
          Discover posts from the community
        </p>
      </div>

      {/* Search & Sort Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
        <div className="flex-1 w-full sm:max-w-md">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <SortControls
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortByChange={setSortBy}
          onToggleOrder={toggleSortOrder}
        />
      </div>

      {/* Blog Grid or No Results */}
      {filteredBlogs.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-12 w-12" />}
          title="No matching posts"
          description={`No stories found for "${searchQuery}". Try a different search term.`}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
