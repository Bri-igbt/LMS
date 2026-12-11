"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpenIcon,
  PlusCircleIcon,
  PlusIcon,
  UserIcon,
  VideoIcon,
} from "lucide-react";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";
import CourseItemRow from "@/app/components/instructor/CourseItemRow";
import StatsCard from "@/app/components/instructor/StatsCard";
import type { InstructorCourseData } from "@/app/types/course";

type CurrentUser = {
  _id: string;
  role: "student" | "instructor" | "admin";
} | null;

const currentUser = DUMMY_USER as unknown as CurrentUser;

export default function InstructorPage() {
  const [courses, setCourses] = useState<InstructorCourseData[]>([]);

  const isInstructor =
    currentUser?.role === "instructor" || currentUser?.role === "admin";

  useEffect(() => {
    if (!isInstructor) return;
    setCourses(DUMMY_COURSES as unknown as InstructorCourseData[]);

  }, [isInstructor]);

  const handleDeleteCourse = async (courseId: string) => {
    setCourses((prev) => prev.filter((c) => c._id !== courseId));
  };

  if (!isInstructor) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h2 className="mb-2 text-xl font-medium">Instructor access only</h2>
        <p className="mb-6 text-xs text-secondary/65">
          You need an instructor account to view this page.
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

  const totalStudents = courses.reduce(
    (acc, course) => acc + (course.enrolledStudents?.length ?? 0),
    0
  );

  const totalLectureCount = courses.reduce(
    (acc, course) => acc + (course.lectures?.length ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-secondary">
              Instructor Panel
            </h1>
            <p className="mt-1.5 text-sm text-secondary/65">
              Create courses, manage and track your students.
            </p>
          </div>

          <Link href="/instructor/editor" className="btn-create-course">
            <PlusIcon className="size-4" />
            Create New Course
          </Link>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatsCard
            icon={<BookOpenIcon className="size-4" />}
            label="Courses"
            value={courses.length}
            description="Courses authored"
          />
          <StatsCard
            icon={<UserIcon className="size-4" />}
            label="Students"
            value={totalStudents}
            description="Total enrollments"
          />
          <StatsCard
            icon={<VideoIcon className="size-4" />}
            label="Video Lessons"
            value={totalLectureCount}
            description="Published lessons"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <div className="flex flex-col gap-1 border-b border-zinc-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-medium">Your Courses</h2>
            <p className="text-xs text-secondary/65">
              Manage your published and draft courses
            </p>
          </div>

          {courses.length > 0 ? (
            <div className="divide-y divide-zinc-100">
              {courses.map((course) => (
                <CourseItemRow
                  key={course._id}
                  course={course}
                  onDeleteCourse={handleDeleteCourse}
                />
              ))}
            </div>
          ) : (
            <div className="px-6 py-16 text-center">
              <div className="empty-state-icon-wrap">
                <BookOpenIcon className="size-6 text-secondary/45" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">No courses yet</h3>
              <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-secondary/45">
                Start creating your first course. Add a thumbnail, structure
                your curriculum and publish your lessons.
              </p>

              <Link href="/instructor/editor" className="btn-first-course">
                <PlusCircleIcon className="size-4" />
                Create your first course
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
