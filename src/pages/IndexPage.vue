<script setup>
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import StatCard from '@/components/StatCard.vue'

const booksStore = useBooksStore()
const { totalCount, readCount, plannedCount } = storeToRefs(booksStore)
</script>

<template>
  <q-page padding>
    <h1 class="text-h4 q-mt-none">Моя библиотека</h1>

    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-sm-4">
        <StatCard label="Всего книг" :value="totalCount" icon="menu_book" />
      </div>
      <div class="col-12 col-sm-4">
        <StatCard label="Прочитано" :value="readCount" icon="task_alt" />
      </div>
      <div class="col-12 col-sm-4">
        <StatCard label="В планах" :value="plannedCount" icon="bookmark_border" />
      </div>
    </div>

    <q-card flat bordered>
      <q-card-section>
        <div class="text-h6">Домашняя коллекция книг</div>
        <p>
          Храни список своих книг и отмечай, какие уже прочитаны,
          а какие ещё хочется прочитать.
        </p>

        <q-btn
          color="primary"
          label="Открыть каталог"
          :to="{ name: 'books' }"
          no-caps
        />
      </q-card-section>
    </q-card>
  </q-page>
</template>
