<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-white mb-2">Analytics</h1>
        <p class="text-gray-400">Detailed insights and performance metrics</p>
      </div>
      <div class="flex items-center space-x-3">
        <select class="bg-dark-300 border border-dark-200 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-500">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
        </select>
        <button class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
          Generate Report
        </button>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="stat-card">
        <div class="flex items-center space-x-3 mb-3">
          <div class="p-3 bg-purple-500/20 rounded-lg">
            <svg class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <div>
            <p class="text-gray-400 text-sm">Page Views</p>
            <h3 class="text-2xl font-bold text-white">24.5K</h3>
          </div>
        </div>
        <p class="text-sm text-green-400">↑ 12.5% vs last week</p>
      </div>

      <div class="stat-card">
        <div class="flex items-center space-x-3 mb-3">
          <div class="p-3 bg-blue-500/20 rounded-lg">
            <svg class="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p class="text-gray-400 text-sm">Avg Session</p>
            <h3 class="text-2xl font-bold text-white">3m 24s</h3>
          </div>
        </div>
        <p class="text-sm text-green-400">↑ 8.2% vs last week</p>
      </div>

      <div class="stat-card">
        <div class="flex items-center space-x-3 mb-3">
          <div class="p-3 bg-green-500/20 rounded-lg">
            <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p class="text-gray-400 text-sm">Bounce Rate</p>
            <h3 class="text-2xl font-bold text-white">32.4%</h3>
          </div>
        </div>
        <p class="text-sm text-red-400">↓ 3.1% vs last week</p>
      </div>

      <div class="stat-card">
        <div class="flex items-center space-x-3 mb-3">
          <div class="p-3 bg-orange-500/20 rounded-lg">
            <svg class="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <p class="text-gray-400 text-sm">Goal Complete</p>
            <h3 class="text-2xl font-bold text-white">86.7%</h3>
          </div>
        </div>
        <p class="text-sm text-green-400">↑ 15.3% vs last week</p>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="chart-card">
        <h3 class="text-lg font-semibold text-white mb-6">Traffic Sources</h3>
        <DoughnutChart />
        <div class="grid grid-cols-2 gap-4 mt-6">
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-500"></div>
            <div>
              <span class="text-sm text-gray-400">Direct</span>
              <p class="text-white font-semibold">45%</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-purple-300"></div>
            <div>
              <span class="text-sm text-gray-400">Social</span>
              <p class="text-white font-semibold">25%</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-blue-400"></div>
            <div>
              <span class="text-sm text-gray-400">Search</span>
              <p class="text-white font-semibold">20%</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-3 h-3 rounded-full bg-gray-400"></div>
            <div>
              <span class="text-sm text-gray-400">Other</span>
              <p class="text-white font-semibold">10%</p>
            </div>
          </div>
        </div>
      </div>

      <div class="chart-card">
        <h3 class="text-lg font-semibold text-white mb-6">User Activity</h3>
        <LineChart />
      </div>
    </div>

    <!-- Top Pages Table -->
    <div class="chart-card">
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-lg font-semibold text-white">Top Performing Pages</h3>
        <button class="text-sm text-purple-400 hover:text-purple-300">View All</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-200">
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Page</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Views</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Avg Time</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Bounce Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-dark-200 hover:bg-dark-200/50 transition-colors">
              <td class="py-3 px-4 text-white">/dashboard</td>
              <td class="py-3 px-4 text-gray-400">8,234</td>
              <td class="py-3 px-4 text-gray-400">4m 12s</td>
              <td class="py-3 px-4 text-green-400">24.5%</td>
            </tr>
            <tr class="border-b border-dark-200 hover:bg-dark-200/50 transition-colors">
              <td class="py-3 px-4 text-white">/products</td>
              <td class="py-3 px-4 text-gray-400">5,892</td>
              <td class="py-3 px-4 text-gray-400">3m 45s</td>
              <td class="py-3 px-4 text-yellow-400">35.2%</td>
            </tr>
            <tr class="border-b border-dark-200 hover:bg-dark-200/50 transition-colors">
              <td class="py-3 px-4 text-white">/analytics</td>
              <td class="py-3 px-4 text-gray-400">4,523</td>
              <td class="py-3 px-4 text-gray-400">5m 23s</td>
              <td class="py-3 px-4 text-green-400">18.7%</td>
            </tr>
            <tr class="hover:bg-dark-200/50 transition-colors">
              <td class="py-3 px-4 text-white">/customers</td>
              <td class="py-3 px-4 text-gray-400">3,156</td>
              <td class="py-3 px-4 text-gray-400">2m 56s</td>
              <td class="py-3 px-4 text-red-400">42.3%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import DoughnutChart from '../components/charts/DoughnutChart.vue'
import LineChart from '../components/charts/LineChart.vue'
</script>

