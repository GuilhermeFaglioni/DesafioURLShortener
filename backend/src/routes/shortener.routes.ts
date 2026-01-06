import { Router } from "express";
import { ShortenerController } from "../controllers/shortener.controller";

const router = Router();

const createShortenerController = new ShortenerController();

router.post("/createUrl", createShortenerController.handleCreateUrl);
router.get("/:codigo", createShortenerController.handleGetUrl);

export default router;