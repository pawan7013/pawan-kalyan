import axios from 'axios';

const API = axios.create({
  baseURL: 'https://fakestoreapi.com',
});

export const getProducts = () => API.get('/products');
export const getProductById = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get('/products/categories');
export const getProductsByCategory = (category) => API.get(`/products/category/${category}`);

export default API;
