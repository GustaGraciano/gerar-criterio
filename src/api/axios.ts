import axios from "axios";

export const api = axios.create({
  baseURL: "https://criterio-api.onrender.com"
});