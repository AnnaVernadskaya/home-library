<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <q-page padding>
    <q-btn
      flat
      icon="arrow_back"
      label="К каталогу"
      :to="{ name: 'books' }"
      no-caps
    />

    <h1 class="text-h4">Книга №{{ route.params.id }}</h1>
  </q-page>
</template>
