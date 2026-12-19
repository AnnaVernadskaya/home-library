<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  icon: { type: String, required: true },
})
</script>

<template>
  <q-card flat bordered>
    <q-card-section class="row items-center no-wrap">
      <q-icon :name="icon" size="40px" color="primary" class="q-mr-md" />
      <div>
        <div class="text-h4">{{ value }}</div>
        <div class="text-caption text-grey-8">{{ label }}</div>
      </div>
    </q-card-section>
  </q-card>
</template>
