"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const shortener_controller_1 = require("../controllers/shortener.controller");
const router = (0, express_1.Router)();
const createShortenerController = new shortener_controller_1.ShortenerController();
router.post("/createUrl", createShortenerController.handleCreateUrl);
router.get("/:codigo", createShortenerController.handleGetUrl);
exports.default = router;
