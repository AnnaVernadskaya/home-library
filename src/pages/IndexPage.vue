<script setup>
import { storeToRefs } from 'pinia'
import { useBooksStore } from '@/stores/books'
import StatCard from '@/components/StatCard.vue'
import homeCat from '@/assets/home-cat.png'

const booksStore = useBooksStore()
const { totalCount, readCount, plannedCount } = storeToRefs(booksStore)
</script>

<template>
  <q-page padding>
    <h1 class="page-title">Моя библиотека</h1>

    <div class="row q-col-gutter-md q-mt-lg q-mb-lg">
      <div class="col-12 col-sm-4">
        <StatCard label="Всего книг" :value="totalCount" icon="menu_book" />
      </div>
      <div class="col-12 col-sm-4">
        <StatCard label="Прочитано" :value="readCount" icon="check_circle_outline" />
      </div>
      <div class="col-12 col-sm-4">
        <StatCard label="В планах" :value="plannedCount" icon="bookmark_border" />
      </div>
    </div>

    <q-card flat bordered>
      <div class="row items-center">
        <div class="col-12 col-md-6 q-pa-lg">
          <h2 class="banner-title">Домашняя коллекция книг</h2>
          <p class="text-body1 text-grey-9 q-mb-lg">
            Храни список своих книг и отмечай, какие уже прочитаны,
            а какие ещё хочется прочитать.
          </p>
          <q-btn
            color="primary"
            label="Открыть каталог"
            :to="{ name: 'books' }"
            size="lg"
            no-caps
            unelevated
          />
        </div>
        <div class="col-12 col-md-6">
          <img :src="homeCat" alt="" class="banner-image" />
        </div>
      </div>
    </q-card>
  </q-page>
</template>

<style scoped>
.banner-title {
  margin: 0 0 12px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 32px;
  font-weight: 700;
  line-height: 1.2;
}

.banner-image {
  display: block;
  width: 100%;
  max-height: 320px;
  object-fit: contain;
  object-position: right bottom;
}
</style>
