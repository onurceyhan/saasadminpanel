<template>
  <header class="bg-dark-300 border-b border-dark-200 px-8 py-4">
    <div class="flex items-center justify-between">
      <!-- Page Title -->
      <h1 class="text-2xl font-semibold text-white">{{ pageTitle }}</h1>

      <!-- Right Side -->
      <div class="flex items-center space-x-6">
        <!-- Search -->
        <button class="p-2 text-gray-400 hover:text-white transition-colors" title="Search">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        <!-- Notifications -->
        <button class="relative p-2 text-gray-400 hover:text-white transition-colors" title="Notifications">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <!-- Messages -->
        <button class="relative p-2 text-gray-400 hover:text-white transition-colors" title="Messages">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span class="absolute top-1 right-1 w-2 h-2 bg-purple-500 rounded-full"></span>
        </button>

        <!-- Profile -->
        <button class="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-500 hover:border-purple-400 transition-colors" title="Profile">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
            alt="Profile" 
            class="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = computed(() => {
  const titles = {
    '/': 'Dashboard',
    '/analytics': 'Analytics',
    '/customers': 'Customers',
    '/products': 'Products'
  }
  return titles[route.path] || 'Dashboard'
})
</script>

