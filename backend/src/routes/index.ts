import { Router } from "express";
import shortenerRoutes from "./shortener.routes";
import managementRoutes from "./management.routes";

const routes = Router();

routes.use("/shortener", shortenerRoutes);

routes.use("/url", shortenerRoutes);

routes.use("/management", managementRoutes);

export default routes;