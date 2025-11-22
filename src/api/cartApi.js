import axios from "axios";

export const cartApi = axios.create({
    baseURL: "https://6821a748259dad2655b002e6.mockapi.io/tasks"
})