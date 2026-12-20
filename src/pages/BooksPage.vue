<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import BookStatusBadge from '@/components/BookStatusBadge.vue'
import { useConfirmDelete } from '@/composables/useConfirmDelete'
import { useQuasar } from 'quasar'
import BookDialog from '@/components/BookDialog.vue'
import BookCard from '@/components/BookCard.vue'
import catalogCat from '@/assets/catalog-cat.png'
import { BOOK_STATUSES } from '@/constants'

const booksStore = useBooksStore()
const { books, loading, saving } = storeToRefs(booksStore)
const { confirmDelete } = useConfirmDelete()

const statusTab = ref('all')

const filteredBooks = computed(() => {
  if (statusTab.value === 'all') {
    return books.value
  }
  return books.value.filter((book) => book.status === statusTab.value)
})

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
  { name: 'author', label: 'Автор', field: 'author', align: 'left', sortable: true, headerStyle: 'width: 20%' },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left', sortable: true, headerStyle: 'width: 16%' },
  { name: 'year', label: 'Год', field: 'year', align: 'center', sortable: true, headerStyle: 'width: 8%' },
  { name: 'status', label: 'Статус', field: 'status', align: 'center', headerStyle: 'width: 14%' },
  { name: 'actions', label: '', field: 'actions', align: 'right', headerStyle: 'width: 150px' },
]

const search = ref('')
const pagination = ref({ sortBy: 'title', descending: false, rowsPerPage: 10 })

const sortOptions = [
  { label: 'По названию', value: 'title' },
  { label: 'По автору', value: 'author' },
  { label: 'По году', value: 'year' },
]

function changeSort(field) {
  pagination.value = { ...pagination.value, sortBy: field }
}

function toggleSortDirection() {
  pagination.value = { ...pagination.value, descending: !pagination.value.descending }
}
</script>

<template>
  <q-page padding>
    <div class="row items-center q-col-gutter-md q-mb-lg">
      <div class="col-12 col-md row items-center no-wrap">
        <img :src="catalogCat" alt="" class="catalog-image gt-xs" />
        <div>
          <h1 class="page-title">Каталог книг</h1>
          <div class="catalog-count">Книг в каталоге: {{ books.length }}</div>
        </div>
      </div>

      <div class="col-12 col-md-auto">
        <div class="row items-center q-gutter-sm">
          <q-input v-model="search" dense outlined debounce="300" placeholder="Поиск">
            <template #append>
              <q-icon name="search" />
            </template>
          </q-input>

          <template v-if="$q.screen.lt.md">
            <q-select
              :model-value="pagination.sortBy"
              :options="sortOptions"
              emit-value
              map-options
              dense
              outlined
              label="Сортировка"
              style="min-width: 150px"
              @update:model-value="changeSort"
            />
            <q-btn
              flat
              round
              dense
              :icon="pagination.descending ? 'arrow_downward' : 'arrow_upward'"
              aria-label="Направление сортировки"
              @click="toggleSortDirection"
            />
          </template>

          <q-btn
            color="primary"
            icon="add"
            label="Добавить"
            no-caps
            unelevated
            :disable="saving"
            @click="openAddDialog"
          />
        </div>
      </div>
    </div>

    <q-tabs
      v-model="statusTab"
      align="left"
      no-caps
      active-color="primary"
      indicator-color="primary"
      class="q-mb-md"
    >
      <q-tab name="all" label="Все" />
      <q-tab
        v-for="status in BOOK_STATUSES"
        :key="status.value"
        :name="status.value"
        :label="status.label"
      />
    </q-tabs>

    <q-table
      :rows="filteredBooks"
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
      table-style="table-layout: fixed"
      wrap-cells
    >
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
            color="brown-8"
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

<style scoped>
.catalog-image {
  width: 150px;
  margin-right: 16px;
}

.catalog-count {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 20px;
  color: #6F4E37;
}
</style>
