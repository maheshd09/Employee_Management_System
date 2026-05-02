import axios from "axios";

const API = axios.create({
  baseURL: "/api/auth",   
});

export const loginUser = (data) => API.post("/login", data);
export const registerUser = (data) => API.post("/register", data);
export const verifyUser = () => API.get("/verify");

export default API;