import { Response } from "express";
import mongoose, { QueryFilter } from "mongoose";
import { AuthRequest } from "../middleware/auth.js";
import {
  Course,
  ICourse,
  COURSE_LEVELS,
  CourseLevel,
} from "../models/Course.js";
import { User } from "../models/User.js";
import { Progress } from "../models/Progress.js";

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const serverError = (res: Response, error: unknown, label: string) => {
  console.error(`${label}:`, error);
  res.status(500).json({ success: false, message: "Something went wrong" });
};

const notFound = (res: Response, message = "Course not found") =>
  res.status(404).json({ success: false, message });

const sanitizeLectures = (input: unknown) => {
  if (!Array.isArray(input)) return [];
  return input
    .filter(
      (l) =>
        l &&
        typeof l.title === "string" &&
        l.title.trim() &&
        typeof l.videoUrl === "string" &&
        l.videoUrl
    )
    .map((l) => ({
      ...(l._id && mongoose.isValidObjectId(l._id) ? { _id: l._id } : {}),
      title: l.title.trim(),
      videoUrl: l.videoUrl,
      duration:
        typeof l.duration === "string"
          ? l.duration.trim() || undefined
          : undefined,
      freePreview: Boolean(l.freePreview),
    }));
};

const pickCourseFields = (body: Record<string, unknown>) => {
  const out: Record<string, unknown> = {};

  if (typeof body.title === "string" && body.title.trim())
    out.title = body.title.trim();
  if (typeof body.description === "string" && body.description.trim())
    out.description = body.description.trim();
  if (typeof body.category === "string" && body.category.trim())
    out.category = body.category.trim();
  if (
    typeof body.level === "string" &&
    COURSE_LEVELS.includes(body.level as CourseLevel)
  )
    out.level = body.level;
  if (body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isNaN(price) && price >= 0) out.price = price;
  }
  if (typeof body.thumbnail === "string" && body.thumbnail)
    out.thumbnail = body.thumbnail;
  if (body.lectures !== undefined)
    out.lectures = sanitizeLectures(body.lectures);

  return out;
};

const withVisibleVideos = (
  course: ICourse & { toObject: () => any },
  canViewAll: boolean
) => {
  const obj = course.toObject();
  if (!canViewAll) {
    obj.lectures = obj.lectures.map((l: any) => {
      if (l.freePreview) return l;
      const { videoUrl: _hidden, ...rest } = l;
      return rest;
    });
  }
  return obj;
};


// GET ALL COURSES
export const getAllCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { search, category, level } = req.query;
    const filter: QueryFilter<ICourse> = {};

    if (typeof search === "string" && search.trim()) {
      const pattern = escapeRegex(search.trim());
      filter.$or = [
        { title: { $regex: pattern, $options: "i" } },
        { description: { $regex: pattern, $options: "i" } },
        { instructorName: { $regex: pattern, $options: "i" } },
        { category: { $regex: pattern, $options: "i" } },
      ];
    }

    if (typeof category === "string" && category !== "All") {
      filter.category = category;
    }

    if (
      typeof level === "string" &&
      COURSE_LEVELS.includes(level as CourseLevel)
    ) {
      filter.level = level as CourseLevel;
    }

    const courses = await Course.find(filter)
      .select("-lectures.videoUrl")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      courses,
    });
  } catch (error) {
    serverError(res, error, "getAllCourses");
  }
};

// GET COURSE BY ID
export const getCourseById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);

    const course = await Course.findById(req.params.id);
    if (!course) return void notFound(res);

    const userId = req.user?.id;
    const isEnrolled = userId
      ? course.enrolledStudents.some((id) => id.toString() === userId)
      : false;
    const isInstructor = userId
      ? course.instructor.toString() === userId
      : false;
    const isAdmin = req.user?.role === "admin";

    res.json({
      success: true,
      course: withVisibleVideos(course, isEnrolled || isInstructor || isAdmin),
      isEnrolled,
      isInstructor,
    });

  } catch (error) {
    serverError(res, error, "getCourseById");
  }
};

