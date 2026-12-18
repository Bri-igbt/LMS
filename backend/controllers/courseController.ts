import { Response } from "express";
import { AuthRequest } from "../middleware/auth.js";
import { Course } from "../models/Course.js";
import { User } from "../models/User.js";
import { Progress } from "../models/Progress.js";

// TO GET ALL COURSES
export const getAllCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { search, category, level } = req.query;
    const filter: any = {};

    if (search) {
      filter.$or = [
        { title: { $regex: String(search), $options: "i" } },
        { description: { $regex: String(search), $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      filter.category === category;
    }

    if (level && level !== "All") {
      filter.level === level;
    }

    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      courses,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// TO GET COURSE BY THE ID'S
export const getCourseById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({
        success: false,
        message: "Course not found",
      });
      return;
    }

    const userId = req.user?.id;
    const isEnrolled = userId
      ? course.enrolledStudents.some((id) => id.toString() === userId)
      : false;
    const isInstructor = userId
      ? course.instructor.toString() === userId
      : false;

    res.json({
      success: true,
      course,
      isEnrolled,
      isInstructor,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// TO CREATE A COURSE
export const createCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, description, category, level, price, thumbnail, lectures } =
      req.body;
    if (!title || !description || !thumbnail) {
      res.status(400).json({
        success: false,
        message: "Title, Description and Thumbnail are required",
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

    const course = await Course.create({
      title,
      description,
      category: category || "Development",
      level: level || "Beginner",
      price: Number(price) || 0,
      thumbnail,
      instructor: user._id,
      instructorName: user.name,
      lectures: lectures || [],
      enrolledStudents: [],
    });

    res.status(201).json({
      success: true,
      message: "Course Created Sucessfully",
      course,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// TO UPDATE A COURSE
export const updateCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({
        success: false,
        message: "Course not found",
      });
      return;
    }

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

    Object.assign(course, req.body);
    await course.save();

    res.json({
      success: true,
      course,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update course",
    });
  }
};

// TO DELETE A COURSE
export const deleteCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({
        success: false,
        message: "Course not found",
      });
      return;
    }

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

    await Course.findByIdAndDelete(req.params.id);
    await Progress.deleteMany({ course: req.params.id });

    res.json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to delete course",
    });
  }
};

// TO ENROLL ON A COURSE
export const enrollCourse = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      res.status(404).json({
        success: false,
        message: "Course not found",
      });
      return;
    };

    const userId = req.user?.id;
    const alreadyEnrolled = course.enrolledStudents.some((id) => id.toString() === userId);

    if(!alreadyEnrolled){
      course.enrolledStudents.push(userId as any);
      await course.save();

      await Progress.findOneAndUpdate({ user: userId, course: course._id},
      {$setOnInsert: {completedLectures: [], isCompleted: false}}, {upsert: true})
    };

    res.json({
      success: true,
      message: "Enrolled Successfully"
    })

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// TO GET MY ENROLLED COURSES
export const getMyEnrollCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getInstructorCourses = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {};
