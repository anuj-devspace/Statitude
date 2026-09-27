import Fuse from "fuse.js";
import CivicTask from "../models/CivicTask.js";

// In-memory Fuse index — rebuilt when tasks are created/updated
let fuseIndex = null;

const buildFuseIndex = async () => {
  const tasks = await CivicTask.find().lean();
  fuseIndex = new Fuse(tasks, {
    keys: [
      { name: "title", weight: 0.35 },
      { name: "keywords", weight: 0.35 },
      { name: "category", weight: 0.15 },
      { name: "municipality", weight: 0.15 },
      { name: "city", weight: 0.1 },
    ],
    threshold: 0.4,
    includeScore: true,
  });
};

/* ─── Search with optional municipality filter ─────────── */
export const searchTasks = async (req, res) => {
  try {
    const { q, municipality } = req.query;

    // Rebuild index if it doesn't exist yet
    if (!fuseIndex) await buildFuseIndex();

    let results = [];

    if (!q || q.trim() === "") {
      const filter = {};
      if (municipality) {
        filter.municipality = new RegExp(`^${municipality.trim()}$`, "i");
      }
      results = await CivicTask.find(filter).lean();
      return res.json(results);
    }

    // Fuzzy search
    const fuseMatches = fuseIndex.search(q).map((r) => ({
      ...r.item,
      _score: r.score,
    }));

    if (municipality) {
      const targetMun = municipality.trim().toLowerCase();
      results = fuseMatches.filter(
        (t) => t.municipality && t.municipality.toLowerCase() === targetMun
      );
    } else {
      results = fuseMatches;
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Get list of all available municipalities ─────────── */
export const getMunicipalities = async (_req, res) => {
  try {
    const list = await CivicTask.aggregate([
      {
        $group: {
          _id: "$municipality",
          city: { $first: "$city" },
          state: { $first: "$state" },
          taskCount: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          code: "$_id",
          city: 1,
          state: 1,
          taskCount: 1,
        },
      },
      { $sort: { code: 1 } },
    ]);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Get by ID ────────────────────────────────────────── */
export const getTaskById = async (req, res) => {
  try {
    const task = await CivicTask.findById(req.params.id).populate(
      "verifiedBy",
      "name email"
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Create (admin) ───────────────────────────────────── */
export const createTask = async (req, res) => {
  try {
    const task = await CivicTask.create(req.body);
    // Rebuild fuse index after creating a task
    await buildFuseIndex();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Update (admin) ───────────────────────────────────── */
export const updateTask = async (req, res) => {
  try {
    const task = await CivicTask.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    // Rebuild fuse index after updating a task
    await buildFuseIndex();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
