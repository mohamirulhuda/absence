import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://dummyjson.com/',
  withCredentials: true, // penting buat Sanctum (cookie-based auth)
});

// interceptor: tempel token kalau pakai token-based, atau handle 401 global
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // redirect ke login kalau session expired
      if (typeof window !== 'undefined') window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);