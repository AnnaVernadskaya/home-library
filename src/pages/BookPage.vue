<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import { useConfirmDelete } from '@/composables/useConfirmDelete'
import BookStatusBadge from '@/components/BookStatusBadge.vue'

const route = useRoute()
const router = useRouter()

const booksStore = useBooksStore()
const { books, loading, saving, error } = storeToRefs(booksStore)
const { confirmDelete } = useConfirmDelete()

const book = computed(() =>
  books.value.find((item) => item.id === Number(route.params.id))
)

function formatDate(value) {
  return value.split('-').reverse().join('.')
}

function deleteBook() {
  confirmDelete(book.value, () => {
    router.push({ name: 'books' })
  })
}
</script>

<template>
  <q-page padding>
    <q-btn
      flat
      icon="arrow_back"
      label="К каталогу"
      :to="{ name: 'books' }"
      no-caps
      class="q-mb-md"
    />

    <div v-if="loading" class="flex flex-center q-pa-xl">
      <q-spinner color="primary" size="48px" />
    </div>

    <q-card v-else-if="book" flat bordered style="max-width: 600px">
      <q-card-section>
        <div class="text-h5">{{ book.title }}</div>
        <div class="text-subtitle1 text-grey-8">{{ book.author }}</div>
      </q-card-section>

      <q-separator />

      <q-list>
        <q-item>
          <q-item-section>
            <q-item-label caption>Жанр</q-item-label>
            <q-item-label>{{ book.genre }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section>
            <q-item-label caption>Год издания</q-item-label>
            <q-item-label>{{ book.year }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item>
          <q-item-section>
            <q-item-label caption>Статус</q-item-label>
            <q-item-label>
              <BookStatusBadge :status="book.status" />
            </q-item-label>
          </q-item-section>
        </q-item>

        <q-item v-if="book.readDate">
          <q-item-section>
            <q-item-label caption>Дата прочтения</q-item-label>
            <q-item-label>{{ formatDate(book.readDate) }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>

      <q-separator />

      <q-card-actions align="right">
        <q-btn
          flat
          color="negative"
          icon="delete"
          label="Удалить"
          no-caps
          :disable="saving"
          @click="deleteBook"
        />
      </q-card-actions>
    </q-card>

    <q-banner v-else-if="!error" rounded class="bg-grey-3">
      Книга с номером {{ route.params.id }} не найдена.
    </q-banner>
  </q-page>
</template>
