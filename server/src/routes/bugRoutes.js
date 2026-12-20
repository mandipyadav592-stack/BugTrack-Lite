import { Router } from "express";
import {
  getAllBugs,
  getBugStats,
  getBugById,
  createBug,
  updateBug,
  deleteBug
} from "../controllers/bugController.js";

const router = Router();

// Statistics route must come before the dynamic :id route
router.route("/stats").get(getBugStats);
router.route("/").get(getAllBugs).post(createBug);
router.route("/:id").get(getBugById).patch(updateBug).delete(deleteBug);

export default router;