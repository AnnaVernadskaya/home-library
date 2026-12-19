<script setup>
import { ref, watch } from 'vue'
import { BOOK_STATUSES, GENRES } from '@/constants'

const isOpen = defineModel({ type: Boolean, default: false })

defineProps({
  saving: { type: Boolean, default: false },
})

const emit = defineEmits(['save'])

const currentYear = new Date().getFullYear()

function emptyForm() {
  return {
    title: '',
    author: '',
    genre: null,
    year: null,
    status: 'planned',
  }
}

const form = ref(emptyForm())

watch(isOpen, (opened) => {
  if (opened) {
    form.value = emptyForm()
  }
})

const titleRules = [(val) => (val && val.trim().length > 0) || 'Введите название']
const authorRules = [(val) => (val && val.trim().length > 0) || 'Введите автора']
const genreRules = [(val) => !!val || 'Выберите жанр']
const yearRules = [
  (val) => (val !== null && val !== '') || 'Введите год',
  (val) => (val >= 1000 && val <= currentYear) || `Год от 1000 до ${currentYear}`,
]

function onSubmit() {
  emit('save', {
    title: form.value.title.trim(),
    author: form.value.author.trim(),
    genre: form.value.genre,
    year: Number(form.value.year),
    status: form.value.status,
  })
}
</script>

<template>
  <q-dialog v-model="isOpen" persistent>
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section>
        <div class="text-h6">Новая книга</div>
      </q-card-section>

      <q-form @submit="onSubmit">
        <q-card-section class="q-gutter-sm">
          <q-input
            v-model="form.title"
            label="Название *"
            outlined
            :rules="titleRules"
            :disable="saving"
          />

          <q-input
            v-model="form.author"
            label="Автор *"
            outlined
            :rules="authorRules"
            :disable="saving"
          />

          <div class="row q-col-gutter-sm">
            <div class="col-12 col-sm-8">
              <q-select
                v-model="form.genre"
                :options="GENRES"
                label="Жанр *"
                outlined
                :rules="genreRules"
                :disable="saving"
              />
            </div>
            <div class="col-12 col-sm-4">
              <q-input
                v-model.number="form.year"
                type="number"
                label="Год *"
                outlined
                :rules="yearRules"
                :disable="saving"
              />
            </div>
          </div>

          <div>
            <div class="text-subtitle2 q-mb-xs">Статус</div>
            <q-option-group
              v-model="form.status"
              :options="BOOK_STATUSES"
              inline
              :disable="saving"
            />
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup :disable="saving" />
          <q-btn type="submit" color="primary" label="Сохранить" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
