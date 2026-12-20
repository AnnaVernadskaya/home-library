<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import BookStatusBadge from '@/components/BookStatusBadge.vue'
import { useConfirmDelete } from '@/composables/useConfirmDelete'
import { useQuasar } from 'quasar'
import BookDialog from '@/components/BookDialog.vue'
import BookCard from '@/components/BookCard.vue'

const booksStore = useBooksStore()
const { books, loading, saving } = storeToRefs(booksStore)
const { confirmDelete } = useConfirmDelete()

const $q = useQuasar()

const dialogOpen = ref(false)
const editingBook = ref(null)

function openAddDialog() {
  editingBook.value = null
  dialogOpen.value = true
}

function openEditDialog(book) {
  editingBook.value = book
  dialogOpen.value = true
}

async function saveBook(book) {
  try {
    if (editingBook.value) {
      await booksStore.updateBook(editingBook.value.id, book)
      $q.notify({ type: 'positive', message: `Книга «${book.title}» изменена` })
    } else {
      await booksStore.addBook(book)
      $q.notify({ type: 'positive', message: `Книга «${book.title}» добавлена` })
    }
    dialogOpen.value = false
  } catch {
    $q.notify({ type: 'negative', message: 'Не удалось сохранить книгу. Попробуйте ещё раз.' })
  }
}

const columns = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', sortable: true },
  { name: 'author', label: 'Автор', field: 'author', align: 'left', sortable: true },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left', sortable: true },
  { name: 'year', label: 'Год', field: 'year', align: 'center', sortable: true },
  { name: 'status', label: 'Статус', field: 'status', align: 'center' },
  { name: 'actions', label: '', field: 'actions', align: 'right' },
]

const search = ref('')
const pagination = ref({ sortBy: 'title', rowsPerPage: 10 })
</script>

<template>
  <q-page padding>
    <h1 class="text-h4 q-mt-none">Каталог книг</h1>

    <q-table
      :rows="books"
      :columns="columns"
      row-key="id"
      :loading="loading"
      :grid="$q.screen.lt.md"
      :filter="search"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 0]"
      no-data-label="Книг пока нет"
      no-results-label="Ничего не найдено"
      flat
      bordered
    >
      <template #top-right>
        <div class="row q-gutter-sm">
          <q-input v-model="search" dense outlined debounce="300" placeholder="Поиск">
            <template #append>
              <q-icon name="search" />
            </template>
          </q-input>
          <q-btn
            color="primary"
            icon="add"
            label="Добавить"
            no-caps
            :disable="saving"
            @click="openAddDialog"
          />
        </div>
      </template>

      <template #body-cell-status="props">
        <q-td :props="props">
          <BookStatusBadge :status="props.row.status" />
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat
            round
            dense
            icon="visibility"
            aria-label="Подробнее"
            :to="{ name: 'book', params: { id: props.row.id } }"
          />
          <q-btn
            flat
            round
            dense
            color="primary"
            icon="edit"
            aria-label="Изменить"
            :disable="saving"
            @click="openEditDialog(props.row)"
          />
          <q-btn
            flat
            round
            dense
            color="negative"
            icon="delete"
            aria-label="Удалить"
            :disable="saving"
            @click="confirmDelete(props.row)"
          />
        </q-td>
      </template>
            <template #item="props">
        <div class="col-12 col-sm-6 q-pa-xs">
          <BookCard
            :book="props.row"
            :disabled="saving"
            @edit="openEditDialog"
            @delete="confirmDelete"
          />
        </div>
      </template>
    </q-table>
    <BookDialog
      v-model="dialogOpen"
      :book="editingBook"
      :saving="saving"
      @save="saveBook"
    />
</q-page>
</template>
