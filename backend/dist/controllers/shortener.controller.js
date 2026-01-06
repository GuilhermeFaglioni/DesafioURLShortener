"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShortenerController = void 0;
const shortener_service_1 = require("../services/shortener.service");
class ShortenerController {
    async handleCreateUrl(req, res) {
        const { url } = req.body;
        const shortener = new shortener_service_1.Shortener();
        try {
            const link = await shortener.shortener(url);
            return res.status(201).json(link);
        }
        catch (err) {
            return res.status(400).json({
                error: err.message
            });
        }
    }
    async handleGetUrl(req, res) {
        const { codigo } = req.params;
        const shortener = new shortener_service_1.Shortener();
        try {
            const originalUrl = await shortener.getUrlAndIncrementVisits(codigo);
            return res.redirect(302, originalUrl);
        }
        catch (err) {
            return res.status(404).json({
                error: err.message
            });
        }
    }
}
exports.ShortenerController = ShortenerController;
