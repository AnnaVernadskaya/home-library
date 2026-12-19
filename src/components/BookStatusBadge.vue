<script setup>
import { computed } from 'vue'
import { BOOK_STATUSES } from '@/constants'

const props = defineProps({
  status: { type: String, required: true },
})

const statusInfo = computed(() =>
  BOOK_STATUSES.find((item) => item.value === props.status)
)
</script>

<template>
  <q-badge
    :color="statusInfo ? statusInfo.color : 'grey'"
    :label="statusInfo ? statusInfo.label : status"
  />
</template>
