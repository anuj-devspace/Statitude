import Fuse from "fuse.js";
import CivicTask from "../models/CivicTask.js";

// Citizen Thesaurus & Layman Intent Mapping for Indian Civic Services
export const CIVIC_SYNONYMS = {
  // Birth & Child Care
  baby: ["birth certificate", "newborn", "janam", "child"],
  born: ["birth certificate", "newborn", "child"],
  newborn: ["birth certificate", "janam praman patra"],
  bacha: ["birth certificate", "janam"],
  bachha: ["birth certificate", "janam"],
  child: ["birth certificate", "minor"],
  infant: ["birth certificate", "newborn"],
  delivery: ["birth certificate", "hospital"],
  hospital: ["birth certificate", "kem hospital"],
  janam: ["birth certificate", "janam praman patra"],
  janm: ["birth certificate", "janam praman patra"],

  // Business, Trade & Commercial
  shop: ["shop act", "gumasta", "trade license", "commercial"],
  shops: ["shop act", "gumasta", "trade license", "commercial"],
  shope: ["shop act", "gumasta", "trade license"],
  dukan: ["shop act", "gumasta", "trade license", "business"],
  dukaan: ["shop act", "gumasta", "trade license", "business"],
  store: ["shop act", "gumasta", "commercial", "trade license", "business registration"],
  stores: ["shop act", "gumasta", "commercial", "trade license", "business registration"],
  retail: ["shop act", "gumasta", "commercial"],
  business: ["business registration", "udyam", "gumasta", "trade license"],
  startup: ["business registration", "udyam", "msme"],
  trade: ["trade license", "gumasta", "commercial"],
  company: ["business registration", "trade license"],
  firm: ["business registration", "trade license"],
  factory: ["trade license", "factory license"],
  karkhana: ["trade license", "factory license"],
  vyapar: ["business registration", "trade license", "gumasta"],
  restaurant: ["trade license", "shop act", "gumasta"],
  hotel: ["trade license", "shop act", "gumasta"],
  cafe: ["trade license", "shop act", "gumasta"],
  commercial: ["commercial establishment", "gumasta", "trade license"],
  gumasta: ["shop act", "commercial establishment"],
  udyam: ["msme", "business registration"],
  msme: ["udyam", "business registration"],

  // Travel, Passport & Abroad
  passport: ["passport", "travel document", "mea", "police verification"],
  passports: ["passport", "travel document"],
  pasport: ["passport"],
  abroad: ["passport", "visa", "travel document"],
  foreign: ["passport", "visa"],
  travel: ["passport", "travel document"],
  flight: ["passport", "travel document", "visa"],
  flights: ["passport", "travel document", "visa"],
  plane: ["passport", "travel document"],
  airplane: ["passport", "travel document"],
  air: ["passport", "travel document"],
  airport: ["passport", "travel document"],
  visa: ["passport", "travel document"],
  trip: ["passport", "travel document"],
  videsh: ["passport"],
  dubai: ["passport", "visa"],
  america: ["passport", "visa"],
  tour: ["passport", "travel document"],

  // Police & Verification
  police: ["police verification", "passport"],
  verification: ["police verification", "passport"],

  // Premises & Utility Documents
  electricity: ["electricity bill", "address proof", "shop act"],
  lightbill: ["electricity bill", "address proof"],
  rent: ["rent agreement", "address proof", "shop act"],
  agreement: ["rent agreement", "shop act"],
  dsc: ["digital signature certificate", "udyam"],
  signature: ["digital signature certificate"],
};

// In-memory Fuse index — rebuilt when tasks are created/updated
let fuseIndex = null;
let rawTasksCache = [];

