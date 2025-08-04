import axios from "axios";

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: "http://localhost:8090",
});

// Request interceptor to add token
axiosInstance.interceptors.request.use((config) => {
  const publicPaths = ["/register", "/signup", "/authenticate"];
  const isPublic = publicPaths.some((path) => config.url.includes(path));

  if (!isPublic) {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token.replace("Bearer ", "")}`;
    }
  }

  return config;
});

export default axiosInstance;

