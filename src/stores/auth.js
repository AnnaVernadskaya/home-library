import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { authApi } from "@/services/authApi";

const STORAGE_KEY = "home-library-user";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(JSON.parse(localStorage.getItem(STORAGE_KEY)));

  const isLoggedIn = computed(() => user.value !== null);

  async function login(username, password) {
    let found;
    try {
      found = await authApi.findUser(username, password);
    } catch {
      throw new Error("Сервер недоступен. Попробуйте позже.");
    }

    if (!found) {
      throw new Error("Неверный логин или пароль");
    }

    user.value = { id: found.id, username: found.username, name: found.name };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value));
  }

  function logout() {
    user.value = null;
    localStorage.removeItem(STORAGE_KEY);
  }

  return { user, isLoggedIn, login, logout };
});
