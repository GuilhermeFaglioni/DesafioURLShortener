import prisma from "../prisma";

export class ManagementService {
    async getLinks() {
        const links = await prisma.link.findMany();

        return links;
    }
}