"use client";

import { DUMMY_USER } from "@/app/assets/assets";
import CourseBasic from "@/app/components/instructor/CourseBasic";
import EditorHeader from "@/app/components/instructor/EditorHeader";
import { LectureData } from "@/app/types/course";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

export interface FormState {
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: string;
  thumbnail: string;
}

const page = () => {
  const { id } = useParams<{ id: string }>;
  const isEdit = Boolean(id);
  const router = useRouter();
  const { user } = { user: DUMMY_USER };

  const [form, setForm] = useState<FormState>({
    title: "",
    description: "",
    category: "Design",
    level: "Beginner",
    price: "0",
    thumbnail: "",
  });

  const [lectures, setLectures] = useState<LectureData[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);

  useEffect(() => {
    if (!user || !id) return;
    setLoading(false);
  }, [id, user, router]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Course title is required");
    if (!form.description.trim())
      return toast.error("Course description is required");
    if (!form.description.trim())
      return toast.error("Course description is required");
    if (!form.category.trim())
      return toast.error("Course category is required");
    if (!form.thumbnail)
      return toast.error("Please provide a course thumbnail");
    if (lectures.length === 0)
      return toast.error("At least one lecture is required");
  };

  const handleFormFieldChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({...prev, [key]: value}))
  };

  if (!user || (user.role !== "instructor" && user.role !== "admin")) {
    return null;
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-xs text-secondary/45">
        Loading course editor...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <EditorHeader 
        isEdit={isEdit} 
        submitting={submitting} 
        onSubmit={handleSubmit} 
      />

      <form onSubmit={handleSubmit} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 max-w-3xl space-y-8">
            <CourseBasic
              form={form}
              onChange={handleFormFieldChange}
            />
            <p></p>
          </div>

          <div className="space-y-6">
            <p></p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default page;
