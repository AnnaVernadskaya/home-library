<script setup>
import notFoundCat from '@/assets/not-found-cat.png'
</script>

<template>
  <div class="not-found flex flex-center q-pa-lg">
    <div class="row items-center q-col-gutter-xl" style="max-width: 1100px">
      <div class="col-12 col-md-6">
        <img :src="notFoundCat" alt="" class="not-found-image" />
      </div>

      <div class="col-12 col-md-6">
        <div class="not-found-code">404</div>
        <h1 class="page-title">Страница не найдена</h1>
        <p class="text-h6 text-weight-regular text-grey-9 q-mt-md q-mb-lg">
          Похоже, этой страницы нет в нашей библиотеке.
        </p>
        <q-btn
          color="primary"
          icon="arrow_back"
          label="На главную"
          :to="{ name: 'home' }"
          size="lg"
          no-caps
          unelevated
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100vh;
}

.not-found-image {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
}

.not-found-code {
  margin-bottom: 24px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 160px;
  font-weight: 700;
  line-height: 1;
  color: #4E2A1E;
}

@media (max-width: 599px) {
  .not-found-code {
    font-size: 96px;
  }
}
</style>
