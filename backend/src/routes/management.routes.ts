import { Router } from "express";
import { ManagementController } from "../controllers/management.controller";

const router = Router();

const createManagementController = new ManagementController();

router.get("/links", createManagementController.handleGetLinks);

export default router;
