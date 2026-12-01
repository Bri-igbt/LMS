'use client'

import { DUMMY_COURSES, DUMMY_USER } from '@/app/assets/assets';
import { ListVideoIcon } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview: boolean;
};

interface CourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  instructorName: string;
  thumbnail: string;
  lectures: Lecture[];
}

const page = () => {
  const {id} = useParams<{id: string}>();
  const [searchParams, setSearchParams] = useSearchParams();
  const router = useRouter();
  const { user } = {user: DUMMY_USER as any}

  const [course, setCourse] = useState<CourseData | null>(null);
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
  const [completedLectures, setCompletedLectures] = useState<String[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(()=> {
    if(!user) {
      return;
    };
    const fetchCoursesAndProgress = async () => {
      setCourse(DUMMY_COURSES[0]);
      setLoading(false);
    };
    if(id) fetchCoursesAndProgress();

  },[id, user]);

  const activeLecture = course?.lectures?.[currentLectureIndex];
  const totalLecture = Math.max(course?.lectures?.length || 1, 1);

  if(loading){
    return (
      <div className='h-full w-full bg-white flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3' />
          <p className='text-secondary/45 text-xs'>
            Loading classroom...
          </p>
        </div>
      </div>
    )
  };

  if(!course || !activeLecture){
    return (
      <div className="h-full w-full bg-white flex items-center justify-center">
        <div className='text-center'>
          <h2 className='text-lg font-semibold mb-2'>
            Lecture not found
          </h2>
          <Link href='/courses' className='text-xs font-medium text-primary hover:underline'>
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white flex flex-col md:flex-row antialiased font-urbanist select-none overflow-hidden">
      <div className="lg:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-200 bg-zinc-50 shrink-0">
        <span>{course.title}</span>
        <button>
          <ListVideoIcon className="w-3.5 h-3.5" />
          <span>
            Lessons ({currentLectureIndex + 1}/{totalLecture})
          </span>
        </button>
      </div>

      <main className="flex-1 h-full min-w-0 overflow-y-auto px-4 sm:px-8 xl:px-12 py-6 sm:py-8 bg-white">
        <div className="max-w-4xl 2xl:max-w-5xl mx-auto w-full">
          <div className="flex items-center gap-1.5 text-xs tracking-wide mb-5 text-secondary/65">
            <Link href="/courses" className="transition hover:text-secondary">
              Courses
            </Link>
            <span className="text-secondary/20">/</span>
            <Link
              className="hover:text-secondary transition"
              href={`/courses/?category=${course.category}`}
            >
              {course.category}
            </Link>
            <span className="text-secondary/20">/</span>
            <span className='text-secondary font-medium truncate'>
              {course.title}
            </span>
          </div>

          <div className=''>

          </div>

          <div></div>

          <div></div>
        </div>
      </main>

      <div></div>
    </div>
  );
}

export default page