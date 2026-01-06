import api from "./api";

export const createUrl = async (url: string) => {
    const response = await api.post("/shortener/createUrl", { url });
    return response.data;
}

export const getLinks = async () => {
    const response = await api.get("/management/links");
    return response.data;
}