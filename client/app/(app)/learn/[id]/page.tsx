"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ListVideoIcon,
  PlayIcon,
} from "lucide-react";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";
import PlayerLessonInfo from "@/app/components/player/PlayerLessonInfo";
import PlayerRightSidebar from "@/app/components/player/PlayerRightSidebar";

interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview: boolean;
}

interface CourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  instructorName: string;
  thumbnail: string;
  lectures: Lecture[];
}

const currentUser = DUMMY_USER as unknown as { _id: string } | null;

function PlayerContent() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [course, setCourse] = useState<CourseData | null>(null);
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
  const [completedLectures, setCompletedLectures] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true); 
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false); 


  useEffect(() => {
    if (!id) return;
    const found =
      (DUMMY_COURSES as unknown as CourseData[]).find((c) => c._id === id) ??
      null;

    setCourse(found);

    const lectureId = new URLSearchParams(window.location.search).get(
      "lecture"
    );
    const index = found?.lectures?.findIndex((l) => l._id === lectureId) ?? -1;
    setCurrentLectureIndex(index >= 0 ? index : 0);
    setLoading(false);
  }, [id]);

  const lectures = course?.lectures ?? [];
  const totalLectures = lectures.length;
  const activeLecture = lectures[currentLectureIndex];

  const handleSelectLecture = (index: number) => {
    const lecture = lectures[index];
    if (!lecture) return;

    setCurrentLectureIndex(index);
    setIsPlaying(true);

    const params = new URLSearchParams(searchParams.toString());
    params.set("lecture", lecture._id);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleNextLecture = () => {
    if (currentLectureIndex < totalLectures - 1) {
      handleSelectLecture(currentLectureIndex + 1);
    }
  };

  const handlePrevLecture = () => {
    if (currentLectureIndex > 0) {
      handleSelectLecture(currentLectureIndex - 1);
    }
  };

  const toggleCompletion = (lectureId: string) => {
    setCompletedLectures((prev) =>
      prev.includes(lectureId)
        ? prev.filter((l) => l !== lectureId)
        : [...prev, lectureId]
    );
  };

  if (loading) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto mb-3 size-10 animate-spin rounded-full border-[3px] border-primary border-t-transparent" />
          <p className="text-xs text-secondary/45">Loading classroom…</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="mb-2 text-lg font-semibold">Please sign in</h2>
          <p className="mb-3 text-xs text-secondary/65">
            You need an account to watch this course.
          </p>
          <Link
            href="/courses"
            className="text-xs font-medium text-primary hover:underline"
          >
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  if (!course || !activeLecture) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="mb-2 text-lg font-semibold">Lecture not found</h2>
          <Link
            href="/courses"
            className="text-xs font-medium text-primary hover:underline"
          >
            Back to courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white antialiased lg:flex-row">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-2 lg:hidden">
        <span className="truncate text-xs font-medium">{course.title}</span>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-primary"
        >
          <ListVideoIcon className="size-3.5" />
          Lessons ({currentLectureIndex + 1}/{totalLectures})
        </button>
      </div>

      <main className="h-full min-w-0 flex-1 overflow-y-auto bg-white px-4 py-6 sm:px-8 sm:py-8 xl:px-12">
        <div className="mx-auto w-full max-w-4xl 2xl:max-w-5xl">
          <div className="mb-5 flex items-center gap-1.5 text-xs tracking-wide text-secondary/65">
            <Link href="/courses" className="transition hover:text-secondary">
              Courses
            </Link>
            <span className="text-secondary/20">/</span>
            <Link
              className="transition hover:text-secondary"
              href={`/courses?category=${encodeURIComponent(course.category)}`}
            >
              {course.category}
            </Link>
            <span className="text-secondary/20">/</span>
            <span className="truncate font-medium text-secondary">
              {course.title}
            </span>
          </div>

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div className="min-w-0">
              <h1 className="text-xl font-medium leading-tight tracking-tight sm:text-2xl lg:text-3xl">
                {activeLecture.title}
              </h1>
              <p className="mt-1 truncate text-xs text-secondary/80 sm:text-sm">
                {course.instructorName}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start pt-1 sm:gap-3 sm:self-auto">
              <button
                type="button"
                onClick={() => setSidebarOpen((o) => !o)}
                aria-expanded={sidebarOpen}
                className={`hidden items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition lg:inline-flex ${
                  sidebarOpen
                    ? "border-primary/20 bg-primary/10 text-primary"
                    : "border-zinc-200 bg-white text-secondary/80 hover:bg-zinc-50"
                }`}
              >
                <ListVideoIcon className="size-3.5" />
                <span>Playlist</span>
              </button>

              <span className="text-[11px] font-medium uppercase tracking-wider text-secondary/80">
                Chapter {currentLectureIndex + 1}/{totalLectures}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="btn-nav-prev"
                  title="Previous lesson"
                  aria-label="Previous lesson"
                  disabled={currentLectureIndex === 0}
                  onClick={handlePrevLecture}
                >
                  <ChevronLeftIcon className="size-4" />
                </button>
                <button
                  type="button"
                  className="btn-nav-next"
                  title="Next lesson"
                  aria-label="Next lesson"
                  disabled={currentLectureIndex >= totalLectures - 1}
                  onClick={handleNextLecture}
                >
                  <ChevronRightIcon className="size-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative aspect-video overflow-hidden rounded-xl border border-zinc-200 bg-secondary sm:rounded-2xl">
            {isPlaying ? (
              <video
                key={activeLecture.videoUrl}
                src={activeLecture.videoUrl}
                controls
                autoPlay
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <button
                type="button"
                aria-label={`Play ${activeLecture.title}`}
                className="group relative block h-full w-full"
                onClick={() => setIsPlaying(true)}
              >
                <Image
                  src={course.thumbnail || "/images/course_cover_1.jpg"}
                  alt={activeLecture.title}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition hover:bg-black/25">
                  <div className="flex size-16 items-center justify-center rounded-full border border-white/80 bg-white/80 transition group-hover:scale-105">
                    <div className="flex size-12 items-center justify-center rounded-full bg-white">
                      <PlayIcon className="ml-0.5 size-5 fill-primary text-primary" />
                    </div>
                  </div>
                </div>
              </button>
            )}
          </div>

          <PlayerLessonInfo
            activeLecture={activeLecture}
            course={course}
            completedLectures={completedLectures}
            onToggleCompletion={() => toggleCompletion(activeLecture._id)}
          />
        </div>
      </main>

      <PlayerRightSidebar
        course={course}
        currentLectureIndex={currentLectureIndex}
        completedLectures={completedLectures}
        isOpen={sidebarOpen}
        isMobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        onSelectLecture={handleSelectLecture}
      />
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense>
      <PlayerContent />
    </Suspense>
  );
}
