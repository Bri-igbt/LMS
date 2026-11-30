"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BookOpenIcon, SearchIcon } from "lucide-react";
import { DUMMY_COURSES, DUMMY_USER } from "@/app/assets/assets";
import CourseCard, { CourseData } from "@/app/components/CourseCard";

const ALL_COURSES = DUMMY_COURSES as unknown as CourseData[];
const currentUser = DUMMY_USER as unknown as { _id: string } | null;

const CATEGORIES = [
  "All",
  ...Array.from(
    new Set(
      ALL_COURSES.map((c) => c.category?.trim()).filter(Boolean) as string[]
    )
  ),
];

function CoursesContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(
    searchParams.get("category") ?? "All"
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "All") params.set("category", category);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [search, category, pathname, router]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();

    return ALL_COURSES.filter((course) => {
      const matchesCategory =
        category === "All" || course.category?.trim() === category;

      const matchesSearch =
        !q ||
        [
          course.title,
          course.instructorName,
          course.category,
          course.description,
        ].some((field) => field?.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const handleReset = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <div className="mb-20 min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-medium tracking-tight text-secondary">
          All Courses &amp; Curriculums
        </h1>
        <p className="mt-1.5 text-sm text-secondary/65">
          Explore our catalog of courses and curriculums
        </p>
      </div>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="relative mb-5 max-w-md">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-secondary/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses, instructors, topics"
            className="search-input"
          />
        </div>

        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? ALL_COURSES.length
                : ALL_COURSES.filter((c) => c.category?.trim() === cat).length;
            const isSelected = category === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition ${
                  isSelected
                    ? "bg-primary text-white"
                    : "border border-zinc-200 bg-zinc-50 text-secondary/80 hover:bg-secondary/5 hover:text-secondary"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-secondary/15 text-secondary/80"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-xl border border-zinc-200 bg-zinc-50"
              />
            ))}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                isEnrolled={Boolean(
                  currentUser &&
                    course.enrolledStudents?.includes(currentUser._id)
                )}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-zinc-200 bg-[#f8fafc] py-16 text-center">
            <BookOpenIcon className="mx-auto mb-2 size-10 text-secondary/45" />
            <h3 className="text-base font-medium text-secondary">
              No courses match your filter
            </h3>
            <p className="mx-auto mt-1 max-w-sm text-sm text-secondary/65">
              Try adjusting your search, or reset the filters to see all
              available courses.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-reset-filters"
            >
              Reset all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense>
      <CoursesContent />
    </Suspense>
  );
}
