<script setup>
import { ref, onMounted } from 'vue'
import { useBooksStore } from '@/stores/books'
import ErrorBanner from '@/components/ErrorBanner.vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const booksStore = useBooksStore()

const authStore = useAuthStore()
const router = useRouter()

function logout() {
  authStore.logout()
  router.push({ name: 'login' })
}

onMounted(() => {
  booksStore.loadBooks()
})

const menuOpen = ref(false)
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="library-header">
      <q-toolbar>
        <q-btn
          flat
          round
          icon="menu"
          @click="menuOpen = !menuOpen"
        />

        <q-toolbar-title>
          <q-icon name="auto_stories" class="q-mr-sm" />
          Моя библиотека
        </q-toolbar-title>
        <template v-if="authStore.isLoggedIn">
          <div class="q-mr-sm gt-xs">{{ authStore.user.name }}</div>
          <q-btn flat round icon="logout" aria-label="Выйти" @click="logout" />
        </template>
        <q-btn
          v-else
          flat
          no-caps
          icon="login"
          label="Войти"
          :to="{ name: 'login' }"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="menuOpen" show-if-above bordered>
      <q-list>
        <q-item to="/" exact clickable>
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>Главная</q-item-section>
        </q-item>

        <q-item to="/books" clickable>
          <q-item-section avatar>
            <q-icon name="menu_book" />
          </q-item-section>
          <q-item-section>Каталог книг</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <div v-if="booksStore.error" class="q-pa-md">
        <ErrorBanner :message="booksStore.error" @retry="booksStore.loadBooks()" />
      </div>

      <router-view />
    </q-page-container>
  </q-layout>
</template>
