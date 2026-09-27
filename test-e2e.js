/**
 * test-e2e.js — Automated end-to-end test script
 * Run while server is running: `node test-e2e.js`
 */

const BASE_URL = process.env.API_URL || "http://localhost:5000/api";

const colors = {
  green: "\x1b[32m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  reset: "\x1b[0m",
};

const logPass = (title) => console.log(`${colors.green}✔ PASS:${colors.reset} ${title}`);
const logFail = (title, err) => {
  console.error(`${colors.red}✖ FAIL:${colors.reset} ${title}`);
  if (err) console.error(err);
  process.exitCode = 1;
};

async function runTests() {
  console.log(`\n${colors.cyan}=== CivicFlow API End-to-End Test Suite ===${colors.reset}\n`);

  // 1. Health check
  try {
    const res = await fetch(`${BASE_URL}/health`);
    const data = await res.json();
    if (res.ok && data.status === "ok") {
      logPass("GET /api/health");
    } else {
      throw new Error(JSON.stringify(data));
    }
  } catch (err) {
    logFail("GET /api/health (Is server running?)", err.message);
    return;
  }

  // 2. Auth: Login as Admin
  let adminToken = "";
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "admin@civicflow.in", password: "Admin@1234" }),
    });
    const data = await res.json();
    if (res.ok && data.token && data.user.role === "admin") {
      adminToken = data.token;
      logPass("POST /api/auth/login (Admin login)");
    } else {
      throw new Error(data.error || "Login failed");
    }
  } catch (err) {
    logFail("POST /api/auth/login (Admin)", err.message);
  }

  // 3. Auth: Register a test user
  let userToken = "";
  const testEmail = `tester_${Date.now()}@example.com`;
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Citizen",
        email: testEmail,
        password: "SecretPassword@123",
        language: "en",
      }),
    });
    const data = await res.json();
    if (res.status === 201 && data.token) {
      userToken = data.token;
      logPass(`POST /api/auth/register (Registered ${testEmail})`);
    } else {
      throw new Error(data.error || "Register failed");
    }
  } catch (err) {
    logFail("POST /api/auth/register", err.message);
  }

  // 4. Municipalities: Get all supported Maharashtra corporations
  try {
    const res = await fetch(`${BASE_URL}/tasks/meta/municipalities`);
    const munList = await res.json();
    if (res.ok && Array.isArray(munList) && munList.length > 0) {
      logPass(
        `GET /api/tasks/meta/municipalities (Found ${munList.length} corporations: ${munList
          .map((m) => m.code)
          .join(", ")})`
      );
    } else {
      throw new Error("Failed to fetch municipalities list");
    }
  } catch (err) {
    logFail("GET /api/tasks/meta/municipalities", err.message);
  }

  // 5. Tasks: Filter by Municipality (BMC - Mumbai)
  try {
    const res = await fetch(`${BASE_URL}/tasks/search?municipality=BMC&q=gumasta`);
    const tasks = await res.json();
    if (res.ok && Array.isArray(tasks) && tasks.length > 0) {
      logPass(
        `GET /api/tasks/search?municipality=BMC&q=gumasta (Found BMC task: "${tasks[0].title}")`
      );
    } else {
      throw new Error("No BMC tasks returned");
    }
  } catch (err) {
    logFail("GET /api/tasks/search?municipality=BMC", err.message);
  }

  // 6. Tasks: Fuzzy search with Fuse.js (General)
  let taskId = "";
  try {
    const res = await fetch(`${BASE_URL}/tasks/search?q=passport`);
    const tasks = await res.json();
    if (res.ok && Array.isArray(tasks) && tasks.length > 0) {
      taskId = tasks[0]._id;
      logPass(`GET /api/tasks/search?q=passport (Found ${tasks.length} task(s), top match: "${tasks[0].title}")`);
    } else {
      throw new Error("No tasks returned or search failed");
    }
  } catch (err) {
    logFail("GET /api/tasks/search", err.message);
  }

  // 5. Tasks: Get single task by ID
  if (taskId) {
    try {
      const res = await fetch(`${BASE_URL}/tasks/${taskId}`);
      const task = await res.json();
      if (res.ok && task._id === taskId) {
        logPass(
          `GET /api/tasks/:id (Fetched "${task.title}" with Google Maps directions: ${Boolean(
            task.googleMapsDirectionsUrl
          )})`
        );
      } else {
        throw new Error(task.error || "Task not found");
      }
    } catch (err) {
      logFail("GET /api/tasks/:id", err.message);
    }

    // 5b. Tasks: Get Google Maps route & stops
    try {
      const res = await fetch(`${BASE_URL}/tasks/${taskId}/map`);
      const mapData = await res.json();
      if (res.ok && mapData.googleMapsDirectionsUrl && Array.isArray(mapData.stops)) {
        logPass(
          `GET /api/tasks/:id/map (Generated Google Maps path with ${mapData.totalStops} office stop(s))`
        );
      } else {
        throw new Error("Failed to generate Google Maps route");
      }
    } catch (err) {
      logFail("GET /api/tasks/:id/map", err.message);
    }
  }

  // 6. Progress: Mark step complete
  if (taskId && userToken) {
    try {
      const res = await fetch(`${BASE_URL}/progress/${taskId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({ stepId: "pass-1" }),
      });
      const data = await res.json();
      if (res.ok && data.completedSteps?.some((s) => s.stepId === "pass-1")) {
        logPass("POST /api/progress/:taskId (Marked step 'pass-1' complete)");
      } else {
        throw new Error(data.error || "Failed to update progress");
      }
    } catch (err) {
      logFail("POST /api/progress/:taskId", err.message);
    }

    // 7. Progress: Retrieve progress
    try {
      const res = await fetch(`${BASE_URL}/progress/${taskId}`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });
      const data = await res.json();
      if (res.ok && data.completedSteps?.length > 0) {
        logPass(`GET /api/progress/:taskId (Verified completed steps: ${data.completedSteps.length})`);
      } else {
        throw new Error(data.error || "Failed to fetch progress");
      }
    } catch (err) {
      logFail("GET /api/progress/:taskId", err.message);
    }
  }

  // 8. Feedback: Submit feedback
  let feedbackId = "";
  if (taskId && userToken) {
    try {
      const res = await fetch(`${BASE_URL}/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({
          taskId,
          stepId: "pass-1",
          rating: 5,
          comment: "Clear instructions and smooth application.",
          flaggedOutdated: false,
        }),
      });
      const data = await res.json();
      if (res.status === 201 && data._id) {
        feedbackId = data._id;
        logPass("POST /api/feedback (Submitted citizen rating & comment)");
      } else {
        throw new Error(data.error || "Feedback submission failed");
      }
    } catch (err) {
      logFail("POST /api/feedback", err.message);
    }
  }

  // 9. Feedback (Admin): Review feedback
  if (feedbackId && adminToken) {
    try {
      const res = await fetch(`${BASE_URL}/admin/feedback/${feedbackId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: "reviewed" }),
      });
      const data = await res.json();
      if (res.ok && data.status === "reviewed") {
        logPass("PATCH /api/admin/feedback/:id (Admin marked feedback as reviewed)");
      } else {
        throw new Error(data.error || "Failed to update feedback");
      }
    } catch (err) {
      logFail("PATCH /api/admin/feedback/:id", err.message);
    }
  }

  // 10. AI Chatbot: Check status
  try {
    const res = await fetch(`${BASE_URL}/chat/status`);
    const statusData = await res.json();
    if (res.ok && statusData.model) {
      logPass(
        `GET /api/chat/status (Gemini Model: ${statusData.model}, Configured: ${statusData.configured})`
      );
    } else {
      throw new Error("Failed to get chatbot status");
    }
  } catch (err) {
    logFail("GET /api/chat/status", err.message);
  }

  // 11. AI Chatbot: Ask citizen query with grounding
  try {
    const res = await fetch(`${BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "What documents do I need for birth certificate in Pune?",
        municipality: "PMC",
      }),
    });
    const chatData = await res.json();
    if (res.ok && chatData.reply) {
      logPass(
        `POST /api/chat (CivicBot responded via [${chatData.source}] with ${chatData.relevantTasks?.length || 0} grounded task(s))`
      );
    } else {
      throw new Error(chatData.error || "CivicBot failed to respond");
    }
  } catch (err) {
    logFail("POST /api/chat", err.message);
  }

  console.log(`\n${colors.cyan}=== Test Run Completed ===${colors.reset}\n`);
}

runTests();
