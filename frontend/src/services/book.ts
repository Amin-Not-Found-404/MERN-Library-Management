import Service from "./main";

class Book extends Service {
  getAll() {
    const response = this.http.get("/book");
    return response;
  }
  getOne(id: string) {
    const response = this.http.get(`/book/${id}`);
    return response;
  }
  create(data: FormData) {
    const response = this.http.post("/book/add", data);
    return response;
  }
  cover(id: string) {
    return `${this.base}/book/${id}/cover`;
  }
  favorate(id: string) {
    const response = this.http.get(`/book/${id}/favorate`);
    return response;
  }
  remove(id: string) {
    const response = this.http.delete(`/book/${id}`);
    return response;
  }
  getFavorates() {
    const response = this.http.get("/book/favorates");
    return response;
  }
  search(q: string | null) {
    const response = this.http.get(`/book/search/?q=${q}`);
    return response;
  }
}

export default new Book();
