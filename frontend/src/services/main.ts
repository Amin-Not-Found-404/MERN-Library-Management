import axios from "axios";

class Service {
  base = "http://localhost:3000/api";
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
