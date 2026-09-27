import UserProgress from "../models/UserProgress.js";
import CivicTask from "../models/CivicTask.js";

/* ─── Get progress for a task ──────────────────────────── */
export const getProgress = async (req, res) => {
  try {
    const progress = await UserProgress.findOne({
      userId: req.user._id,
      taskId: req.params.taskId,
    });

    if (!progress) {
      return res.json({ completedSteps: [], startedAt: null });
    }

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Start or update progress (mark step complete) ───── */
export const updateProgress = async (req, res) => {
  try {
    const { stepId } = req.body;

    // Validate that the task and step exist
    const task = await CivicTask.findById(req.params.taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    const stepExists = task.steps.some((s) => s.stepId === stepId);
    if (!stepExists) return res.status(404).json({ error: "Step not found in this task" });

    // Upsert the progress document
    let progress = await UserProgress.findOne({
      userId: req.user._id,
      taskId: req.params.taskId,
    });

    if (!progress) {
      progress = await UserProgress.create({
        userId: req.user._id,
        taskId: req.params.taskId,
        completedSteps: [{ stepId, completedAt: new Date() }],
      });
    } else {
      // Avoid duplicates
      const alreadyDone = progress.completedSteps.some(
        (s) => s.stepId === stepId
      );
      if (alreadyDone) {
        return res
          .status(409)
          .json({ error: "Step already marked as complete" });
      }

      progress.completedSteps.push({ stepId, completedAt: new Date() });
      await progress.save();
    }

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Upload proof document for a step ─────────────────── */
export const uploadProof = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const { taskId, stepId } = req.params;

    let progress = await UserProgress.findOne({
      userId: req.user._id,
      taskId,
    });

    if (!progress) {
      // Auto-create progress and mark step complete with proof
      progress = await UserProgress.create({
        userId: req.user._id,
        taskId,
        completedSteps: [
          {
            stepId,
            completedAt: new Date(),
            proofDocUrl: `/uploads/${req.file.filename}`,
          },
        ],
      });
    } else {
      const step = progress.completedSteps.find((s) => s.stepId === stepId);
      if (step) {
        step.proofDocUrl = `/uploads/${req.file.filename}`;
        await progress.save();
      } else {
        progress.completedSteps.push({
          stepId,
          completedAt: new Date(),
          proofDocUrl: `/uploads/${req.file.filename}`,
        });
        await progress.save();
      }
    }

    res.json({
      message: "Proof uploaded successfully",
      proofDocUrl: `/uploads/${req.file.filename}`,
      progress,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
