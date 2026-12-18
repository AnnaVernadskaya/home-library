import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { booksApi } from "@/services/booksApi";

export const useBooksStore = defineStore("books", () => {
  const books = ref([]);
  const loading = ref(false);
  const saving = ref(false);
  const error = ref("");

  const totalCount = computed(() => books.value.length);
  const readCount = computed(
    () => books.value.filter((book) => book.status === "read").length,
  );
  const plannedCount = computed(
    () => books.value.filter((book) => book.status === "planned").length,
  );

  async function loadBooks() {
    loading.value = true;
    error.value = "";
    try {
      books.value = await booksApi.list();
    } catch {
      error.value = "Не удалось загрузить книги. Проверьте, запущен ли сервер.";
    } finally {
      loading.value = false;
    }
  }

  async function addBook(book) {
    saving.value = true;
    try {
      const created = await booksApi.add(book);
      books.value.push(created);
    } finally {
      saving.value = false;
    }
  }

  async function updateBook(id, changes) {
    saving.value = true;
    try {
      const updated = await booksApi.update(id, changes);
      const index = books.value.findIndex((book) => book.id === id);
      books.value[index] = updated;
    } finally {
      saving.value = false;
    }
  }

  async function removeBook(id) {
    saving.value = true;
    try {
      await booksApi.remove(id);
      books.value = books.value.filter((book) => book.id !== id);
    } finally {
      saving.value = false;
    }
  }

  return {
    books,
    loading,
    saving,
    error,
    totalCount,
    readCount,
    plannedCount,
    loadBooks,
    addBook,
    updateBook,
    removeBook,
  };
});
