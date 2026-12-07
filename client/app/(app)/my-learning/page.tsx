"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  PlayCircleIcon,
  TrophyIcon,
} from "lucide-react";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";

interface EnrolledCourse {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  thumbnail: string;
  instructorName: string;
  lectures?: { _id: string }[];
  enrolledStudents?: string[];
  progressPercentage?: number;
  completedLecturesCount?: number;
  isCompleted?: boolean;
}

const currentUser = DUMMY_USER as unknown as { _id: string } | null;

 const page = () => {
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const enrolled = (DUMMY_COURSES as unknown as EnrolledCourse[]).filter(
      (c) => c.enrolledStudents?.includes(currentUser._id)
    );
    setCourses(enrolled);
    setLoading(false);
  }, []);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <BookOpenIcon className="mx-auto mb-3 size-10 text-primary" />
        <h2 className="mb-2 text-xl font-medium">My Learning</h2>
        <p className="mb-6 text-xs text-secondary/65">
          Please sign in to access your enrolled courses and view your learning
          progress.
        </p>
        <button type="button" className="btn-cta-primary">
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl bg-white px-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-100 py-10 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-secondary">
            My Courses &amp; Learning
          </h1>
          <p className="mt-1.5 text-sm text-secondary/65">
            Manage and track your learning progress.
          </p>
        </div>

        <span className="text-sm text-secondary/80">
          {courses.length} enrolled{" "}
          {courses.length === 1 ? "course" : "courses"}
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-xl border border-zinc-100 bg-zinc-50"
            />
          ))}
        </div>
      ) : courses.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const totalLessons = course.lectures?.length ?? 0;
            const completedCount = course.completedLecturesCount ?? 0;
            const progress = course.progressPercentage ?? 0;

            const isCompleted = Boolean(
              course.isCompleted ||
                (totalLessons > 0 && completedCount >= totalLessons) ||
                progress === 100
            );
            const notStarted = progress === 0 && completedCount === 0;

            return (
              <Link
                href={`/learn/${course._id}`}
                key={course._id}
                className="my-learning-card"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-secondary/5">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />

                    {isCompleted && (
                      <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-primary">
                        <TrophyIcon className="size-3" />
                        Completed
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {course.category}
                    </span>

                    <h3 className="mb-2 mt-1 line-clamp-2 text-sm font-semibold">
                      {course.title}
                    </h3>
                    <p className="mb-4 text-xs text-secondary/45">
                      {course.instructorName}
                    </p>

                    <div className="mb-2 space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Progress</span>
                        <span className="tabular-nums">{progress}%</span>
                      </div>

                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/5">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="text-[11px] text-secondary/45">
                        {completedCount} of {totalLessons}{" "}
                        {totalLessons === 1 ? "lesson" : "lessons"} completed
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto p-5 pt-0">
                  <span
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition ${
                      isCompleted
                        ? "border border-primary/20 bg-primary/10 text-primary group-hover:bg-primary/15"
                        : "bg-primary text-white group-hover:opacity-90"
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2Icon className="size-4" />
                        Review course
                      </>
                    ) : (
                      <>
                        <PlayCircleIcon className="size-4" />
                        {notStarted ? "Start learning" : "Resume learning"}
                      </>
                    )}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-200 bg-[#f8fafc] py-20 text-center">
          <BookOpenIcon className="mx-auto mb-2 size-10 text-secondary/45" />
          <h3 className="text-base font-medium text-secondary">
            No enrolled courses yet
          </h3>
          <Link
            href="/courses"
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Browse courses
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default page;
