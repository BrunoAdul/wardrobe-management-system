import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

export const useWardrobeStore = defineStore('wardrobe', () => {
  const clothingItems = ref([])
  const categories = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  
  async function fetchClothingItems(filters = {}) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/clothing-items`, {
        params: filters
      })
      clothingItems.value = response.data
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch clothing items'
      throw error.value
    } finally {
      isLoading.value = false
    }
  }
  
  async function fetchCategories() {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/categories`)
      categories.value = response.data
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch categories'
      throw error.value
    } finally {
      isLoading.value = false
    }
  }
  
  async function addClothingItem(itemData) {
    isLoading.value = true
    error.value = null
    
    try {
      // If itemData contains an image file, use FormData
      let data = itemData
      if (itemData.image instanceof File) {
        data = new FormData()
        Object.keys(itemData).forEach(key => {
          data.append(key, itemData[key])
        })
      }
      
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/clothing-items`, data, {
        headers: {
          'Content-Type': itemData.image instanceof File ? 'multipart/form-data' : 'application/json'
        }
      })
      
      // Add the new item to the list
      clothingItems.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to add clothing item'
      throw error.value
    } finally {
      isLoading.value = false
    }
  }
  
  async function updateClothingItem(id, itemData) {
    isLoading.value = true
    error.value = null
    
    try {
      // If itemData contains an image file, use FormData
      let data = itemData
      if (itemData.image instanceof File) {
        data = new FormData()
        Object.keys(itemData).forEach(key => {
          data.append(key, itemData[key])
        })
        data.append('_method', 'PUT') // Laravel requires this for PUT/PATCH with FormData
      }
      
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/clothing-items/${id}`,
        data,
        {
          headers: {
            'Content-Type': itemData.image instanceof File ? 'multipart/form-data' : 'application/json',
            'X-HTTP-Method-Override': 'PUT'
          }
        }
      )
      
      // Update the item in the list
      const index = clothingItems.value.findIndex(item => item.id === id)
      if (index !== -1) {
        clothingItems.value[index] = response.data
      }
      
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to update clothing item'
      throw error.value
    } finally {
      isLoading.value = false
    }
  }
  
  async function deleteClothingItem(id) {
    isLoading.value = true
    error.value = null
    
    try {
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/clothing-items/${id}`)
      
      // Remove the item from the list
      clothingItems.value = clothingItems.value.filter(item => item.id !== id)
      
      return true
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to delete clothing item'
      throw error.value
    } finally {
      isLoading.value = false
    }
  }
  
  return {
    clothingItems,
    categories,
    isLoading,
    error,
    fetchClothingItems,
    fetchCategories,
    addClothingItem,
    updateClothingItem,
    deleteClothingItem
  }
})