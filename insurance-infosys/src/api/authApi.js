import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
});

export const login = (data) => API.post("/auth/login", data);

export const register = (data) => API.post("/auth/register", data);

export const getProfile = () =>
  API.get("/users/me", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });