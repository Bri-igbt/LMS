"use client";

import React, { useState, type ChangeEvent } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  PlusIcon,
  Trash2Icon,
  UploadCloudIcon,
  VideoIcon,
} from "lucide-react";
import type { LectureData } from "@/app/types/course";
import toast from "react-hot-toast";

interface CurriculumEditorProps {
  lectures: LectureData[];
  onChange: (lectures: LectureData[]) => void;
  onUploadVideo: (file: File) => Promise<string | null>;
  uploadingVideo: boolean;
}

const emptyDraft = {
  title: "",
  videoUrl: "",
  duration: "",
  freePreview: false,
};

const CurriculumEditor = ({
  lectures,
  onChange,
  onUploadVideo,
  uploadingVideo,
}: CurriculumEditorProps) => {
  const [draft, setDraft] = useState(emptyDraft);

  const canAdd = draft.title.trim() !== "" && draft.videoUrl !== "";

  const updateLecture = (index: number, updates: Partial<LectureData>) => {
    onChange(
      lectures.map((lec, i) => (i === index ? { ...lec, ...updates } : lec))
    );
  };

  const handleAdd = () => {
    if (!canAdd) return;
    onChange([
      ...lectures,
      {
        title: draft.title.trim(),
        videoUrl: draft.videoUrl,
        duration: draft.duration.trim() || undefined,
        freePreview: draft.freePreview,
      },
    ]);
    setDraft(emptyDraft);
  };

  const handleRemove = (index: number) => {
    onChange(lectures.filter((_, i) => i !== index));
  };

  const removeLecture = (index: number) => {
    onChange(lectures.filter((_, i) => i !== index));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await onUploadVideo(file);
    if (url) {
      setDraft((d) => ({ ...d, videoUrl: url }));
    }
  };

  const moveLecture = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= lectures.length) return;
    const next = [...lectures];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const handleAddLecture = () => {
    if(!draft.title.trim() || !draft.videoUrl.trim()){
      toast.error("Please provide both lecture title and video url")
    };

    onChange([
      ...lectures,
      {
        title: draft.title.trim(),
        videoUrl: draft.videoUrl.trim(),
        duration: draft.duration.trim() || "10mins",
        freePreview: draft.freePreview,
      }
    ]);

    setDraft({
      title: "",
      videoUrl: "",
      duration: "10 mins",
      freePreview: false
    });
    toast.success("Lesson added to curriculum");
  }

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= lectures.length) return;
    const next = [...lectures];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await onUploadVideo(file);
    if (url) setDraft((d) => ({ ...d, videoUrl: url }));
    e.target.value = "";
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-100 pb-3">
        <h2 className="text-sm font-medium">
          Curriculum &amp; lessons ({lectures.length})
        </h2>
        <p className="mt-0.5 text-xs text-secondary/65">
          Organise lessons and reorder them with the up and down arrows.
        </p>
      </div>

      <div className="space-y-2.5">
        {lectures.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-zinc-200 rounded-lg bg-zinc-50/50">
            <VideoIcon className="w-8 h-8 text-secondary/45 mx-auto mb-2" />
            <p className="text-xs font-semibold text-secondary">
              No lessons added yet
            </p>
            <p className="text-[11px] text-secondary/45 mt-0.5">
              Use the form below to upload your first lecture.
            </p>
          </div>
        ) : (
          lectures.map((lec, idx) => (
            <div key={idx} className="lesson-row">
              <div className="flex items-center gap-2 flex-1 w-full md:w-auto">
                <div className="flex flex-col gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    className="icon-btn"
                    title="Move up"
                    onClick={() => moveLecture(idx, "up")}
                  >
                    <ArrowUpIcon className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={idx === lectures.length - 1}
                    className="icon-btn"
                    title="Move Down"
                    onClick={() => moveLecture(idx, "down")}
                  >
                    <ArrowDownIcon className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="size-6 rounded-md bg-white border border-zinc-200 flex items-center justify-center font-semibold text-primary text-xs shrink-0">
                  {idx + 1}
                </span>

                <input
                  type="text"
                  value={lec.title}
                  className="lesson-title-input"
                  placeholder="Lesson Title"
                  onChange={(e) =>
                    updateLecture(idx, { title: e.target.value })
                  }
                />
              </div>

              <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-between md:justify-end">
                <input
                  type="text"
                  value={lec.duration || "10 mins"}
                  onChange={(e) =>
                    updateLecture(idx, { duration: e.target.value })
                  }
                  placeholder="Duration"
                  className="w-20 px-2 py-1.5 bg-white border border-zinc-200 rounded-md text-xs text-secondary/80 text-center focus:outline-hidden focus:border-primary"
                />

                <label className="flex items-center gap-1.5 cursor-pointer text-xs text-secondary/80 select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(lec.freePreview)}
                    onChange={(e) =>
                      updateLecture(idx, { freePreview: e.target.checked })
                    }
                    className="rounded border-zinc-300 text-primary focus:ring-primary"
                  />
                  <span>Preview</span>
                </label>

                <button
                  onClick={() => removeLecture(idx)}
                  type="button"
                  className="btn-delete"
                  title="Delete Lesson"
                >
                  <Trash2Icon className="size-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 space-y-3">
        <h3 className="text-xs font-medium flex items-center gap-1.5">
          <PlusIcon className="w-3.5 h-3.5 text-primary" />
          <span>Add New Lesson</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Lecture Title (e.g. Introduction & Setup)"
            className="sm:col-span-2 composer-input"
            value={draft.title}
            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
          />

          <input
            type="text"
            placeholder="Duration (e.g. 10mins)"
            className="composer-input"
            value={draft.duration}
            onChange={(e) =>
              setDraft((d) => ({ ...d, duration: e.target.value }))
            }
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            placeholder="Video streaming url or upload file"
            className="flex-1 composer-input"
            value={draft.videoUrl}
            onChange={(e) =>
              setDraft((d) => ({ ...d, videoUrl: e.target.value }))
            }
          />

          <label className="btn-upload">
            <UploadCloudIcon className="size-4" />
            <span>{uploadingVideo ? "Uploading..." : "Upload Video"}</span>
            <input
              type="file"
              accept="video/*"
              disabled={uploadingVideo}
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-secondary/80 select-none">
            <input
              type="checkbox"
              checked={draft.freePreview}
              onChange={(e) =>
                setDraft((d) => ({ ...d, freePreview: e.target.checked }))
              }
              className="rounded border-zinc-300 text-primary focus:ring-primary"
            />
            <span>Allow Free Video Preview</span>
          </label>

          <button
            onClick={handleAddLecture}
            type="button"
            className="px-4 py-1.5 rounded-lg bg-primary text-white text-sm font-medium cursor-pointer"
          >
            Add Lesson
          </button>
        </div>
      </div>
    </div>
  );
};

export default CurriculumEditor;
