<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import BookStatusBadge from '@/components/BookStatusBadge.vue'
import { useConfirmDelete } from '@/composables/useConfirmDelete'

const booksStore = useBooksStore()
const { books, loading, saving } = storeToRefs(booksStore)
const { confirmDelete } = useConfirmDelete()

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
      :filter="search"
      v-model:pagination="pagination"
      :rows-per-page-options="[10, 20, 0]"
      no-data-label="Книг пока нет"
      no-results-label="Ничего не найдено"
      flat
      bordered
    >
      <template #top-right>
        <q-input v-model="search" dense outlined debounce="300" placeholder="Поиск">
          <template #append>
            <q-icon name="search" />
          </template>
        </q-input>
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
            color="negative"
            icon="delete"
            aria-label="Удалить"
            :disable="saving"
            @click="confirmDelete(props.row)"
          />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>