// CREATE COURSE
export const createCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const fields = pickCourseFields(req.body ?? {});

    if (
      !fields.title ||
      !fields.description ||
      !fields.thumbnail ||
      !fields.category
    ) {
      res.status(400).json({
        success: false,
        message: "Title, description, category and thumbnail are required",
      });
      return;
    }

    const user = await User.findById(req.user?.id);
    if (!user) {
      res.status(404).json({
        success: false,
        message: "Instructor not found",
      });
      return;
    }

    if (user.role !== "instructor" && user.role !== "admin") {
      res.status(403).json({
        success: false,
        message: "Instructor account required",
      });
      return;
    }

    const course = await Course.create({
      ...fields,
      instructor: user._id,
      instructorName: user.name,
      enrolledStudents: [],
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });

  } catch (error) {
    serverError(res, error, "createCourse");
  }
};

// UPDATE COURSE
export const updateCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);

    const course = await Course.findById(req.params.id);
    if (!course) return void notFound(res);

    if (
      course.instructor.toString() !== req.user?.id &&
      req.user?.role !== "admin"
    ) {
      res.status(403).json({
        success: false,
        message: "Unauthorized to update this course",
      });
      return;
    }

    course.set(pickCourseFields(req.body ?? {}));
    await course.save();

    res.json({
      success: true,
      course,
    });
  } catch (error) {
    serverError(res, error, "updateCourse");
  }
};

// DELETE COURSE
export const deleteCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);

    const course = await Course.findById(req.params.id);
    if (!course) return void notFound(res);

    if (
      course.instructor.toString() !== req.user?.id &&
      req.user?.role !== "admin"
    ) {
      res.status(403).json({
        success: false,
        message: "Unauthorized to delete this course",
      });
      return;
    }

    await Course.findByIdAndDelete(course._id);
    await Progress.deleteMany({ course: course._id });

    res.json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    serverError(res, error, "deleteCourse");
  }
};

// ENROLL
export const enrollCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
      return;
    }

    if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);

    const course = await Course.findById(req.params.id).select("_id price");
    if (!course) return void notFound(res);

    // TODO: if course.price > 0, verify payment here before enrolling.

    await Course.updateOne(
      { _id: course._id },
      { $addToSet: { enrolledStudents: userId } }
    );

    await Progress.findOneAndUpdate(
      { user: userId, course: course._id },
      { $setOnInsert: { completedLectures: [], isCompleted: false } },
      { upsert: true }
    );

    res.json({
      success: true,
      message: "Enrolled successfully",
    });
  } catch (error) {
    serverError(res, error, "enrollCourse");
  }
};

// MY ENROLLED COURSES
export const getMyEnrollCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
      return;
    }

    const courses = await Course.find({ enrolledStudents: userId }).sort({
      updatedAt: -1,
    });

    const progressList = await Progress.find({
      user: userId,
      course: { $in: courses.map((c) => c._id) },
    });
    const progressMap = new Map(
      progressList.map((p) => [p.course.toString(), p])
    );

    const results = courses.map((course) => {
      const progress = progressMap.get(course._id.toString());

      const lectureIds = new Set(course.lectures.map((l) => String(l._id)));
      const completedCount =
        progress?.completedLectures.filter((id) => lectureIds.has(id)).length ??
        0;
      const total = lectureIds.size;

      const percentage =
        total > 0 ? Math.round((completedCount / total) * 100) : 0;
      const isCompleted = total > 0 && completedCount >= total;

      return {
        ...course.toObject(),
        progressPercentage: percentage,
        completedLecturesCount: completedCount,
        isCompleted,
      };
    });

    res.json({
      success: true,
      courses: results,
    });
  } catch (error) {
    serverError(res, error, "getMyEnrollCourses");
  }
};

// INSTRUCTOR'S COURSES
export const getInstructorCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Not authenticated",
      });
      return;
    }

    const courses = await Course.find({ instructor: userId }).sort({
      createdAt: -1,
    });
    res.json({
      success: true,
      courses,
    });
  } catch (error) {
    serverError(res, error, "getInstructorCourses");
  }
};
