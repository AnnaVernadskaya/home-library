import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
});

export const booksApi = {
  async list() {
    const response = await api.get("/books");
    return response.data;
  },

  async add(book) {
    const response = await api.post("/books", book);
    return response.data;
  },

  async update(id, book) {
    const response = await api.patch(`/books/${id}`, book);
    return response.data;
  },

  async remove(id) {
    await api.delete(`/books/${id}`);
  },
};