const buildFuseIndex = async () => {
  const tasks = await CivicTask.find().lean();
  rawTasksCache = tasks;

  // Enhance items with step titles and required document names for deep search
  const searchableTasks = tasks.map((t) => ({
    ...t,
    _stepTitles: (t.steps || []).map((s) => s.title).join(" "),
    _stepDocs: (t.steps || [])
      .flatMap((s) => (s.requiredDocuments || []).map((d) => d.name))
      .join(" "),
  }));

  fuseIndex = new Fuse(searchableTasks, {
    keys: [
      { name: "title", weight: 0.35 },
      { name: "keywords", weight: 0.30 },
      { name: "category", weight: 0.15 },
      { name: "_stepTitles", weight: 0.15 },
      { name: "_stepDocs", weight: 0.10 },
      { name: "municipality", weight: 0.15 },
      { name: "city", weight: 0.10 },
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
  });
};

export const attachGoogleMapsData = (taskObj) => {
  if (!taskObj) return taskObj;
  const task =
    typeof taskObj.toObject === "function" ? taskObj.toObject() : { ...taskObj };

  const validStops = (task.steps || []).filter(
    (s) => s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number"
  );

  // 1. Individual step map links
  if (Array.isArray(task.steps)) {
    task.steps = task.steps.map((step) => {
      const s = { ...step };
      if (s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number") {
        s.googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${s.geo.lat},${s.geo.lng}`;
      }
      return s;
    });
  }

  // 2. Multi-stop path navigation link
  if (validStops.length >= 2) {
    const path = validStops.map((s) => `${s.geo.lat},${s.geo.lng}`).join("/");
    task.googleMapsDirectionsUrl = `https://www.google.com/maps/dir/${path}`;
    task.totalMapStops = validStops.length;
  } else if (validStops.length === 1) {
    task.googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${validStops[0].geo.lat},${validStops[0].geo.lng}`;
    task.totalMapStops = 1;
  } else {
    task.googleMapsDirectionsUrl = null;
    task.totalMapStops = 0;
  }

  return task;
};

const sanitizeTask = (t) => {
  const clean = { ...t };
  delete clean._stepTitles;
  delete clean._stepDocs;
  return attachGoogleMapsData(clean);
};

// Helper to perform semantic and fuzzy search with intent expansion
const performSmartSearch = async (q, municipality) => {
  if (!fuseIndex) await buildFuseIndex();

  if (!q || q.trim() === "") {
    let all = rawTasksCache.map((t) => sanitizeTask(t));
    if (municipality && municipality.toUpperCase() !== "ALL") {
      const targetMun = municipality.trim().toLowerCase();
      all = all.filter(
        (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
      );
    }
    return { directMatches: all, recommendations: [], relatedConcepts: [] };
  }

  const queryStr = q.trim();

  // 1. Direct Fuzzy Search
  const rawMatches = fuseIndex.search(queryStr).filter((r) => r.score < 0.45);
  const directMatches = rawMatches.map((r) => ({
    ...sanitizeTask(r.item),
    _score: r.score,
    matchType: "direct",
    matchReason: "Direct match on title, keywords, or steps",
  }));

  // 2. Tokenize Query and Map Citizen Intent Synonyms
  const tokens = queryStr
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const matchedConcepts = [];
  tokens.forEach((tok) => {
    if (CIVIC_SYNONYMS[tok]) {
      CIVIC_SYNONYMS[tok].forEach((concept) => {
        matchedConcepts.push({ concept, matchedFrom: tok });
      });
    }
  });

  // 3. Collect Recommendations from Related Concepts
  const recommendations = [];
  matchedConcepts.forEach(({ concept, matchedFrom }) => {
    const conceptMatches = fuseIndex.search(concept).filter((r) => r.score < 0.35);
    conceptMatches.forEach((r) => {
      const id = r.item._id.toString();
      const inDirect = directMatches.some((d) => d._id.toString() === id);
      const inRecs = recommendations.some((rc) => rc._id.toString() === id);

      if (!inDirect && !inRecs) {
        recommendations.push({
          ...sanitizeTask(r.item),
          _score: r.score,
          matchType: "recommended",
          matchReason: `Recommended: relates to "${matchedFrom}" (${concept})`,
        });
      }
    });
  });

  // 4. Apply Municipality Filter if provided (Always include STATEWIDE tasks like Passport)
  let filteredDirect = directMatches;
  let filteredRecs = recommendations;

  if (municipality && municipality.toUpperCase() !== "ALL") {
    const targetMun = municipality.trim().toLowerCase();
    filteredDirect = filteredDirect.filter(
      (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
    );
    filteredRecs = filteredRecs.filter(
      (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
    );
  }

  return {
    directMatches: filteredDirect,
    recommendations: filteredRecs,
    relatedConcepts: [...new Set(matchedConcepts.map((c) => c.concept))],
  };
};

/* ─── Search with recommendations and optional municipality filter ─────────── */
export const searchTasks = async (req, res) => {
  try {
    const { q, municipality, split } = req.query;
    const { directMatches, recommendations, relatedConcepts } =
      await performSmartSearch(q, municipality);

    if (split === "true" || split === "1") {
      return res.json({
        query: q || "",
        totalCount: directMatches.length + recommendations.length,
        directMatches,
        recommendations,
        relatedConcepts,
      });
    }

    // Default: Combined array with direct matches first, then recommendations
    res.json([...directMatches, ...recommendations]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Dedicated Recommendations & Intent Suggestions endpoint ─────────── */
export const getRecommendations = async (req, res) => {
  try {
    const { q, municipality } = req.query;
    const result = await performSmartSearch(q, municipality);
    res.json({
      query: q || "",
      totalCount: result.directMatches.length + result.recommendations.length,
      directMatches: result.directMatches,
      recommendations: result.recommendations,
      relatedConcepts: result.relatedConcepts,
    });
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

/* ─── Get by ID (enriched with Google Maps URLs) ───────── */
export const getTaskById = async (req, res) => {
  try {
    const task = await CivicTask.findById(req.params.id).populate(
      "verifiedBy",
      "name email"
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(attachGoogleMapsData(task));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Get Task Map & Route (Google Maps + GeoJSON) ─────── */
export const getTaskMap = async (req, res) => {
  try {
    const rawTask = await CivicTask.findById(req.params.id).lean();
    if (!rawTask) return res.status(404).json({ error: "Task not found" });

    const task = attachGoogleMapsData(rawTask);
    const validStops = (task.steps || []).filter(
      (s) => s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number"
    );

    let bounds = null;
    if (validStops.length > 0) {
      const lats = validStops.map((s) => s.geo.lat);
      const lngs = validStops.map((s) => s.geo.lng);
      bounds = {
        minLat: Math.min(...lats),
        maxLat: Math.max(...lats),
        minLng: Math.min(...lngs),
        maxLng: Math.max(...lngs),
      };
    }

    const stops = validStops.map((s, idx) => ({
      stepNumber: idx + 1,
      stepId: s.stepId,
      title: s.title,
      officeType: s.officeType,
      address: s.address,
      lat: s.geo.lat,
      lng: s.geo.lng,
      officeTimings: s.officeTimings,
      googleMapsUrl: s.googleMapsUrl,
    }));

    const geoJsonPath = {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: validStops.map((s) => [s.geo.lng, s.geo.lat]),
      },
      properties: {
        taskId: task._id,
        taskTitle: task.title,
        totalStops: validStops.length,
      },
    };

    res.json({
      taskId: task._id,
      taskTitle: task.title,
      municipality: task.municipality,
      city: task.city,
      state: task.state,
      totalStops: validStops.length,
      googleMapsDirectionsUrl: task.googleMapsDirectionsUrl,
      stops,
      bounds,
      geoJsonPath,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Multi-Task Route Builder (Connect Multiple Tasks across a Municipality) ─── */
export const getMultiTaskRoute = async (req, res) => {
  try {
    const { taskIds, municipality } = req.query;
    let filter = {};

    if (taskIds) {
      const ids = taskIds.split(",").map((id) => id.trim()).filter(Boolean);
      filter._id = { $in: ids };
    } else if (municipality) {
      filter.municipality = new RegExp(`^${municipality.trim()}$`, "i");
    } else {
      return res.status(400).json({
        error: "Provide ?municipality=BMC (or ?taskIds=id1,id2) to generate a multi-task path",
      });
    }

    const tasks = await CivicTask.find(filter).lean();
    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ error: "No matching tasks found" });
    }

    const allStops = [];
    tasks.forEach((t) => {
      (t.steps || []).forEach((s) => {
        if (s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number") {
          allStops.push({
            taskId: t._id,
            taskTitle: t.title,
            stepId: s.stepId,
            stepTitle: s.title,
            officeType: s.officeType,
            address: s.address,
            lat: s.geo.lat,
            lng: s.geo.lng,
            officeTimings: s.officeTimings,
          });
        }
      });
    });

    // Remove near-identical duplicate coordinates (e.g. if multiple tasks visit BMC HQ)
    const uniqueStops = [];
    allStops.forEach((stop) => {
      const exists = uniqueStops.some(
        (u) => Math.abs(u.lat - stop.lat) < 0.0005 && Math.abs(u.lng - stop.lng) < 0.0005
      );
      if (!exists) uniqueStops.push(stop);
    });

    const googleMapsDirectionsUrl =
      uniqueStops.length >= 2
        ? `https://www.google.com/maps/dir/${uniqueStops.map((s) => `${s.lat},${s.lng}`).join("/")}`
        : uniqueStops.length === 1
        ? `https://www.google.com/maps/search/?api=1&query=${uniqueStops[0].lat},${uniqueStops[0].lng}`
        : null;

    res.json({
      municipality: municipality ? municipality.toUpperCase() : "COMBINED",
      tasksCount: tasks.length,
      tasks: tasks.map((t) => ({ id: t._id, title: t.title })),
      totalStops: uniqueStops.length,
      googleMapsDirectionsUrl,
      stops: uniqueStops.map((s, idx) => ({ stopNumber: idx + 1, ...s })),
    });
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
