"use client";

import type { ChangeEvent } from "react";
import { UploadCloudIcon, XIcon } from "lucide-react";

const MAX_SIZE_MB = 10;

interface ThumbnailUploadProps {
  thumbnail: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onChange: (url: string) => void;
}

const ThumbnailUpload = ({ thumbnail, uploading, onUpload, onChange }: ThumbnailUploadProps) => {
  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(`Image must be ${MAX_SIZE_MB}MB or smaller.`);
      return;
    }
    onUpload(file);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-base font-medium">Cover &amp; thumbnail</h2>

      {thumbnail ? (
        <div className="group relative aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 bg-secondary/5">
          <img
            src={thumbnail}
            alt="Course cover preview"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-100 transition group-focus-within:opacity-100 group-hover:opacity-100 sm:opacity-0">
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Remove cover image"
              className="flex size-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
            >
              <XIcon className="size-5" />
            </button>
          </div>
        </div>
      ) : (
        <label className="upload-zone">
          <UploadCloudIcon className="mb-2 size-8 text-primary" />
          <span className="text-xs font-semibold text-secondary">
            {uploading ? "Uploading thumbnail…" : "Upload cover image"}
          </span>
          <span className="mt-1 text-[11px] text-secondary/45">
            PNG, JPG or WebP, up to {MAX_SIZE_MB}MB
          </span>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            className="sr-only"
            onChange={handleFile}
          />
        </label>
      )}

      <div>
        <label
          htmlFor="thumbnail-url"
          className="mb-1 block text-[11px] font-medium text-secondary/65"
        >
          Image URL
        </label>
        <input
          id="thumbnail-url"
          type="url"
          value={thumbnail}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://example.com/cover.jpg"
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs outline-none placeholder:text-zinc-400 focus:border-primary"
        />
      </div>
    </div>
  );
};

export default ThumbnailUpload;
