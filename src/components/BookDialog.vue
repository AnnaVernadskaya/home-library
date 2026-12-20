<script setup>
import { ref, watch } from 'vue'
import { BOOK_STATUSES, GENRES } from '@/constants'

const isOpen = defineModel({ type: Boolean, default: false })

const props = defineProps({
  book: { type: Object, default: null },
  saving: { type: Boolean, default: false },
})

const emit = defineEmits(['save'])

const currentYear = new Date().getFullYear()
const today = new Date().toISOString().slice(0, 10)
const statusOptions = BOOK_STATUSES.map((status) => ({
  value: status.value,
  label: status.label,
}))

function emptyForm() {
  return {
    title: '',
    author: '',
    genre: null,
    year: null,
    status: 'planned',
    readDate: '',
  }
}

function formFromBook(book) {
  return {
    title: book.title,
    author: book.author,
    genre: book.genre,
    year: book.year,
    status: book.status,
    readDate: book.readDate || '',
  }
}

const form = ref(emptyForm())

watch(isOpen, (opened) => {
  if (opened) {
    form.value = props.book ? formFromBook(props.book) : emptyForm()
  }
})

const titleRules = [(val) => (val && val.trim().length > 0) || 'Введите название']
const authorRules = [(val) => (val && val.trim().length > 0) || 'Введите автора']
const genreRules = [(val) => !!val || 'Выберите жанр']
const yearRules = [
  (val) => (val !== null && val !== '') || 'Введите год',
  (val) => (val >= 1000 && val <= currentYear) || `Год от 1000 до ${currentYear}`,
]
const readDateRules = [
  (val) => form.value.status !== 'read' || !!val || 'Укажите дату прочтения',
  (val) => !val || val <= today || 'Дата не может быть в будущем',
]

function onSubmit() {
  emit('save', {
    title: form.value.title.trim(),
    author: form.value.author.trim(),
    genre: form.value.genre,
    year: Number(form.value.year),
    status: form.value.status,
    readDate: form.value.status === 'read' ? form.value.readDate : '',
  })
}
</script>

<template>
  <q-dialog v-model="isOpen" persistent>
    <q-card style="width: 500px; max-width: 90vw">
      <q-card-section>
        <div class="text-h6">{{ book ? 'Редактирование книги' : 'Новая книга' }}</div>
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
              :options="statusOptions"
              color="secondary"
              inline
              :disable="saving"
            />
          </div>

          <q-input
            v-if="form.status === 'read'"
            v-model="form.readDate"
            label="Дата прочтения *"
            outlined
            readonly
            :rules="readDateRules"
            :disable="saving"
          >
            <template #append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover>
                  <q-date v-model="form.readDate" mask="YYYY-MM-DD">
                    <div class="row justify-end">
                      <q-btn v-close-popup flat color="primary" label="Готово" />
                    </div>
                  </q-date>
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Отмена" v-close-popup :disable="saving" />
          <q-btn type="submit" color="primary" label="Сохранить" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
