<script setup>
defineProps({
  message: { type: String, required: true },
})

const emit = defineEmits(['retry'])
</script>

<template>
  <q-banner rounded class="bg-negative text-white">
    <template #avatar>
      <q-icon name="error_outline" />
    </template>

    {{ message }}

    <template #action>
      <q-btn flat label="Повторить" @click="emit('retry')" />
    </template>
  </q-banner>
</template>
