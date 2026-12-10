<script setup>
import { ref } from 'vue'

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
      <router-view />
    </q-page-container>
  </q-layout>
</template>
