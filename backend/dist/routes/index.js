"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const shortener_routes_1 = __importDefault(require("./shortener.routes"));
const routes = (0, express_1.Router)();
routes.use("/shortener", shortener_routes_1.default);
routes.use("/url", shortener_routes_1.default);
exports.default = routes;
