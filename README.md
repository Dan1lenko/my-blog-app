# Inkwell — Blog Platform

A refined editorial blog platform built with **Next.js 16 (App Router)**, **TypeScript**, **Zustand**, and **Tailwind CSS v4**.

No backend — all data is persisted in `localStorage` (users, blogs) and `sessionStorage` (active session).

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** (App Router) | Framework, routing, SSR/SSG |
| **TypeScript** | Strict typing, no `any` |
| **Tailwind CSS v4** | Styling with custom design tokens |
| **Zustand** | State management |
| **react-hook-form** + **Zod** | Form handling & validation |
| **lucide-react** | Icons |

## Features

- **Authentication** — Register, login, logout with email & password
- **Route Protection** — Unauthorized users redirected to `/login`, authenticated users can't access `/login` or `/register`
- **Blog CRUD** — Create, read, update, delete blog posts
- **Author Ownership** — Edit/Delete only for the post author
- **View Counter** — Incremented on each post visit
- **Search** — Filter posts by title (debounced)
- **Sort** — By date or views (ascending/descending)
- **Responsive** — Mobile-first design with hamburger menu
- **Error Handling** — Error boundaries, 404 page, loading skeletons

## Getting Started

### Prerequisites

- **Node.js** 18.17+ 
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/Dan1lenko/my-blog-app.git
cd my-blog-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                      # Next.js App Router (pages & layouts only)
│   ├── (auth)/               # Auth route group (login, register)
│   ├── blogs/                # Blog routes (list, detail, create, edit)
│   ├── layout.tsx            # Root layout (fonts, Header + Navbar)
│   ├── page.tsx              # Root redirect → /blogs
│   ├── loading.tsx           # Global loading skeleton
│   ├── error.tsx             # Global error boundary
│   └── not-found.tsx         # 404 page
├── components/
│   ├── ui/                   # Reusable UI primitives (Button, Input, Card, Modal, etc.)
│   ├── shared/               # Layout components (Header, Navbar, Guards, SearchBar, etc.)
│   ├── LoginForm.tsx         # Login form component
│   ├── RegisterForm.tsx      # Register form component
│   ├── BlogList.tsx          # Blog list with search & sort
│   ├── BlogCard.tsx          # Individual blog card
│   ├── BlogDetail.tsx        # Full blog post view
│   ├── BlogForm.tsx          # Create/edit blog form
│   └── DeleteBlogButton.tsx  # Delete with confirmation modal
├── lib/                      # Utilities (storage, validation, date formatting, ID generation)
├── hooks/                    # Custom hooks (useAuth, useBlogs)
├── store/                    # Zustand stores (authStore, blogStore)
├── types/                    # TypeScript interfaces (User, Blog)
└── styles/                   # Global CSS with Tailwind design tokens
```

## Design

**Dark editorial / magazine-style theme** with:

- **Playfair Display** serif font for headings
- **Inter** sans-serif for body text
- **Amber/gold** (`#e2a84b`) accent color
- Gradient accent lines, smooth transitions, backdrop blur
- Custom scrollbar, selection styles, skeleton loading states

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
