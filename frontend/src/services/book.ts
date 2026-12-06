import Service from "./main";

class Book extends Service {
  getAll() {
    const response = this.http.get("/book");
    return response;
  }
  create(data: FormData) {
    const response = this.http.post("/book/add", data);
    return response;
  }
}

export default new Book();
