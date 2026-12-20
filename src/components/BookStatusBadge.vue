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
    :label="statusInfo ? statusInfo.label : status"
    :class="['status-badge', 'status-' + status]"
  />
</template>

<style scoped>
.status-badge {
  min-width: 104px;
  justify-content: center;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  background: #E5DDD3;
  color: #5D4E44;
}

.status-read {
  background: #DDE3C2;
  color: #3F5224;
}

.status-reading {
  background: #F6DFA8;
  color: #7A5212;
}
</style>
