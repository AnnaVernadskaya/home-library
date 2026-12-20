<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

async function onSubmit() {
  loading.value = true
  errorMessage.value = ''
  try {
    await authStore.login(username.value.trim(), password.value)
    router.push(route.query.redirect || { name: 'home' })
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <q-page padding class="flex flex-center">
    <q-card flat bordered style="width: 360px; max-width: 100%">
      <q-card-section>
        <div class="text-h6">Вход в библиотеку</div>
      </q-card-section>

      <q-form @submit="onSubmit">
        <q-card-section class="q-gutter-sm">
          <q-input
            v-model="username"
            label="Логин"
            outlined
            :rules="[(val) => !!val || 'Введите логин']"
          />
          <q-input
            v-model="password"
            type="password"
            label="Пароль"
            outlined
            :rules="[(val) => !!val || 'Введите пароль']"
          />
          <q-banner v-if="errorMessage" rounded dense class="bg-red-1 text-negative">
            {{ errorMessage }}
          </q-banner>
        </q-card-section>

        <q-card-actions class="q-px-md q-pb-md">
          <q-btn
            type="submit"
            color="primary"
            label="Войти"
            class="full-width"
            no-caps
            :loading="loading"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-page>
</template>
