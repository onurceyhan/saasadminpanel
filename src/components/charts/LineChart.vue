<template>
  <div class="relative h-64">
    <canvas ref="chartCanvas"></canvas>
    <div class="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
      1.589%
    </div>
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
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
      datasets: [
        {
          data: [45000, 52000, 48000, 58000, 62000, 55000, 59000, 56000],
          borderColor: '#a855f7',
          backgroundColor: 'rgba(168, 85, 247, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#a855f7',
          pointHoverBorderColor: '#fff',
          pointHoverBorderWidth: 2,
        },
        {
          data: [30000, 42000, 38000, 45000, 48000, 43000, 46000, 44000],
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#6366f1',
          pointHoverBorderColor: '#fff',
          pointHoverBorderWidth: 2,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index',
      },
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
              return context.parsed.y.toLocaleString() + 'K'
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

