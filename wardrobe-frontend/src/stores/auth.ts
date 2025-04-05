import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, computed } from 'vue'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  
  const isAuthenticated = computed(() => !!token.value)
  
  // Initialize axios with the token if it exists
  if (token.value) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
  }
  
  async function login(credentials) {
    try {
      // Get CSRF cookie first (required for Sanctum)
      await axios.get(`${import.meta.env.VITE_API_URL}/sanctum/csrf-cookie`, { withCredentials: true })
      
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/login`, credentials, {
        withCredentials: true
      })
      
      if (response.data.token) {
        token.value = response.data.token
        user.value = response.data.user
        localStorage.setItem('token', token.value)
        axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        
        return { success: true }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      }
    }
  }
  
  async function register(userData) {
    try {
      // Get CSRF cookie first (required for Sanctum)
      await axios.get(`${import.meta.env.VITE_API_URL}/sanctum/csrf-cookie`, { withCredentials: true })
      
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/register`, userData, {
        withCredentials: true
      })
      
      if (response.data.token) {
        token.value = response.data.token
        user.value = response.data.user
        localStorage.setItem('token', token.value)
        axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        
        return { success: true }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      }
    }
  }
  
  async function logout() {
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/logout`, {}, {
        withCredentials: true
      })
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      token.value = null
      user.value = null
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
      router.push({ name: 'login' })
    }
  }
  
  async function fetchUser() {
    if (!token.value) return
    
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/user`)
      user.value = response.data
    } catch (error) {
      if (error.response?.status === 401) {
        token.value = null
        user.value = null
        localStorage.removeItem('token')
        delete axios.defaults.headers.common['Authorization']
      }
    }
  }
  
  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser
  }
})