"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useBlogStore } from "@/store/blogStore";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

interface DeleteBlogButtonProps {
  blogId: string;
}

export default function DeleteBlogButton({ blogId }: DeleteBlogButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const deleteBlog = useBlogStore((state) => state.deleteBlog);
  const router = useRouter();

  const handleConfirm = () => {
    deleteBlog(blogId);
    setIsOpen(false);
    router.push("/blogs");
  };

  return (
    <>
      <Button
        variant="danger"
        size="sm"
        icon={<Trash2 className="h-4 w-4" />}
        onClick={() => setIsOpen(true)}
      >
        Delete
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={handleConfirm}
        title="Delete this post?"
        description="This action cannot be undone. The post will be permanently removed."
        confirmLabel="Delete"
        confirmVariant="danger"
      />
    </>
  );
}
