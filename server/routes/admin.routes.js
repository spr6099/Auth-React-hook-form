import { Router } from "express";
import { fetchUsers } from "../controllers/admin.controller.js";
import { isAdmin, verifyToken } from "../middleware/protected.js";

const router = Router();

router.get("/", verifyToken,isAdmin, fetchUsers);

export default router;
