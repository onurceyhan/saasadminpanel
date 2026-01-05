<template>
  <div class="h-64">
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
    type: 'bar',
    data: {
      labels: ['Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{
        data: [230000, 260000, 240000, 200000],
        backgroundColor: '#a855f7',
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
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
          displayColors: false,
          callbacks: {
            label: function(context) {
              return context.parsed.y.toLocaleString()
            }
          }
        }
      },
      scales: {
        y: {
          border: {
            display: false
          },
          grid: {
            color: '#2d2d3a',
            drawTicks: false,
          },
          ticks: {
            color: '#6b7280',
            padding: 10,
            callback: function(value) {
              return (value / 1000) + 'k'
            }
          }
        },
        x: {
          border: {
            display: false
          },
          grid: {
            display: false
          },
          ticks: {
            color: '#6b7280',
            padding: 10
          }
        }
      }
    }
  })
})
</script>

