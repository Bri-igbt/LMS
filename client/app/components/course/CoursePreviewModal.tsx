"use client";

import { useEffect } from "react";
import { XIcon } from "lucide-react";

interface CoursePreviewModalProps {
  previewVideo: { title: string; url: string } | null;
  onClose: () => void;
};

const CoursePreviewModal = ({ previewVideo, onClose }: CoursePreviewModalProps) => {
  useEffect(() => {
    if (!previewVideo) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [previewVideo, onClose]);

  if (!previewVideo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={previewVideo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-zinc-100 bg-[#f8fafc] p-3.5">
          <span className="truncate text-xs font-semibold text-secondary">
            {previewVideo.title}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="btn-icon-subtle"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        <div className="aspect-video bg-black">
          <video
            key={previewVideo.url}
            src={previewVideo.url}
            controls
            autoPlay
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default CoursePreviewModal;
