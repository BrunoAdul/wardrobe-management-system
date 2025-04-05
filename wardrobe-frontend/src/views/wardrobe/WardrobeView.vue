<template>
  <div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">My Wardrobe</h1>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage and organize all your clothing items
          </p>
        </div>
        <div class="mt-4 md:mt-0">
          <router-link to="/wardrobe/add" class="btn btn-primary">
            <svg class="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add New Item
          </router-link>
        </div>
      </div>
      
      <!-- Filters -->
      <div class="mt-6 bg-white dark:bg-gray-800 shadow px-4 py-5 sm:rounded-lg sm:p-6">
        <div class="md:flex md:items-center md:justify-between">
          <div class="flex-1 min-w-0">
            <h2 class="text-lg leading-6 font-medium text-gray-900 dark:text-white">Filters</h2>
          </div>
          <div class="mt-4 flex md:mt-0 md:ml-4">
            <button 
              type="button" 
              class="btn btn-outline"
              @click="resetFilters"
            >
              Reset Filters
            </button>
          </div>
        </div>
        
        <div class="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
          <div class="sm:col-span-2">
            <label for="search" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Search</label>
            <div class="mt-1">
              <input 
                type="text" 
                id="search" 
                v-model="filters.search" 
                class="form-input" 
                placeholder="Search by name or description"
              />
            </div>
          </div>
          
          <div class="sm:col-span-2">
            <label for="category" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
            <div class="mt-1">
              <select 
                id="category" 
                v-model="filters.category" 
                class="form-input"
              >
                <option value="">All Categories</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
            </div>
          </div>
          
          <div class="sm:col-span-2">
            <label for="sort" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Sort By</label>
            <div class="mt-1">
              <select 
                id="sort" 
                v-model="filters.sort" 
                class="form-input"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name_asc">Name (A-Z)</option>
                <option value="name_desc">Name (Z-A)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Items Grid -->
      <div class="mt-8">
        <div v-if="isLoading" class="text-center py-12">
          <svg class="animate-spin h-10 w-10 text-primary-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p class="mt-4 text-gray-500 dark:text-gray-400">Loading your wardrobe items...</p>
        </div>
        
        <div v-else-if="filteredItems.length === 0" class="text-center py-12 bg-white dark:bg-gray-800 shadow sm:rounded-lg">
          <svg class="h-16 w-16 text-gray-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 class="mt-2 text-lg font-medium text-gray-900 dark:text-white">No items found</h3>
          <p class="mt-1 text-gray-500 dark:text-gray-400">
            {{ filters.search || filters.category ? 'No items match your current filters.' : 'Your wardrobe is empty.' }}
          </p>
          <div class="mt-6">
            <router-link to="/wardrobe/add" class="btn btn-primary">
              Add your first item
            </router-link>
          </div>
        </div>
        
        <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <div v-for="item in filteredItems" :key="item.id" class="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div class="h-64 w-full overflow-hidden">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover">
              <div v-else class="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-600">
                <svg class="h-16 w-16 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div class="p-4">
              <h3 class="text-lg font-medium text-gray-900 dark:text-white truncate">{{ item.name }}</h3>
              <p class="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{{ item.description || 'No description' }}</p>
              
              <div class="mt-3 flex items-center">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                  {{ item.category?.name || 'Uncategorized' }}
                </span>
                <span v-if="item.color" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" 
                      :style="{ backgroundColor: item.color + '20', color: item.color }">
                  {{ item.color }}
                </span>
                <span v-if="item.size" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                  {{ item.size }}
                </span>
              </div>
              
              <div class="mt-4 flex justify-end space-x-2">
                <router-link :to="`/wardrobe/edit/${item.id}`" class="btn btn-outline text-sm py-1 px-3">
                  Edit
                </router-link>
                <button @click="deleteItem(item.id)" class="btn btn-danger text-sm py-1 px-3">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useWardrobeStore } from '@/stores/wardrobe'

const wardrobeStore = useWardrobeStore()

const isLoading = ref(true)
const filters = ref({
  search: '',
  category: '',
  sort: 'newest'
})

const categories = computed(() => wardrobeStore.categories)

const filteredItems = computed(() => {
  let items = [...wardrobeStore.clothingItems]
  
  // Apply search filter
  if (filters.value.search) {
    const searchTerm = filters.value.search.toLowerCase()
    items = items.filter(item => 
      item.name.toLowerCase().includes(searchTerm) || 
      (item.description && item.description.toLowerCase().includes(searchTerm))
    )
  }
  
  // Apply category filter
  if (filters.value.category) {
    items = items.filter(item => item.category_id === filters.value.category)
  }
  
  // Apply sorting
  switch (filters.value.sort) {
    case 'newest':
      items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      break
    case 'oldest':
      items.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      break
    case 'name_asc':
      items.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name_desc':
      items.sort((a, b) => b.name.localeCompare(a.name))
      break
  }
  
  return items
})

onMounted(async () => {
  try {
    await Promise.all([
      wardrobeStore.fetchClothingItems(),
      wardrobeStore.fetchCategories()
    ])
  } catch (error) {
    console.error('Error loading wardrobe data:', error)
  } finally {
    isLoading.value = false
  }
})

// Watch for filter changes to reload data
watch(filters, () => {
  // You could implement debounced API calls here if needed
}, { deep: true })

function resetFilters() {
  filters.value = {
    search: '',
    category: '',
    sort: 'newest'
  }
}

async function deleteItem(id) {
  if (confirm('Are you sure you want to delete this item?')) {
    try {
      await wardrobeStore.deleteClothingItem(id)
    } catch (error) {
      console.error('Error deleting item:', error)
    }
  }
}
</script>