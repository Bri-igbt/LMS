'use client';

import { DUMMY_COURSES, DUMMY_USER } from '@/app/assets/assets';
import { useState } from 'react'

export interface LectureData {
  _id: string;
  title: string;
  videoUrl: string;
  duration: string;
  freePreview: boolean;
};

export interface InstructorCourseData{
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  thumbnail: string;
  enrolledStudents: string[];
  createdAt: string;
  lectures: LectureData[];
}

const page = () => {
  const {user} = {user: DUMMY_USER};
  const [courses, setCourses] = useState<InstructorCourseData[]>([]);

  const fetchInstructorCourses = async () => {
    setCourses(DUMMY_COURSES as any);
  };

  

  return (
    <div>pa</div>
  )
}

export default page