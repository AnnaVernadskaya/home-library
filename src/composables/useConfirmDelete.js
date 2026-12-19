import { useQuasar } from "quasar";
import { useBooksStore } from "@/stores/books";

export function useConfirmDelete() {
  const $q = useQuasar();
  const booksStore = useBooksStore();

  function confirmDelete(book, onDeleted) {
    $q.dialog({
      title: "Удаление книги",
      message: `Удалить книгу «${book.title}»?`,
      cancel: "Отмена",
      ok: { label: "Удалить", color: "negative" },
      persistent: true,
    }).onOk(async () => {
      try {
        await booksStore.removeBook(book.id);
        $q.notify({
          type: "positive",
          message: `Книга «${book.title}» удалена`,
        });
        if (onDeleted) {
          onDeleted();
        }
      } catch {
        $q.notify({
          type: "negative",
          message: "Не удалось удалить книгу. Попробуйте ещё раз.",
        });
      }
    });
  }

  return { confirmDelete };
}
