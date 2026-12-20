<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBooksStore } from '@/stores/books'
import { useAuthStore } from '@/stores/auth'
import ErrorBanner from '@/components/ErrorBanner.vue'

const booksStore = useBooksStore()
const authStore = useAuthStore()
const router = useRouter()

const menuOpen = ref(false)

function logout() {
  authStore.logout()
  router.push({ name: 'login' })
}

onMounted(() => {
  booksStore.loadBooks()
})
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="library-header">
      <q-toolbar class="q-py-sm">
        <q-btn flat round icon="menu" aria-label="Меню" @click="menuOpen = !menuOpen" />
        <q-space />
        <template v-if="authStore.isLoggedIn">
          <div class="q-mr-sm gt-xs text-subtitle1">{{ authStore.user.name }}</div>
          <q-btn flat round icon="logout" aria-label="Выйти" @click="logout" />
        </template>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="menuOpen" show-if-above :width="260" class="library-drawer">
      <div class="drawer-logo">
        <q-icon name="auto_stories" size="48px" />
        <div class="drawer-title">Моя библиотека</div>
      </div>

      <q-list class="q-px-sm">
        <q-item
          :to="{ name: 'home' }"
          exact
          clickable
          class="menu-item"
          active-class="menu-item--active"
        >
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>Главная</q-item-section>
        </q-item>

        <q-item
          :to="{ name: 'books' }"
          clickable
          class="menu-item"
          active-class="menu-item--active"
        >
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
