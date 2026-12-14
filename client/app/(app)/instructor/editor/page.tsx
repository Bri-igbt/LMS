"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";
import CourseBasics from "@/app/components/instructor/CourseBasic";
import CurriculumEditor from "@/app/components/instructor/CurriculumEditor";
import EditorHeader from "@/app/components/instructor/EditorHeader";
import ThumbnailUpload from "@/app/components/instructor/ThumbnailUpload";
import type {
  FormState,
  InstructorCourseData,
  LectureData,
} from "@/app/types/course";

type CurrentUser = {
  _id: string;
  role: "student" | "instructor" | "admin";
} | null;

const currentUser = DUMMY_USER as unknown as CurrentUser;

export default function CourseEditorPage() {
  const params = useParams<{ id?: string[] }>();
  const id = params.id?.[0];
  const isEdit = Boolean(id);
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    title: "",
    description: "",
    category: "Design",
    level: "Beginner",
    price: "0",
    thumbnail: "",
  });
  const [lectures, setLectures] = useState<LectureData[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  const isInstructor =
    currentUser?.role === "instructor" || currentUser?.role === "admin";

  useEffect(() => {
    if (!id || !isInstructor) return;

    const found = (DUMMY_COURSES as unknown as InstructorCourseData[]).find(
      (c) => c._id === id
    );

    if (!found) {
      toast.error("Course not found");
      router.replace("/instructor");
      return;
    }

    setForm({
      title: found.title,
      description: found.description,
      category: found.category,
      level: found.level as FormState["level"],
      price: String(found.price),
      thumbnail: found.thumbnail,
    });
    setLectures(found.lectures ?? []);
    setLoading(false);
  }, [id, isInstructor, router]);

  const handleFormFieldChange = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleUpload = async (
    file: File,
    type: "thumbnail" | "video"
  ): Promise<string | null> => {
    const setUploading =
      type === "thumbnail" ? setUploadingThumb : setUploadingVideo;
    setUploading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return URL.createObjectURL(file);
    } catch {
      toast.error(`Failed to upload ${type}`);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (submitting) return;

    if (!form.title.trim()) return toast.error("Course title is required");
    if (!form.description.trim())
      return toast.error("Course description is required");
    if (!form.category.trim())
      return toast.error("Course category is required");
    if (!form.thumbnail)
      return toast.error("Please provide a course thumbnail");
    if (lectures.length === 0)
      return toast.error("At least one lecture is required");

    const price = Number(form.price);
    if (Number.isNaN(price) || price < 0)
      return toast.error("Enter a valid price");

    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log({ ...form, price, lectures });
      toast.success(isEdit ? "Course updated" : "Course created");
      router.push("/instructor");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isInstructor) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h2 className="mb-2 text-xl font-medium">Instructor access only</h2>
        <p className="mb-6 text-xs text-secondary/65">
          You need an instructor account to create or edit courses.
        </p>
        <Link
          href="/courses"
          className="text-xs font-medium text-primary hover:underline"
        >
          Back to courses
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-xs text-secondary/45">
        Loading course editor…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <EditorHeader
        isEdit={isEdit}
        submitting={submitting}
        onSubmit={handleSubmit}
      />

      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="max-w-3xl space-y-8 lg:col-span-2">
            <CourseBasics form={form} onChange={handleFormFieldChange} />

            <CurriculumEditor
              lectures={lectures}
              onChange={setLectures}
              onUploadVideo={(file) => handleUpload(file, "video")}
              uploadingVideo={uploadingVideo}
            />
          </div>

          <div className="space-y-6">
            <ThumbnailUpload
              thumbnail={form.thumbnail}
              uploading={uploadingThumb}
              onUpload={async (file) => {
                const url = await handleUpload(file, "thumbnail");
                if (url) handleFormFieldChange("thumbnail", url);
              }}
              onChange={(url) => handleFormFieldChange("thumbnail", url)}
            />
          </div>
        </div>
      </form>
    </div>
  );
}
