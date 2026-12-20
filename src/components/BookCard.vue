<script setup>
import BookStatusBadge from '@/components/BookStatusBadge.vue'

defineProps({
  book: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <q-card flat bordered class="full-height">
    <q-card-section>
      <div class="row items-start no-wrap">
        <div class="col">
          <div class="text-subtitle1 text-weight-medium">{{ book.title }}</div>
          <div class="text-body2 text-grey-8">{{ book.author }}</div>
        </div>
        <BookStatusBadge :status="book.status" class="q-ml-sm" />
      </div>
      <div class="text-caption text-grey-7 q-mt-sm">{{ book.genre }} · {{ book.year }}</div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="right">
      <q-btn
        flat
        round
        dense
        icon="visibility"
        color="brown-8"
        aria-label="Подробнее"
        :to="{ name: 'book', params: { id: book.id } }"
      />
      <q-btn
        flat
        round
        dense
        color="primary"
        icon="edit"
        aria-label="Изменить"
        :disable="disabled"
        @click="emit('edit', book)"
      />
      <q-btn
        flat
        round
        dense
        color="negative"
        icon="delete"
        aria-label="Удалить"
        :disable="disabled"
        @click="emit('delete', book)"
      />
    </q-card-actions>
  </q-card>
</template>
