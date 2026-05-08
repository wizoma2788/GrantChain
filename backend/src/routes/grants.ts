import { Router } from "express";
import { authenticate } from "../middleware/auth";

export const grantsRouter = Router();

// GET /api/grants — list all open grants
grantsRouter.get("/", async (_req, res) => {
  // TODO: Implement grant listing with filters — see issue #19
  res.json({ data: [], total: 0, message: "Not yet implemented" });
});

// GET /api/grants/:id
grantsRouter.get("/:id", async (req, res) => {
  // TODO: Implement single grant fetch — see issue #19
  res.json({ id: req.params.id, message: "Not yet implemented" });
});

// POST /api/grants
grantsRouter.post("/", authenticate, async (_req, res) => {
  // TODO: Implement grant creation — see issue #19
  res.status(201).json({ message: "Not yet implemented" });
});

// PATCH /api/grants/:id
grantsRouter.patch("/:id", authenticate, async (req, res) => {
  // TODO: Implement grant update — see issue #19
  res.json({ id: req.params.id, message: "Not yet implemented" });
});