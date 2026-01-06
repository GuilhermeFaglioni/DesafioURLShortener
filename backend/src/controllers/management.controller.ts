import { Request, Response } from "express";
import { ManagementService } from "../services/management.service";

export class ManagementController {
    async handleGetLinks(req: Request, res: Response) {
        const managementService = new ManagementService();

        const links = await managementService.getLinks();

        return res.status(200).json(links);
    }
}