import axios from "axios";

class Service {
  base = "https://mern-library-management-o8g7.onrender.com/api";
  http = axios.create({
    baseURL: this.base,
  });

  constructor() {
    this.http.interceptors.request.use((config) => {
      const token = window.localStorage.getItem("token");
      if (token) config.headers["x_auth_token"] = token;
      return config;
    });
  }
}

export default Service;
