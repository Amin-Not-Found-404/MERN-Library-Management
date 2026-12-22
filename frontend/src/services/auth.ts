import Service from "./main";
import type { Signup } from "../models/signup";
import type { Login } from "../models/login";

class Auth extends Service {
  register(data: Signup) {
    const response = this.http.post("/auth/register", data);
    return response;
  }
  login(data: Login) {
    const response = this.http.post("/auth/login", data);
    return response;
  }
  me() {
    const response = this.http.get("/auth/me");
    return response;
  }
  update(data: Signup) {
    const response = this.http.put("/auth/update", data);
    return response;
  }
}

export default new Auth();
