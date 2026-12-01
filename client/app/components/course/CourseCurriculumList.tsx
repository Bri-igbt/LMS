import Link from "next/link";
import { ClockIcon, LockIcon, PlayIcon } from "lucide-react";
import { Lecture } from "./CourseEnrolledCard";

interface CourseCurriculumListProps {
  courseId: string;
  lectures: Lecture[];
  isEnrolled: boolean;
  onPreview: (video: { title: string; url: string }) => void;
}

const CourseCurriculumList = ({
  courseId,
  lectures,
  isEnrolled,
  onPreview,
}: CourseCurriculumListProps) => {
  if (!lectures || lectures.length === 0) {
    return (
      <p className="text-xs text-secondary/45">No lectures uploaded yet.</p>
    );
  }

  return (
    <ul className="space-y-2">
      {lectures.map((lecture, index) => (
        <li className="lecture-row" key={lecture._id}>
          <div className="flex items-center gap-3">
            <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/5 text-xs font-medium">
              {index + 1}
            </div>
            <div>
              <p className="text-sm font-medium text-secondary">
                {lecture.title}
              </p>
              {lecture.duration && (
                <div className="mt-1 flex items-center gap-1.5 text-xs text-secondary/45">
                  <ClockIcon className="size-3" />
                  <span>{lecture.duration}</span>
                </div>
              )}
            </div>
          </div>

          {lecture.freePreview && lecture.videoUrl ? (
            <button
              type="button"
              className="btn-preview"
              onClick={() =>
                onPreview({ title: lecture.title, url: lecture.videoUrl! })
              }
            >
              <PlayIcon strokeWidth={2.5} className="size-2.5" />
              Preview
            </button>
          ) : isEnrolled ? (
            <Link
              href={`/learn/${courseId}?lecture=${lecture._id}`}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <PlayIcon strokeWidth={2.5} className="size-2.5" />
              Play
            </Link>
          ) : (
            <div className="flex items-center gap-1 text-xs text-secondary/45">
              <LockIcon className="size-3" aria-hidden />
              <span>Locked</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default CourseCurriculumList;
