import mongoose, { Schema, Model, InferSchemaType, Types } from "mongoose";

export const COURSE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export type CourseLevel = (typeof COURSE_LEVELS)[number];

const lectureSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  duration: {
    type: String, 
    trim: true,
  },
  freePreview: {
    type: Boolean,
    default: false,
  },
});

export type ILecture = InferSchemaType<typeof lectureSchema> & {
  _id: Types.ObjectId;
};

const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      enum: COURSE_LEVELS,
      default: "Beginner",
    },
    price: {
      type: Number,
      default: 0,
      min: 0,
    },
    thumbnail: {
      type: String,
      required: true,
    },
    instructor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    instructorName: {
      type: String,
      required: true,
    },
    lectures: [lectureSchema],
    enrolledStudents: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

export type ICourse = InferSchemaType<typeof courseSchema> & {
  _id: Types.ObjectId;
};

export const Course: Model<ICourse> =
  (mongoose.models.Course as Model<ICourse>) ||
  mongoose.model<ICourse>("Course", courseSchema);
