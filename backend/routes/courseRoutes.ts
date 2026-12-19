import { Router } from "express";
import {
  requireAuth,
  softAuth,
  requireInstructor,
} from "../middleware/auth.js";
import {
  createCourse,
  deleteCourse,
  enrollCourse,
  getAllCourses,
  getCourseById,
  getInstructorCourses,
  getMyEnrollCourses,
  updateCourse,
} from "../controllers/courseController.js";

const courseRouter = Router();

courseRouter.get("/", getAllCourses);
courseRouter.get("/my-courses", requireAuth, getMyEnrollCourses);
courseRouter.get(
  "/instructor",
  requireAuth,
  requireInstructor,
  getInstructorCourses
);
courseRouter.get("/:id", softAuth, getCourseById);

courseRouter.post("/", requireAuth, requireInstructor, createCourse);
courseRouter.put("/:id", requireAuth, requireInstructor, updateCourse);
courseRouter.delete("/:id", requireAuth, requireInstructor, deleteCourse);
courseRouter.post("/:id/enroll", requireAuth, enrollCourse);

export default courseRouter;



