import axios from "axios";

const API = "http://localhost:5000/api";

export const getProducts = () => axios.get(`${API}/products`);
export const getProduct = (id) => axios.get(`${API}/products/${id}`);
export const sendInquiry = (data) => axios.post(`${API}/inquiry`, data);