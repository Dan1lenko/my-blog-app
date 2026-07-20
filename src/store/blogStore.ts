import { create } from "zustand";
import type { Blog } from "@/types/blog";
import { getBlogs, saveBlogs } from "@/lib/storage";
import { generateId } from "@/lib/generateId";

type SortField = "date" | "views";
type SortOrder = "asc" | "desc";

interface BlogState {
  blogs: Blog[];
  searchQuery: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}

interface BlogActions {
  loadBlogs: () => void;
  addBlog: (title: string, content: string, authorEmail: string) => void;
  updateBlog: (id: string, title: string, content: string) => void;
  deleteBlog: (id: string) => void;
  incrementViews: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (field: SortField) => void;
  toggleSortOrder: () => void;
  getBlogById: (id: string) => Blog | undefined;
  getFilteredBlogs: () => Blog[];
}

type BlogStore = BlogState & BlogActions;

export const useBlogStore = create<BlogStore>((set, get) => ({
  blogs: [],
  searchQuery: "",
  sortBy: "date",
  sortOrder: "desc",

  loadBlogs: () => {
    const blogs = getBlogs();
    set({ blogs });
  },

  addBlog: (title: string, content: string, authorEmail: string) => {
    const newBlog: Blog = {
      id: generateId(),
      title,
      content,
      authorEmail,
      createdAt: new Date().toISOString(),
      views: 0,
    };

    const blogs = [...get().blogs, newBlog];
    saveBlogs(blogs);
    set({ blogs });
  },

  updateBlog: (id: string, title: string, content: string) => {
    const blogs = get().blogs.map((blog) =>
      blog.id === id ? { ...blog, title, content } : blog
    );
    saveBlogs(blogs);
    set({ blogs });
  },

  deleteBlog: (id: string) => {
    const blogs = get().blogs.filter((blog) => blog.id !== id);
    saveBlogs(blogs);
    set({ blogs });
  },

  incrementViews: (id: string) => {
    const blogs = get().blogs.map((blog) =>
      blog.id === id ? { ...blog, views: blog.views + 1 } : blog
    );
    saveBlogs(blogs);
    set({ blogs });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setSortBy: (field: SortField) => {
    set({ sortBy: field });
  },

  toggleSortOrder: () => {
    set((state) => ({
      sortOrder: state.sortOrder === "asc" ? "desc" : "asc",
    }));
  },

  getBlogById: (id: string): Blog | undefined => {
    return get().blogs.find((blog) => blog.id === id);
  },

  getFilteredBlogs: (): Blog[] => {
    const { blogs, searchQuery, sortBy, sortOrder } = get();

    let filtered = blogs;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter((blog) =>
        blog.title.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;

      if (sortBy === "date") {
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        comparison = a.views - b.views;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  },
}));

export type { SortField, SortOrder };
