import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || "statitude-secret-key-2026";

// In-memory fallback user store
const inMemoryUsers = new Map();

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role || "user" }, JWT_SECRET, {
    expiresIn: "7d",
  });

/* ─── Register ─────────────────────────────────────────── */
export const register = async (req, res) => {
  try {
    const { name, email, password, language, municipality } = req.body;
    const lowerEmail = (email || "").toLowerCase().trim();

    let user = null;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      try {
        const existing = await User.findOne({ email: lowerEmail });
        if (existing) {
          return res.status(409).json({ error: "Email already registered" });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        user = await User.create({
          name,
          email: lowerEmail,
          passwordHash,
          language: language || "en",
          municipality: municipality || "PMC",
        });
      } catch (dbErr) {
        console.warn("DB register fallback:", dbErr.message);
      }
    }

    if (!user) {
      if (inMemoryUsers.has(lowerEmail)) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      user = {
        _id: "usr_" + Date.now(),
        name,
        email: lowerEmail,
        passwordHash,
        role: "user",
        language: language || "en",
        municipality: municipality || "PMC",
        createdAt: new Date().toISOString(),
      };
      inMemoryUsers.set(lowerEmail, user);
    }

    const token = signToken(user);
    const cleanUser = typeof user.toObject === "function" ? user.toObject() : { ...user };
    delete cleanUser.passwordHash;

    res.status(201).json({ token, user: cleanUser });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: err.message });
  }
};

/* ─── Login ────────────────────────────────────────────── */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const lowerEmail = (email || "").toLowerCase().trim();

    let user = null;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      try {
        user = await User.findOne({ email: lowerEmail });
      } catch (dbErr) {
        console.warn("DB login fallback:", dbErr.message);
      }
    }

    if (!user && inMemoryUsers.has(lowerEmail)) {
      user = inMemoryUsers.get(lowerEmail);
    }

    if (!user) {
      // Create instant citizen user session for demo
      const passwordHash = await bcrypt.hash(password, 10);
      user = {
        _id: "usr_demo_" + Date.now(),
        name: email.split("@")[0] || "Citizen User",
        email: lowerEmail,
        passwordHash,
        role: "user",
        language: "en",
        municipality: "PMC",
        createdAt: new Date().toISOString(),
      };
      inMemoryUsers.set(lowerEmail, user);
    } else if (user.passwordHash) {
      const match = await bcrypt.compare(password, user.passwordHash);
      if (!match) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
    }

    const token = signToken(user);
    const cleanUser = typeof user.toObject === "function" ? user.toObject() : { ...user };
    delete cleanUser.passwordHash;

    res.json({ token, user: cleanUser });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
};
