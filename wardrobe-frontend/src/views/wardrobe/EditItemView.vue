<template>
  <div>
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">Edit Item</h1>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Update details for your clothing item
          </p>
        </div>
        <div>
          <router-link to="/wardrobe" class="btn btn-outline">
            Cancel
          </router-link>
        </div>
      </div>
      
      <div v-if="isLoading" class="mt-6 bg-white dark:bg-gray-800 shadow px-4 py-5 sm:rounded-lg sm:p-6 text-center">
        <svg class="animate-spin h-10 w-10 text-primary-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="mt-4 text-gray-500 dark:text-gray-400">Loading item details...</p>
      </div>
      
      <div v-else-if="!item.id" class="mt-6 bg-white dark:bg-gray-800 shadow px-4 py-5 sm:rounded-lg sm:p-6 text-center">
        <svg class="h-16 w-16 text-gray-400 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="mt-2 text-lg font-medium text-gray-900 dark:text-white">Item not found</h3>
        <p class="mt-1 text-gray-500 dark:text-gray-400">
          The item you're trying to edit doesn't exist or you don't have permission to access it.
        </p>
        <div class="mt-6">
          <router-link to="/wardrobe" class="btn btn-primary">
            Back to Wardrobe
          </router-link>
        </div>
      </div>
      
      <div v-else class="mt-6 bg-white dark:bg-gray-800 shadow px-4 py-5 sm:rounded-lg sm:p-6">
        <form @submit.prevent="updateItem">
          <div v-if="errorMessage" class="mb-6 rounded-md bg-red-50 dark:bg-red-900/30 p-4">
            <div class="flex">
              <div class="flex-shrink-0">
                <svg class="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-red-800 dark:text-red-200">{{ errorMessage }}</h3>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <!-- Name -->
            <div class="sm:col-span-6">
              <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Name *
              </label>
              <div class="mt-1">
                <input 
                  type="text" 
                  id="name" 
                  v-model="item.name" 
                  required
                  class="form-input" 
                  placeholder="e.g. Blue Denim Jacket"
                />
              </div>
            </div>
            
            <!-- Description -->
            <div class="sm:col-span-6">
              <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Description
              </label>
              <div class="mt-1">
                <textarea 
                  id="description" 
                  v-model="item.description" 
                  rows="3" 
                  class="form-input" 
                  placeholder="Add details about this item"
                ></textarea>
              </div>
            </div>
            
            <!-- Category -->
            <div class="sm:col-span-3">
              <label for="category" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Category *
              </label>
              <div class="mt-1">
                <select 
                  id="category" 
                  v-model="item.category_id" 
                  class="form-input"
                  required
                >
                  <option value="" disabled>Select a category</option>
                  <option v-for="category in categories" :key="category.id" :value="category.id">
                    {{ category.name }}
                  </option>
                </select>
              </div>
              <div class="mt-2 flex items-center">
                <span class="text-sm text-gray-500 dark:text-gray-400">Or add a new category:</span>
                <div class="ml-2 flex">
                  <input 
                    type="text" 
                    v-model="newCategory" 
                    class="form-input text-sm py-1" 
                    placeholder="New category name"
                  />
                  <button 
                    type="button" 
                    @click="addNewCategory" 
                    class="ml-2 btn btn-primary text-sm py-1"
                    :disabled="!newCategory.trim()"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
            
            <!-- Color -->
            <div class="sm:col-span-3">
              <label for="color" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Color
              </label>
              <div class="mt-1">
                <input 
                  type="text" 
                  id="color" 
                  v-model="item.color" 
                  class="form-input" 
                  placeholder="e.g. Blue, Red, Black"
                />
              </div>
            </div>
            
            <!-- Size -->
            <div class="sm:col-span-3">
              <label for="size" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Size
              </label>
              <div class="mt-1">
                <input 
                  type="text" 
                  id="size" 
                  v-model="item.size" 
                  class="form-input" 
                  placeholder="e.g. S, M, L, XL"
                />
              </div>
            </div>
            
            <!-- Image Upload -->
            <div class="sm:col-span-6">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Image
              </label>
              <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                <div class="space-y-1 text-center">
                  <div v-if="imagePreview || item.image" class="mb-4">
                    <img :src="imagePreview || item.image" alt="Preview" class="mx-auto h-40 w-auto object-cover" />
                    <button 
                      type="button" 
                      @click="removeImage" 
                      class="mt-2 text-sm text-red-600 hover:text-red-500 dark:text-red-400 dark:hover:text-red-300"
                    >
                      Remove image
                    </button>
                  </div>
                  <div v-else>
                    <svg class="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div class="flex text-sm text-gray-600 dark:text-gray-400">
                      <label for="file-upload" class="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 focus-within:outline-none">
                        <span>Upload a file</span>
                        <input 
                          id="file-upload" 
                          name="file-upload" 
                          type="file" 
                          class="sr-only" 
                          accept="image/*"
                          @change="handleImageUpload"
                        />
                      </label>
                      <p class="pl-1">or drag and drop</p>
                    </div>
                    <p class="text-xs text-gray-500 dark:text-gray-400">
                      PNG, JPG, GIF up to 2MB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="mt-6 flex justify-end space-x-3">
            <router-link to="/wardrobe" class="btn btn-outline">
              Cancel
            </router-link>
            <button 
              type="submit" 
              class="btn btn-primary"
              :disabled="isSaving"
            >
              <svg v-if="isSaving" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Update Item
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useWardrobeStore } from '@/stores/wardrobe'

