import mongoose from "mongoose";

const completedStepSchema = new mongoose.Schema(
  {
    stepId: { type: String, required: true },
    completedAt: { type: Date, default: Date.now },
    proofDocUrl: { type: String, default: "" },
  },
  { _id: false }
);

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    taskId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CivicTask",
      required: true,
    },
    completedSteps: [completedStepSchema],
    startedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// One progress record per user per task
userProgressSchema.index({ userId: 1, taskId: 1 }, { unique: true });

const UserProgress = mongoose.model("UserProgress", userProgressSchema);
export default UserProgress;
