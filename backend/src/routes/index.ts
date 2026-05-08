import { Router } from "express";
import { grantsRouter } from "./grants";
import { authRouter } from "./auth";

export const rootRouter = Router();

rootRouter.use("/auth", authRouter);
rootRouter.use("/grants", grantsRouter);
rootRouter.get("/health", (_req, res) => res.json({ status: "ok" }));