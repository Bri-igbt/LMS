"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeftIcon, BookOpenIcon, UserIcon, XIcon } from "lucide-react";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";
import CourseEnrolledCard, {
  CourseDetailData,
} from "@/app/components/course/CourseEnrolledCard";
import CourseCurriculumList from "@/app/components/course/CourseCurriculumList";
import CoursePreviewModal from "@/app/components/course/CoursePreviewModal";

const currentUser = DUMMY_USER as unknown as { _id: string } | null;

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [course, setCourse] = useState<CourseDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);
  const [previewVideo, setPreviewVideo] = useState<{
    title: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!id) return;
    const found = (DUMMY_COURSES as unknown as CourseDetailData[]).find(
      (c) => c._id === id
    );
    setCourse(found ?? null);
    setLoading(false);
  }, [id]);

  // Close the preview modal with Escape
  useEffect(() => {
    if (!previewVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewVideo(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [previewVideo]);

  const isEnrolled =
    justEnrolled ||
    Boolean(currentUser && course?.enrolledStudents?.includes(currentUser._id));

  const handleEnroll = async () => {
    if (!currentUser) {
      toast.error("Please sign in to enroll");
      return;
    }

    if (isEnrolled) {
      router.push(`/learn/${id}`);
      return;
    }

    setEnrolling(true);
    try {
      // Replace with your real enroll API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setJustEnrolled(true);
      router.push(`/learn/${id}`);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <div className="mx-auto mb-3 size-10 animate-spin rounded-full border-[3px] border-primary border-t-transparent" />
        <p className="text-xs text-secondary/45">Loading course details…</p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="mb-2 text-lg font-semibold">Course not found</h2>
        <Link
          href="/courses"
          className="text-xs font-medium text-primary hover:underline"
        >
          Back to courses
        </Link>
      </div>
    );
  }

  const totalLectures = course.lectures?.length ?? 0;
  const lessonLabel = totalLectures === 1 ? "lesson" : "lessons";
  const enrolledCount = course.enrolledStudents?.length ?? 0;

  return (
    <main className="min-h-screen bg-white text-secondary">
      <div className="border-b border-zinc-100">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary/65 transition hover:text-secondary"
          >
            <ArrowLeftIcon className="size-3.5" />
            Back to courses
          </Link>
        </div>
      </div>

      <div className="border-b border-zinc-100 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <div className="space-y-3 lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-category">{course.category}</span>
                <span className="badge-level">{course.level}</span>
              </div>

              <h1 className="text-2xl font-medium leading-tight tracking-tight sm:text-4xl">
                {course.title}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-secondary/80 sm:text-sm">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-sm text-secondary/80">
                <div>
                  Instructor:{" "}
                  <span className="text-secondary">
                    {course.instructorName}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpenIcon className="size-3.5 text-primary" />
                  <span>
                    {totalLectures} {lessonLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <UserIcon className="size-3.5 text-secondary/80" />
                  <span>{enrolledCount} enrolled</span>
                </div>
              </div>

              <div className="max-w-3xl pb-40 pt-14">
                <h2 className="mb-1 text-xl font-medium">
                  Curriculum &amp; Syllabus
                </h2>
                <p className="mb-6 text-xs text-secondary/65">
                  {totalLectures} {totalLectures === 1 ? "lecture" : "lectures"}
                </p>

                <CourseCurriculumList
                  courseId={course._id}
                  lectures={course.lectures ?? []}
                  isEnrolled={isEnrolled}
                  onPreview={setPreviewVideo}
                />
              </div>
            </div>

            <CourseEnrolledCard
              course={course}
              isEnrolled={isEnrolled}
              enrolling={enrolling}
              onEnroll={handleEnroll}
              onPreview={setPreviewVideo}
            />
          </div>
        </div>
      </div>

      <CoursePreviewModal 
        previewVideo={previewVideo}
        onClose={() => setPreviewVideo(null)}
      />
    </main>
  );
}
