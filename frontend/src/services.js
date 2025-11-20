import axios from "axios";
const API = "http://localhost:3000";

export const apiRegister = (data) => axios.post(`${API}/auth/register`, data);
export const apiLogin = (data) => axios.post(`${API}/auth/login`, data);
export const apiGetProductos = (busqueda = "") => axios.get(`${API}/productos?q=${busqueda}`);
export const apiAddProducto = (p) => axios.post(`${API}/productos`, p);
export const apiDeleteProducto = (id) => axios.delete(`${API}/productos/${id}`);
export const apiUpdateProducto = (id, data) => axios.put(`${API}/productos/${id}`, data);