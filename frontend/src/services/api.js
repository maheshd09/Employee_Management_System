import axios from "axios";

const API = axios.create({ baseURL: "/api" });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject({ ...err, message: err.response?.data?.message || "Something went wrong" })
);

export const getEmployees   = (params) => API.get("/employees", { params });
export const createEmployee = (data)   => API.post("/employees", data);
export const updateEmployee = (id, d)  => API.put(`/employees/${id}`, d);
export const deleteEmployee = (id)     => API.delete(`/employees/${id}`);
export default API;
