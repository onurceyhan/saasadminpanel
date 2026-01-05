<template>
  <div class="h-48 flex items-center justify-center">
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const chartCanvas = ref(null)

onMounted(() => {
  const ctx = chartCanvas.value.getContext('2d')
  
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Hard', 'Kox', 'Other'],
      datasets: [{
        data: [40, 35, 25],
        backgroundColor: [
          '#7c3aed',
          '#a78bfa',
          '#c4b5fd',
        ],
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#1e1e28',
          titleColor: '#fff',
          bodyColor: '#9ca3af',
          borderColor: '#2d2d3a',
          borderWidth: 1,
          padding: 12,
        }
      }
    }
  })
})
</script>

