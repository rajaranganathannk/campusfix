import { Router } from "express";
import authRoutes from "./auth.routes.js";
import complaintRoutes from "./complaint.routes.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "campusfix-server" });
});

router.use("/auth", authRoutes);
router.use("/complaints", complaintRoutes);

export default router;