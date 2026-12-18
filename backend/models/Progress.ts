import mongoose, { Schema, Model, InferSchemaType, Types } from "mongoose";

const progressSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    completedLectures: [
      {
        type: String,
      },
    ],
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

progressSchema.index({ user: 1, course: 1 }, { unique: true });

export type IProgress = InferSchemaType<typeof progressSchema> & {
  _id: Types.ObjectId;
};

export const Progress: Model<IProgress> =
  (mongoose.models.Progress as Model<IProgress>) ||
  mongoose.model<IProgress>("Progress", progressSchema);
