import mongoose from "mongoose";

/* ---------- sub-schemas ---------- */

const requiredDocumentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    official: { type: Boolean, default: false },
  },
  { _id: false }
);

const geoSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { _id: false }
);

const stepSchema = new mongoose.Schema(
  {
    stepId: {
      type: String,
      required: true,
    },
    title: { type: String, required: true },
    officeType: { type: String, required: true },
    address: { type: String, required: true },
    geo: { type: geoSchema, required: true },
    requiredDocuments: [requiredDocumentSchema],
    estimatedCost: { type: Number, default: 0 },
    estimatedDurationMins: { type: Number, default: 30 },
    officeTimings: { type: String, default: "10:00 AM – 5:00 PM, Mon–Fri" },
    holidayNotes: { type: String, default: "" },
    dependsOn: [{ type: String }], // stepIds this step depends on
  },
  { _id: false }
);

/* ---------- main schema ---------- */

const civicTaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },
    municipality: {
      type: String,
      required: [true, "Municipality is required (e.g. PMC, BMC, PCMC)"],
      trim: true,
      index: true,
    },
    city: {
      type: String,
      default: "Pune",
      trim: true,
    },
    state: {
      type: String,
      default: "Maharashtra",
      trim: true,
    },
    keywords: [{ type: String }],
    category: { type: String, required: true },
    steps: [stepSchema],
    verified: { type: Boolean, default: false },
    lastVerifiedAt: { type: Date, default: null },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

// Text index for basic search fallback
civicTaskSchema.index({ title: "text", keywords: "text", category: "text" });

const CivicTask = mongoose.model("CivicTask", civicTaskSchema);
export default CivicTask;
