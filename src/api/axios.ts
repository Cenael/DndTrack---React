import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost/my-project/web/jsonapi", // <-- Cambia percorso se diverso
  withCredentials: true
});
