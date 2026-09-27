import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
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
    stepId: { type: String, default: null },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: { type: String, default: "", maxlength: 2000 },
    flaggedOutdated: { type: Boolean, default: false },
    status: {
      type: String,
      default: "pending",
      enum: ["pending", "reviewed"],
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;