const router = useRouter()
const route = useRoute()
const wardrobeStore = useWardrobeStore()

const item = ref({
  id: null,
  name: '',
  description: '',
  color: '',
  size: '',
  category_id: '',
  image: null
})

const newCategory = ref('')
const imagePreview = ref(null)
const isLoading = ref(true)
const isSaving = ref(false)
const errorMessage = ref('')
const originalImage = ref(null)

onMounted(async () => {
  const itemId = route.params.id
  
  try {
    // Load categories
    await wardrobeStore.fetchCategories()
    
    // Load item data
    await wardrobeStore.fetchClothingItems()
    const foundItem = wardrobeStore.clothingItems.find(i => i.id == itemId)
    
    if (foundItem) {
      item.value = { ...foundItem }
      originalImage.value = foundItem.image
    }
  } catch (error) {
    console.error('Error loading data:', error)
    errorMessage.value = 'Failed to load item data'
  } finally {
    isLoading.value = false
  }
})

const categories = ref([])
// Watch for categories to be loaded
wardrobeStore.$subscribe((mutation, state) => {
  categories.value = state.categories
})

function handleImageUpload(event) {
  const file = event.target.files[0]
  if (!file) return
  
  // Check file size (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    errorMessage.value = 'Image size should not exceed 2MB'
    return
  }
  
  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    imagePreview.value = e.target.result
  }
  reader.readAsDataURL(file)
  
  // Store file for upload
  item.value.image = file
}

function removeImage() {
  imagePreview.value = null
  item.value.image = null
  originalImage.value = null
  
  // Reset file input
  const fileInput = document.getElementById('file-upload')
  if (fileInput) {
    fileInput.value = ''
  }
}

async function addNewCategory() {
  if (!newCategory.value.trim()) return
  
  try {
    // In a real app, you would call an API to create a new category
    // For now, we'll simulate it by adding to the local list
    const newCategoryObj = { id: `temp-${Date.now()}`, name: newCategory.value.trim() }
    categories.value.push(newCategoryObj)
    item.value.category_id = newCategoryObj.id
    newCategory.value = ''
  } catch (error) {
    console.error('Error adding new category:', error)
  }
}

async function updateItem() {
  isSaving.value = true
  errorMessage.value = ''
  
  try {
    // If we removed the image but there was an original one
    if (!item.value.image && originalImage.value) {
      item.value.image = null // Explicitly set to null to indicate removal
    } else if (item.value.image === originalImage.value) {
      // If the image hasn't changed, don't send it in the update
      delete item.value.image
    }
    
    await wardrobeStore.updateClothingItem(item.value.id, item.value)
    router.push('/wardrobe')
  } catch (error) {
    errorMessage.value = 'Failed to update item. Please try again.'
    console.error('Error updating item:', error)
  } finally {
    isSaving.value = false
  }
}
</script>