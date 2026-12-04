import { CheckIcon, ChevronRightIcon, TrophyIcon, XIcon } from "lucide-react";

interface SidebarLecture {
  _id: string;
  title: string;
  duration?: string;
}

interface PlayerRightSidebarProps {
  course: { title: string; lectures: SidebarLecture[] };
  currentLectureIndex: number;
  completedLectures: string[];
  onSelectLecture: (index: number) => void;
  isOpen?: boolean; 
  isMobileOpen?: boolean; 
  onClose?: () => void;
}

const Playlist = ({
  course,
  currentLectureIndex,
  completedLectures,
  onSelectLecture,
}: Pick<
  PlayerRightSidebarProps,
  "course" | "currentLectureIndex" | "completedLectures" | "onSelectLecture"
>) => {
  const total = course.lectures.length;
  const completedCount = completedLectures.length;
  const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <>
      <h2 className="mb-6 text-sm font-medium leading-snug">{course.title}</h2>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-secondary/80">
          {completedCount} / {total} completed
        </span>
        <TrophyIcon className="size-4 text-primary" />
      </div>

      <div
        className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-secondary/5"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="space-y-1">
        {course.lectures.map((lecture, index) => {
          const isCompleted = completedLectures.includes(lecture._id);
          const isActive = index === currentLectureIndex;

          return (
            <li key={lecture._id}>
              <button
                type="button"
                onClick={() => onSelectLecture(index)}
                aria-current={isActive ? "true" : undefined}
                className={`group flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2.5 text-left transition ${
                  isActive ? "bg-primary/10 font-medium" : "hover:bg-zinc-50"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition ${
                      isActive
                        ? "border-2 border-primary bg-white text-primary"
                        : isCompleted
                        ? "border-2 border-primary bg-white text-primary"
                        : "border border-zinc-300 text-secondary/45"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-xs transition ${
                        isActive
                          ? "font-semibold text-primary"
                          : isCompleted
                          ? "text-secondary"
                          : "text-secondary/80"
                      }`}
                    >
                      {lecture.title}
                    </p>
                    {lecture.duration && (
                      <p className="mt-0.5 text-[10px] text-secondary/45">
                        {lecture.duration}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {isCompleted && (
                    <CheckIcon
                      className="size-3.5 text-primary"
                      aria-label="Completed"
                    />
                  )}
                  <ChevronRightIcon
                    className={`size-3.5 transition ${
                      isActive
                        ? "text-primary"
                        : "text-secondary/20 group-hover:text-secondary/65"
                    }`}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

const PlayerRightSidebar = ({
  isOpen = true,
  isMobileOpen = false,
  onClose,
  onSelectLecture,
  ...rest
}: PlayerRightSidebarProps) => {
  return (
    <>
      {isOpen && (
        <aside className="player-sidebar-desktop">
          <Playlist {...rest} onSelectLecture={onSelectLecture} />
        </aside>
      )}

      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Course playlist"
        >
          <div
            className="fixed inset-0 bg-secondary/40"
            onClick={onClose}
            aria-hidden
          />

          <div className="player-sidebar-mobile-overlay">
            <div className="mb-4 flex items-center justify-between border-b border-zinc-100 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Curriculum playlist
              </span>
              <button
                type="button"
                className="btn-nav-icon"
                onClick={onClose}
                aria-label="Close playlist"
              >
                <XIcon className="size-5" />
              </button>
            </div>

            <Playlist
              {...rest}
              onSelectLecture={(index) => {
                onSelectLecture(index);
                onClose?.(); 
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default PlayerRightSidebar;
