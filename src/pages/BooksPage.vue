<script setup>
import { useBooksStore } from '@/stores/books'
const booksStore = useBooksStore()
</script>

<template>
  <q-page padding>
    <h1 class="text-h4 q-mt-none">Каталог книг</h1>
    <p>Загрузка: {{ booksStore.loading }}. Книг: {{ booksStore.totalCount }}</p>
  </q-page>
</template>
