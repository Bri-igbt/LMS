"use client";

import Image from "next/image";
import Link from "next/link";
import { EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";
import type { InstructorCourseData } from "@/app/types/course"; 

interface CourseItemRowProps {
  course: InstructorCourseData;
  onDeleteCourse: (id: string) => void;
}

const CourseItemRow = ({ course, onDeleteCourse }: CourseItemRowProps) => {
  const lessonCount = course.lectures?.length ?? 0;
  const studentCount = course.enrolledStudents?.length ?? 0;

  const handleDelete = () => {
    if (window.confirm(`Delete "${course.title}"? This can't be undone.`)) {
      onDeleteCourse(course._id);
    }
  };

  return (
    <div className="flex flex-col items-start justify-between gap-4 p-4 transition hover:bg-zinc-50 sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md bg-secondary/5">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-xs font-medium">{course.title}</h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-secondary/45">
            <span className="font-medium text-primary">{course.category}</span>
            <span>{course.level}</span>
            <span>
              {lessonCount} {lessonCount === 1 ? "lesson" : "lessons"}
            </span>
            <span>
              {studentCount} {studentCount === 1 ? "student" : "students"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <span className="mr-2 text-xs font-medium tabular-nums">
          {course.price === 0 ? "FREE" : `$${course.price}`}
        </span>

        <Link
          href={`/instructor/editor/${course._id}`}
          className="btn-nav-icon"
          title="Edit course"
          aria-label={`Edit ${course.title}`}
        >
          <PencilIcon className="size-4" />
        </Link>

        <Link
          href={`/courses/${course._id}`}
          className="btn-nav-icon"
          title="View public page"
          aria-label={`View public page for ${course.title}`}
        >
          <EyeIcon className="size-4" />
        </Link>

        <button
          type="button"
          onClick={handleDelete}
          className="btn-delete"
          title="Delete course"
          aria-label={`Delete ${course.title}`}
        >
          <Trash2Icon className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default CourseItemRow;
