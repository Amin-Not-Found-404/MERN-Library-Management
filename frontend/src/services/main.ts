import axios from "axios";

class Service {
  http = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
      x_auth_token: window.localStorage.getItem("token") || "",
    },
  });
  base = "http://localhost:3000/api";
}

export default Service;
