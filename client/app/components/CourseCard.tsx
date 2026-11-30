import { BookOpenIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface CourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  thumbnail: string;
  instructorName: string;
  lectures?: Array<{
    _id: string;
    title: string;
    duration?: string;
  }>;
  enrolledStudents?: string[];
  progressPercentage?: number;
  completedLecturesCount?: number;
}

interface CourseCardProps {
  course: CourseData;
  isEnrolled: boolean;
}

const CourseCard = ({ course, isEnrolled }: CourseCardProps) => {
  const lectureCount = course.lectures?.length ?? 0;
  const isFree = course.price === 0;
  const hasProgress =
    isEnrolled && typeof course.progressPercentage === "number";

  return (
    <Link
      href={isEnrolled ? `/learn/${course._id}` : `/courses/${course._id}`}
      className="group course-card"
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden bg-secondary/5">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />

          <div className="absolute right-3 top-3">
            <span className="rounded-full border border-zinc-100 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-secondary/80">
              {course.category}
            </span>
          </div>

          {hasProgress && (
            <div className="absolute bottom-2 left-3 right-3 rounded-lg border border-zinc-200 bg-white p-2">
              <div className="mb-1 flex justify-between text-[10px] font-semibold">
                <span>Progress</span>
                <span className="tabular-nums text-primary">
                  {course.progressPercentage}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary/5">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${course.progressPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-5">
          <p className="mb-1.5 text-xs font-medium text-secondary/65">
            {course.instructorName}
          </p>
          <h3 className="course-card-title">{course.title}</h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-secondary/65">
            {course.description}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-zinc-100 p-5">
        <div className="flex items-center gap-1.5 text-xs text-secondary/65">
          <BookOpenIcon className="h-3.5 w-3.5 text-primary" />
          <span>
            {lectureCount} {lectureCount === 1 ? "lesson" : "lessons"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isFree ? (
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Free
            </span>
          ) : (
            <span className="text-sm font-medium tabular-nums">
              ${course.price}
            </span>
          )}

          <span className="btn-pill-primary">
            {isEnrolled
              ? course.progressPercentage === 100
                ? "Completed"
                : "Continue"
              : "Details"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
