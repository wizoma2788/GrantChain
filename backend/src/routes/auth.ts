import { Router } from "express";

export const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", async (_req, res) => {
  // TODO: Implement registration — see issue #23
  res.status(201).json({ message: "Not yet implemented" });
});

// POST /api/auth/login
authRouter.post("/login", async (_req, res) => {
  // TODO: Implement login — see issue #23
  res.json({ message: "Not yet implemented" });
});

// GET /api/auth/me
authRouter.get("/me", async (_req, res) => {
  // TODO: Return current user — see issue #23
  res.json({ message: "Not yet implemented" });
});