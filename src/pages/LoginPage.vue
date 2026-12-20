<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRoute, useRouter } from 'vue-router'
import shelfImage from '@/assets/login-shelf.png'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const showPassword = ref(false)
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
  <div class="login-page flex flex-center q-pa-md">
    <q-card flat class="login-card row no-wrap">
      <div class="col-5 gt-sm">
        <img :src="shelfImage" alt="" class="login-image" />
      </div>

      <div class="col login-form">
        <div class="row items-center q-mb-lg">
          <q-icon name="auto_stories" size="36px" class="q-mr-sm" />
          <div class="text-h6 text-weight-regular">Моя библиотека</div>
        </div>

        <h1 class="page-title">Вход в библиотеку</h1>
        <p class="text-body1 text-grey-8 q-mt-md q-mb-lg">
          Войдите, чтобы открыть свою коллекцию книг.
        </p>

        <q-form @submit="onSubmit">
          <div class="text-subtitle2 q-mb-xs">Логин</div>
          <q-input
            v-model="username"
            outlined
            aria-label="Логин"
            :rules="[(val) => !!val || 'Введите логин']"
          />

          <div class="text-subtitle2 q-mt-sm q-mb-xs">Пароль</div>
          <q-input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            outlined
            aria-label="Пароль"
            :rules="[(val) => !!val || 'Введите пароль']"
          >
            <template #append>
              <q-icon
                :name="showPassword ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                @click="showPassword = !showPassword"
              />
            </template>
          </q-input>

          <q-banner v-if="errorMessage" rounded dense class="bg-red-1 text-negative q-mb-md">
            {{ errorMessage }}
          </q-banner>

          <q-btn
            type="submit"
            color="primary"
            label="Войти"
            size="lg"
            class="full-width"
            no-caps
            unelevated
            :loading="loading"
          />
        </q-form>
      </div>
    </q-card>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
}

.login-card {
  width: 100%;
  max-width: 1200px;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 12px 40px rgba(62, 39, 35, 0.15);
  border: 1px solid #DCCBB0;
}

.login-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.login-form {
  padding: 48px;
}

@media (max-width: 599px) {
  .login-form {
    padding: 24px;
  }
}
</style>
