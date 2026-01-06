"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shortener = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class Shortener {
    async shortener(url) {
        const codigo = generateRandomString(6);
        const link = await prisma_1.default.link.create({
            data: {
                url,
                codigo,
                visitas: 0
            }
        });
        const novaUrl = `${process.env.HOST}/url/${link.codigo}`;
        return {
            url: novaUrl
        };
    }
    async getUrlAndIncrementVisits(codigo) {
        const link = await prisma_1.default.link.findUnique({
            where: {
                codigo
            }
        });
        if (!link) {
            throw new Error("Link não encontrado");
        }
        await prisma_1.default.link.update({
            where: {
                codigo
            },
            data: {
                visitas: link.visitas + 1
            }
        });
        return link.url;
    }
}
exports.Shortener = Shortener;
function generateRandomString(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let randomString = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomString += characters.charAt(randomIndex);
    }
    return randomString;
}
