<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-white mb-2">Products</h1>
        <p class="text-gray-400">Manage your product inventory and pricing</p>
      </div>
      <div class="flex items-center space-x-3">
        <button class="px-4 py-2 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm font-medium transition-colors border border-dark-200">
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filter
        </button>
        <button class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Total Products</p>
        <h3 class="text-3xl font-bold text-white">1,284</h3>
        <p class="text-sm text-green-400 mt-2">↑ 23 new this week</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Total Value</p>
        <h3 class="text-3xl font-bold text-white">$284K</h3>
        <p class="text-sm text-gray-400 mt-2">Inventory value</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Low Stock</p>
        <h3 class="text-3xl font-bold text-white text-orange-400">23</h3>
        <p class="text-sm text-orange-400 mt-2">Needs restock</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Categories</p>
        <h3 class="text-3xl font-bold text-white">12</h3>
        <p class="text-sm text-gray-400 mt-2">Active categories</p>
      </div>
    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="product in products" :key="product.id" class="chart-card group hover:border-purple-500 transition-all cursor-pointer">
        <div class="relative mb-4 overflow-hidden rounded-lg">
          <div :class="[
            'w-full h-48 bg-gradient-to-br flex items-center justify-center',
            product.gradient
          ]">
            <svg class="w-16 h-16 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div class="absolute top-2 right-2">
            <span :class="[
              'px-2 py-1 rounded-lg text-xs font-medium backdrop-blur-sm',
              product.stock < 10 ? 'bg-red-500/80 text-white' :
              product.stock < 50 ? 'bg-orange-500/80 text-white' :
              'bg-green-500/80 text-white'
            ]">
              {{ product.stock }} in stock
            </span>
          </div>
        </div>
        
        <div class="space-y-2">
          <div class="flex items-start justify-between">
            <h3 class="text-white font-semibold group-hover:text-purple-400 transition-colors">{{ product.name }}</h3>
            <button class="text-gray-400 hover:text-white transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
          
          <p class="text-sm text-gray-400">{{ product.category }}</p>
          
          <div class="flex items-center justify-between pt-2 border-t border-dark-200">
            <span class="text-xl font-bold text-white">{{ product.price }}</span>
            <span class="text-sm text-gray-400">{{ product.sales }} sales</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Categories Overview -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="chart-card">
        <h3 class="text-lg font-semibold text-white mb-6">Sales by Category</h3>
        <PieChart />
      </div>
      
      <div class="chart-card">
        <h3 class="text-lg font-semibold text-white mb-6">Top Selling Products</h3>
        <div class="space-y-4">
          <div v-for="(item, index) in topSelling" :key="index" class="flex items-center justify-between p-3 bg-dark-200 rounded-lg hover:bg-dark-100 transition-colors">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-400 rounded-lg flex items-center justify-center text-white font-bold">
                {{ index + 1 }}
              </div>
              <div>
                <p class="text-white font-medium">{{ item.name }}</p>
                <p class="text-sm text-gray-400">{{ item.category }}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-white font-semibold">{{ item.sales }}</p>
              <p class="text-sm text-green-400">{{ item.revenue }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PieChart from '../components/charts/PieChart.vue'

const products = [
  { id: 1, name: 'Premium Widget', category: 'Electronics', price: '$299', stock: 45, sales: 234, gradient: 'from-purple-600 to-purple-400' },
  { id: 2, name: 'Smart Device', category: 'Electronics', price: '$199', stock: 78, sales: 189, gradient: 'from-blue-600 to-blue-400' },
  { id: 3, name: 'Pro Gadget', category: 'Accessories', price: '$149', stock: 5, sales: 156, gradient: 'from-green-600 to-green-400' },
  { id: 4, name: 'Essential Tool', category: 'Tools', price: '$89', stock: 123, sales: 298, gradient: 'from-orange-600 to-orange-400' },
  { id: 5, name: 'Deluxe Item', category: 'Premium', price: '$399', stock: 23, sales: 87, gradient: 'from-pink-600 to-pink-400' },
  { id: 6, name: 'Basic Package', category: 'Starter', price: '$49', stock: 234, sales: 567, gradient: 'from-indigo-600 to-indigo-400' },
  { id: 7, name: 'Advanced Kit', category: 'Professional', price: '$599', stock: 12, sales: 45, gradient: 'from-red-600 to-red-400' },
  { id: 8, name: 'Standard Set', category: 'Basic', price: '$129', stock: 89, sales: 234, gradient: 'from-teal-600 to-teal-400' },
]

const topSelling = [
  { name: 'Basic Package', category: 'Starter', sales: '567 units', revenue: '$27,783' },
  { name: 'Essential Tool', category: 'Tools', sales: '298 units', revenue: '$26,522' },
  { name: 'Premium Widget', category: 'Electronics', sales: '234 units', revenue: '$69,966' },
  { name: 'Standard Set', category: 'Basic', sales: '234 units', revenue: '$30,186' },
  { name: 'Smart Device', category: 'Electronics', sales: '189 units', revenue: '$37,611' },
]
</script>

