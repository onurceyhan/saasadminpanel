<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-white mb-2">Customers</h1>
        <p class="text-gray-400">Manage and view all your customers</p>
      </div>
      <div class="flex items-center space-x-3">
        <button class="px-4 py-2 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm font-medium transition-colors border border-dark-200">
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export
        </button>
        <button class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors">
          <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Customer
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Total Customers</p>
        <h3 class="text-3xl font-bold text-white">2,847</h3>
        <p class="text-sm text-green-400 mt-2">↑ 12% this month</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Active Customers</p>
        <h3 class="text-3xl font-bold text-white">2,234</h3>
        <p class="text-sm text-gray-400 mt-2">78.5% of total</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">New This Month</p>
        <h3 class="text-3xl font-bold text-white">+156</h3>
        <p class="text-sm text-green-400 mt-2">↑ 8% vs last month</p>
      </div>
      <div class="stat-card">
        <p class="text-gray-400 text-sm mb-1">Avg Lifetime Value</p>
        <h3 class="text-3xl font-bold text-white">$1,245</h3>
        <p class="text-sm text-green-400 mt-2">↑ 15% increase</p>
      </div>
    </div>

    <!-- Filters and Search -->
    <div class="chart-card">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div class="flex items-center space-x-3 flex-1">
          <div class="relative flex-1 max-w-md">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              type="text" 
              placeholder="Search customers..." 
              class="w-full pl-10 pr-4 py-2 bg-dark-300 border border-dark-200 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <select class="bg-dark-300 border border-dark-200 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-500">
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <select class="bg-dark-300 border border-dark-200 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-purple-500">
            <option>All Plans</option>
            <option>Free</option>
            <option>Pro</option>
            <option>Enterprise</option>
          </select>
        </div>
      </div>

      <!-- Customers Table -->
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-dark-200">
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Customer</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Email</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Plan</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Joined</th>
              <th class="text-left py-3 px-4 text-sm font-medium text-gray-400">Revenue</th>
              <th class="text-right py-3 px-4 text-sm font-medium text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in customers" :key="customer.id" class="border-b border-dark-200 hover:bg-dark-200/50 transition-colors">
              <td class="py-3 px-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center text-white font-semibold">
                    {{ customer.initials }}
                  </div>
                  <div>
                    <p class="text-white font-medium">{{ customer.name }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4 text-gray-400">{{ customer.email }}</td>
              <td class="py-3 px-4">
                <span :class="[
                  'px-2 py-1 rounded-full text-xs font-medium',
                  customer.plan === 'Enterprise' ? 'bg-purple-500/20 text-purple-400' :
                  customer.plan === 'Pro' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-gray-500/20 text-gray-400'
                ]">
                  {{ customer.plan }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span :class="[
                  'px-2 py-1 rounded-full text-xs font-medium',
                  customer.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                ]">
                  {{ customer.status }}
                </span>
              </td>
              <td class="py-3 px-4 text-gray-400">{{ customer.joined }}</td>
              <td class="py-3 px-4 text-white font-semibold">{{ customer.revenue }}</td>
              <td class="py-3 px-4 text-right">
                <button class="text-gray-400 hover:text-white transition-colors p-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-between mt-6 pt-6 border-t border-dark-200">
        <p class="text-sm text-gray-400">Showing 1 to 8 of 2,847 customers</p>
        <div class="flex items-center space-x-2">
          <button class="px-3 py-1 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm transition-colors">Previous</button>
          <button class="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm">1</button>
          <button class="px-3 py-1 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm transition-colors">2</button>
          <button class="px-3 py-1 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm transition-colors">3</button>
          <button class="px-3 py-1 bg-dark-300 hover:bg-dark-200 text-white rounded-lg text-sm transition-colors">Next</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const customers = [
  { id: 1, name: 'Sarah Johnson', initials: 'SJ', email: 'sarah.j@example.com', plan: 'Enterprise', status: 'Active', joined: 'Jan 15, 2024', revenue: '$12,450' },
  { id: 2, name: 'Michael Chen', initials: 'MC', email: 'michael.c@example.com', plan: 'Pro', status: 'Active', joined: 'Jan 18, 2024', revenue: '$8,230' },
  { id: 3, name: 'Emma Davis', initials: 'ED', email: 'emma.d@example.com', plan: 'Pro', status: 'Active', joined: 'Jan 20, 2024', revenue: '$6,890' },
  { id: 4, name: 'James Wilson', initials: 'JW', email: 'james.w@example.com', plan: 'Free', status: 'Active', joined: 'Jan 22, 2024', revenue: '$0' },
  { id: 5, name: 'Olivia Brown', initials: 'OB', email: 'olivia.b@example.com', plan: 'Enterprise', status: 'Active', joined: 'Jan 25, 2024', revenue: '$15,670' },
  { id: 6, name: 'David Lee', initials: 'DL', email: 'david.l@example.com', plan: 'Pro', status: 'Inactive', joined: 'Jan 10, 2024', revenue: '$4,230' },
  { id: 7, name: 'Sophia Martinez', initials: 'SM', email: 'sophia.m@example.com', plan: 'Pro', status: 'Active', joined: 'Jan 28, 2024', revenue: '$7,890' },
  { id: 8, name: 'Robert Taylor', initials: 'RT', email: 'robert.t@example.com', plan: 'Free', status: 'Active', joined: 'Feb 1, 2024', revenue: '$0' },
]
</script>

