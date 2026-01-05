<template>
  <div class="space-y-6">
    <!-- Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Total Revenue Card -->
      <div class="stat-card">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-gray-400 text-sm mb-1">Total Revenue</p>
            <h3 class="text-3xl font-bold text-white">$2,109</h3>
            <p class="text-sm text-green-400 mt-1">↑ 7.3%</p>
          </div>
          <div class="w-16 h-16">
            <CircleProgress :value="73" />
          </div>
        </div>
      </div>

      <!-- Active Users Card -->
      <div class="stat-card">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-gray-400 text-sm mb-1">Active Users</p>
            <h3 class="text-3xl font-bold text-white">8.4K</h3>
            <p class="text-sm text-green-400 mt-1">↑ 1.8%</p>
          </div>
          <div class="flex flex-col items-end">
            <span class="text-xs text-gray-400 mb-2">New Today</span>
            <div class="flex items-center space-x-1">
              <div class="w-2 h-2 rounded-full bg-purple-500"></div>
              <span class="text-sm text-white font-semibold">120</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Conversion Rate Card -->
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Conversion Rate</p>
        <h3 class="text-4xl font-bold text-white">20%</h3>
        <p class="text-sm text-gray-400 mt-2">Above average</p>
      </div>

      <!-- Avg Order Value Card -->
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Avg Order Value</p>
        <h3 class="text-3xl font-bold text-white">$45.12</h3>
        <div class="mt-3 h-1 bg-dark-200 rounded-full overflow-hidden">
          <div class="h-full w-3/4 bg-gradient-to-r from-purple-600 to-purple-400"></div>
        </div>
      </div>
    </div>

    <!-- Charts Row 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Sales Chart -->
      <div class="chart-card lg:col-span-2">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-semibold text-white mb-1">Sales Overview</h3>
            <p class="text-sm text-gray-400">Total: $100K</p>
          </div>
          <button class="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg border border-dark-200 hover:border-purple-500 transition-all flex items-center space-x-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export</span>
          </button>
        </div>
        <LineChart />
      </div>

      <!-- Monthly Revenue Chart -->
      <div class="chart-card">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-semibold text-white mb-1">Monthly Revenue</h3>
            <p class="text-sm text-gray-400">$150k</p>
          </div>
          <button class="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg border border-dark-200 hover:border-purple-500 transition-all flex items-center space-x-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Data</span>
          </button>
        </div>
        <BarChart />
      </div>
    </div>

    <!-- Charts Row 2 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Sales Distribution -->
      <div class="chart-card">
        <h3 class="text-lg font-semibold text-white mb-6">Sales Distribution</h3>
        <DoughnutChart />
        <div class="flex items-center justify-between mt-6">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-500"></div>
            <span class="text-sm text-gray-400">Products</span>
            <span class="text-sm text-white font-semibold">70%</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-300"></div>
            <span class="text-sm text-gray-400">Services</span>
            <span class="text-sm text-white font-semibold">30%</span>
          </div>
        </div>
      </div>

      <!-- Team Performance -->
      <div class="chart-card">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-lg font-semibold text-white">Team Performance</h3>
          <button class="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg border border-dark-200 hover:border-purple-500 transition-all flex items-center space-x-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh</span>
          </button>
        </div>
        <PieChart />
        <div class="flex items-center justify-between mt-6 text-sm">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-600"></div>
            <span class="text-gray-400">Sales</span>
            <span class="text-white font-semibold">799</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-400"></div>
            <span class="text-gray-400">Marketing</span>
            <span class="text-white font-semibold">35%</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-300"></div>
            <span class="text-gray-400">Support</span>
            <span class="text-white font-semibold">25%</span>
          </div>
        </div>
      </div>

      <!-- Customer Growth -->
      <div class="chart-card">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-semibold text-white mb-1">Customer Growth</h3>
            <p class="text-sm text-gray-400">+150 this month</p>
          </div>
          <button class="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg border border-dark-200 hover:border-purple-500 transition-all flex items-center space-x-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>View All</span>
          </button>
        </div>
        <BarChart2 />
      </div>
    </div>
  </div>
</template>

<script setup>
import CircleProgress from '../components/charts/CircleProgress.vue'
import LineChart from '../components/charts/LineChart.vue'
import BarChart from '../components/charts/BarChart.vue'
import BarChart2 from '../components/charts/BarChart2.vue'
import DoughnutChart from '../components/charts/DoughnutChart.vue'
import PieChart from '../components/charts/PieChart.vue'
</script>

