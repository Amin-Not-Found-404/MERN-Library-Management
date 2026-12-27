import axios from "axios";

class Service {
  http = axios.create({
    baseURL: "http://localhost:3000/api",
  });
  base = "http://localhost:3000/api";

  constructor() {
    this.http.interceptors.request.use((config) => {
      const token = window.localStorage.getItem("token");
      if (token) config.headers["x_auth_token"] = token;
      return config;
    });
  }
}

export default Service;
