import Feedback from "../models/Feedback.js";

/* ─── Submit feedback (any authenticated user) ─────────── */
export const submitFeedback = async (req, res) => {
  try {
    const { taskId, stepId, rating, comment, flaggedOutdated } = req.body;

    const feedback = await Feedback.create({
      userId: req.user._id,
      taskId,
      stepId: stepId || null,
      rating,
      comment: comment || "",
      flaggedOutdated: flaggedOutdated || false,
    });

    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── List all feedback (admin) ────────────────────────── */
export const listFeedback = async (req, res) => {
  try {
    const { status, taskId, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (taskId) filter.taskId = taskId;

    const total = await Feedback.countDocuments(filter);
    const feedback = await Feedback.find(filter)
      .populate("userId", "name email")
      .populate("taskId", "title")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: feedback,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Update feedback status (admin) ───────────────────── */
export const updateFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!feedback) {
      return res.status(404).json({ error: "Feedback not found" });
    }

    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
