export interface LectureData {
  _id?: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview?: boolean;
}

export interface InstructorCourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  thumbnail: string;
  enrolledStudents?: string[];
  createdAt?: string;
  lectures?: LectureData[];
};

export interface FormState {
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: string;
  thumbnail: string;
}
