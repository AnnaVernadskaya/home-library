import { http } from "./http";

export const authApi = {
  async findUser(username, password) {
    const response = await http.get("/users", {
      params: { username, password },
    });
    return response.data[0] || null;
  },
};
