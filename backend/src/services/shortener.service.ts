import prisma from "../prisma";

export class Shortener {
    async shortener(url: string) {
        const codigo = generateRandomString(6);
        const link = await prisma.link.create({
            data: {
                url,
                codigo,
                visitas: 0
            }
        })


        const novaUrl = `${process.env.HOST}/url/${link.codigo}`;
        return {
            url: novaUrl
        };
    }

    async getUrlAndIncrementVisits(codigo: string) {
        const link = await prisma.link.findUnique({
            where: {
                codigo
            }
        })

        if (!link) {
            throw new Error("Link não encontrado");
        }

        await prisma.link.update({
            where: {
                codigo
            },
            data: {
                visitas: link.visitas + 1
            }
        })

        return link.url;
    }
}

function generateRandomString(length: number) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let randomString = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        randomString += characters.charAt(randomIndex);
    }

    return randomString;
}

