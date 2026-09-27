import UserProgress from "../models/UserProgress.js";
import CivicTask from "../models/CivicTask.js";

const inMemoryProgress = new Map();

/* ─── Get progress for a task ──────────────────────────── */
export const getProgress = async (req, res) => {
  try {
    const key = `${req.user._id}_${req.params.taskId}`;
    let progress = null;
    try {
      progress = await UserProgress.findOne({
        userId: req.user._id,
        taskId: req.params.taskId,
      });
    } catch (e) {
      progress = inMemoryProgress.get(key);
    }

    if (!progress && inMemoryProgress.has(key)) {
      progress = inMemoryProgress.get(key);
    }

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
    const { taskId } = req.params;
    const key = `${req.user._id}_${taskId}`;

    let progress = null;
    try {
      progress = await UserProgress.findOne({ userId: req.user._id, taskId });
      if (!progress) {
        progress = await UserProgress.create({
          userId: req.user._id,
          taskId,
          completedSteps: [{ stepId, completedAt: new Date() }],
        });
      } else {
        const alreadyDone = progress.completedSteps.some((s) => s.stepId === stepId);
        if (!alreadyDone) {
          progress.completedSteps.push({ stepId, completedAt: new Date() });
          await progress.save();
        }
      }
    } catch (e) {
      // Memory fallback
      progress = inMemoryProgress.get(key) || {
        _id: "prg_" + Date.now(),
        userId: req.user._id,
        taskId,
        completedSteps: [],
        startedAt: new Date().toISOString(),
      };

      const alreadyDone = progress.completedSteps.some((s) => s.stepId === stepId);
      if (!alreadyDone) {
        progress.completedSteps.push({ stepId, completedAt: new Date().toISOString(), proofDocUrl: "" });
      }
      inMemoryUsersProgress(key, progress);
    }

    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

function inMemoryUsersProgress(key, progress) {
  inMemoryProgress.set(key, progress);
}

/* ─── Upload proof document for a step ─────────────────── */
export const uploadProof = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const { taskId, stepId } = req.params;
    const key = `${req.user._id}_${taskId}`;
    const proofUrl = `/uploads/${req.file.filename}`;

    let progress = inMemoryProgress.get(key) || {
      _id: "prg_" + Date.now(),
      userId: req.user._id,
      taskId,
      completedSteps: [],
      startedAt: new Date().toISOString(),
    };

    try {
      const dbProg = await UserProgress.findOne({ userId: req.user._id, taskId });
      if (dbProg) progress = dbProg;
    } catch (e) {}

    const existingStep = progress.completedSteps.find((s) => s.stepId === stepId);
    if (existingStep) {
      existingStep.proofDocUrl = proofUrl;
    } else {
      progress.completedSteps.push({
        stepId,
        completedAt: new Date().toISOString(),
        proofDocUrl: proofUrl,
      });
    }

    if (typeof progress.save === "function") {
      try {
        await progress.save();
      } catch (e) {}
    }
    inMemoryProgress.set(key, progress);

    res.json({
      message: "Proof uploaded successfully",
      proofDocUrl: proofUrl,
      progress,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
