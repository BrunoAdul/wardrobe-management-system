<template>
  <div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">Dashboard</h1>
      
      <div class="mt-6">
        <div class="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
          <div class="px-4 py-5 sm:px-6">
            <h2 class="text-lg leading-6 font-medium text-gray-900 dark:text-white">
              Welcome back, {{ authStore.user?.name || 'User' }}!
            </h2>
            <p class="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-400">
              Here's an overview of your wardrobe.
            </p>
          </div>
        </div>
      </div>
      
      <!-- Stats Cards -->
      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Total Items Card -->
        <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0 bg-primary-100 dark:bg-primary-900 rounded-md p-3">
                <svg class="h-6 w-6 text-primary-600 dark:text-primary-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Total Items
                  </dt>
                  <dd>
                    <div class="text-lg font-medium text-gray-900 dark:text-white">
                      {{ isLoading ? '...' : wardrobeStats.totalItems }}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 px-4 py-4 sm:px-6">
            <div class="text-sm">
              <router-link to="/wardrobe" class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300">
                View all items
                <span aria-hidden="true">&rarr;</span>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Categories Card -->
        <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0 bg-secondary-100 dark:bg-secondary-900 rounded-md p-3">
                <svg class="h-6 w-6 text-secondary-600 dark:text-secondary-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Categories
                  </dt>
                  <dd>
                    <div class="text-lg font-medium text-gray-900 dark:text-white">
                      {{ isLoading ? '...' : wardrobeStats.categories }}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 px-4 py-4 sm:px-6">
            <div class="text-sm">
              <router-link to="/wardrobe" class="font-medium text-secondary-600 hover:text-secondary-500 dark:text-secondary-400 dark:hover:text-secondary-300">
                View categories
                <span aria-hidden="true">&rarr;</span>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Add Item Card -->
        <div class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div class="px-4 py-5 sm:p-6">
            <div class="flex items-center">
              <div class="flex-shrink-0 bg-green-100 dark:bg-green-900 rounded-md p-3">
                <svg class="h-6 w-6 text-green-600 dark:text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    Add New Item
                  </dt>
                  <dd>
                    <div class="text-lg font-medium text-gray-900 dark:text-white">
                      Quick Add
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-700 px-4 py-4 sm:px-6">
            <div class="text-sm">
              <router-link to="/wardrobe/add" class="font-medium text-green-600 hover:text-green-500 dark:text-green-400 dark:hover:text-green-300">
                Add new item
                <span aria-hidden="true">&rarr;</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Recent Items -->
      <div class="mt-8">
        <h2 class="text-lg leading-6 font-medium text-gray-900 dark:text-white">Recent Items</h2>
        <div class="mt-4 bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
          <div v-if="isLoading" class="p-6 text-center">
            <svg class="animate-spin h-8 w-8 text-primary-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p class="mt-2 text-gray-500 dark:text-gray-400">Loading your wardrobe items...</p>
          </div>
          
          <div v-else-if="recentItems.length === 0" class="p-6 text-center">
            <svg class="h-12 w-12 text-gray-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p class="mt-2 text-gray-500 dark:text-gray-400">No items in your wardrobe yet.</p>
            <div class="mt-4">
              <router-link to="/wardrobe/add" class="btn btn-primary">
                Add your first item
              </router-link>
            </div>
          </div>
          
          <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            <div v-for="item in recentItems" :key="item.id" class="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden shadow-sm">
              <div class="h-48 w-full overflow-hidden">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover">
                <div v-else class="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-600">
                  <svg class="h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div class="p-4">
                <h3 class="text-lg font-medium text-gray-900 dark:text-white">{{ item.name }}</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ item.category?.name || 'Uncategorized' }}</p>
                <div class="mt-2 flex justify-between items-center">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" 
                        :style="{ backgroundColor: item.color + '20', color: item.color }">
                    {{ item.color }}
                  </span>
                  <span class="text-sm text-gray-500 dark:text-gray-400">{{ item.size }}</span>
                </div>
                <div class="mt-4 flex space-x-2">
                  <router-link :to="`/wardrobe/edit/${item.id}`" class="btn btn-outline text-xs py-1 px-2">
                    Edit
                  </router-link>
                  <button @click="deleteItem(item.id)" class="btn btn-danger text-xs py-1 px-2">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useWardrobeStore } from '@/stores/wardrobe'

const authStore = useAuthStore()
const wardrobeStore = useWardrobeStore()

const isLoading = ref(true)
const recentItems = ref([])

const wardrobeStats = computed(() => {
  return {
    totalItems: wardrobeStore.clothingItems.length,
    categories: new Set(wardrobeStore.clothingItems.map(item => item.category_id)).size
  }
})

onMounted(async () => {
  try {
    await loadData()
  } catch (error) {
    console.error('Error loading dashboard data:', error)
  } finally {
    isLoading.value = false
  }
})

async function loadData() {
  await wardrobeStore.fetchClothingItems()
  recentItems.value = [...wardrobeStore.clothingItems].slice(0, 6)
}

async function deleteItem(id) {
  if (confirm('Are you sure you want to delete this item?')) {
    try {
      await wardrobeStore.deleteClothingItem(id)
      // Refresh the recent items
      recentItems.value = recentItems.value.filter(item => item.id !== id)
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }
}
</script>