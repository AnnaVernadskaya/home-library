<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  icon: { type: String, required: true },
})
</script>

<template>
  <q-card flat bordered>
    <q-card-section class="row items-center no-wrap q-py-lg">
      <q-icon :name="icon" color="brown-8" size="44px" />
      <div class="stat-divider" />
      <div>
        <div class="stat-value">{{ value }}</div>
        <div class="text-body2 text-grey-9">{{ label }}</div>
      </div>
    </q-card-section>
  </q-card>
</template>

<style scoped>
.stat-divider {
  align-self: stretch;
  width: 2px;
  margin: 0 20px;
  background: #C9A86A;
}

.stat-value {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 40px;
  font-weight: 700;
  line-height: 1;
}
</style>
