import { CheckCircleIcon, CheckIcon } from "lucide-react";

interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview: boolean;
};

interface PlayerLessonInfoProps {
  activeLecture: Pick<Lecture, "_id" | "title" | "duration">;
  course: { description: string };
  completedLectures: string[];
  onToggleCompletion: () => void;
}

const PlayerLessonInfo = ({
  activeLecture,
  course,
  completedLectures,
  onToggleCompletion,
}: PlayerLessonInfoProps) => {
  const isCompleted = completedLectures.includes(activeLecture._id);

  return (
    <div className="mt-6 border-t border-zinc-200 pt-6">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-medium">{activeLecture.title}</h2>
          {activeLecture.duration && (
            <p className="mt-0.5 text-xs text-secondary/65">
              Duration: {activeLecture.duration}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleCompletion}
          aria-pressed={isCompleted}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
            isCompleted
              ? "border border-primary/20 bg-primary/10 text-primary"
              : "bg-primary text-white hover:opacity-90"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircleIcon className="size-3.5" />
              Completed
            </>
          ) : (
            <>
              <CheckIcon className="size-3.5" />
              Mark as completed
            </>
          )}
        </button>
      </div>

      <div className="max-w-2xl space-y-2 py-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider">
          About this course
        </h3>
        <p className="text-xs leading-relaxed text-secondary/80 sm:text-sm">
          {course.description}
        </p>
      </div>
    </div>
  );
};

export default PlayerLessonInfo;
