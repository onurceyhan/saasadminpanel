<template>
  <div class="relative w-full h-full">
    <svg class="transform -rotate-90 w-full h-full" viewBox="0 0 36 36">
      <!-- Background circle -->
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        class="stroke-dark-200"
        stroke-width="3"
      />
      <!-- Progress circle -->
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        class="stroke-current text-purple-500"
        stroke-width="3"
        :stroke-dasharray="`${circumference}`"
        :stroke-dashoffset="circumference - (value / 100) * circumference"
        stroke-linecap="round"
      />
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    default: 0
  }
})

const circumference = computed(() => 2 * Math.PI * 15)
</script>

