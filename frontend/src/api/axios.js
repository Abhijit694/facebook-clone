import axios from 'axios'


const api = axios.create({
    baseURL: "http://localhost:8000/api/v1",    // Backend URL
    withCredentials: true,                      // If using cookies for auth
})


// Optional: Add interceptor if using Bearer tokens instead of cookies
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

export default api;