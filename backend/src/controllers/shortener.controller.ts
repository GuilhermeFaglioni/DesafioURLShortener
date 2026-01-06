import { Request, Response } from "express";
import { Shortener } from "../services/shortener.service";

export class ShortenerController {
    async handleCreateUrl(req: Request, res: Response) {
        const { url } = req.body;

        const shortener = new Shortener();

        try {
            const link = await shortener.shortener(url);

            return res.status(201).json(link);
        } catch (err: any) {
            return res.status(400).json({
                error: err.message
            })
        }
    }

    async handleGetUrl(req: Request, res: Response) {
        const { codigo } = req.params;

        const shortener = new Shortener();

        try {
            const originalUrl = await shortener.getUrlAndIncrementVisits(codigo);

            return res.redirect(302, originalUrl);
        } catch (err: any) {
            return res.status(404).json({
                error: err.message
            })
        }
    }
}