"use client";

import { useEffect } from "react";
import { useBlogStore } from "@/store/blogStore";

export function useBlogs() {
  const store = useBlogStore();

  useEffect(() => {
    store.loadBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredBlogs = store.getFilteredBlogs();

  return {
    blogs: store.blogs,
    filteredBlogs,
    searchQuery: store.searchQuery,
    sortBy: store.sortBy,
    sortOrder: store.sortOrder,
    addBlog: store.addBlog,
    updateBlog: store.updateBlog,
    deleteBlog: store.deleteBlog,
    incrementViews: store.incrementViews,
    setSearchQuery: store.setSearchQuery,
    setSortBy: store.setSortBy,
    toggleSortOrder: store.toggleSortOrder,
    getBlogById: store.getBlogById,
    loadBlogs: store.loadBlogs,
  };
}
