<template>
  <q-page padding>
    <h1 class="text-h4 q-mt-none">Моя библиотека</h1>

    <q-card flat bordered>
      <q-card-section>
        <div class="text-h6">Домашняя коллекция книг</div>
        <p>
          Позволяет хранить список своих книг и отмечать, какие уже прочитаны,
          а какие ещё хочется прочитать.
        </p>

        <q-btn
          color="primary"
          label="Открыть каталог"
          :to="{ name: 'books' }"
          no-caps
        />
      </q-card-section>
    </q-card>
  </q-page>
</template>
