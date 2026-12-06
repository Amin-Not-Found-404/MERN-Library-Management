import axios from "axios";

class Service {
  http = axios.create({
    baseURL: "http://localhost:3000/api",
  });
}

export default Service;
