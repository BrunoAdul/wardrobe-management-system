<template>
  <nav class="bg-white dark:bg-gray-800 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex">
          <div class="flex-shrink-0 flex items-center">
            <router-link to="/" class="flex items-center">
              <img class="h-8 w-auto" src="@/assets/images/logo.svg" alt="Wardrobe" />
              <span class="ml-2 text-xl font-bold text-primary-600">Wardrobe</span>
            </router-link>
          </div>
          <div class="hidden sm:ml-6 sm:flex sm:space-x-8">
            <router-link 
              to="/" 
              class="inline-flex items-center px-1 pt-1 border-b-2" 
              :class="[$route.name === 'home' ? 'border-primary-500 text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white']"
            >
              Home
            </router-link>
            
            <router-link 
              v-if="authStore.isAuthenticated" 
              to="/dashboard" 
              class="inline-flex items-center px-1 pt-1 border-b-2" 
              :class="[$route.name === 'dashboard' ? 'border-primary-500 text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white']"
            >
              Dashboard
            </router-link>
            
            <router-link 
              v-if="authStore.isAuthenticated" 
              to="/wardrobe" 
              class="inline-flex items-center px-1 pt-1 border-b-2" 
              :class="[$route.name === 'wardrobe' ? 'border-primary-500 text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white']"
            >
              My Wardrobe
            </router-link>
          </div>
        </div>
        
        <div class="hidden sm:ml-6 sm:flex sm:items-center">
          <div v-if="!authStore.isAuthenticated" class="flex space-x-4">
            <router-link to="/login" class="btn btn-outline">
              Log in
            </router-link>
            <router-link to="/register" class="btn btn-primary">
              Sign up
            </router-link>
          </div>
          
          <div v-else class="ml-3 relative">
            <div>
              <button 
                @click="isProfileMenuOpen = !isProfileMenuOpen" 
                class="flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <span class="sr-only">Open user menu</span>
                <div class="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white">
                  {{ authStore.user?.name?.charAt(0) || 'U' }}
                </div>
              </button>
            </div>
            
            <div 
              v-if="isProfileMenuOpen" 
              class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none z-10"
            >
              <router-link 
                to="/dashboard" 
                class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                @click="isProfileMenuOpen = false"
              >
                Dashboard
              </router-link>
              <a 
                href="#" 
                class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                @click="logout"
              >
                Sign out
              </a>
            </div>
          </div>
        </div>
        
        <div class="-mr-2 flex items-center sm:hidden">
          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen" 
            class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
          >
            <span class="sr-only">Open main menu</span>
            <svg 
              class="h-6 w-6" 
              :class="[isMobileMenuOpen ? 'hidden' : 'block']" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg 
              class="h-6 w-6" 
              :class="[isMobileMenuOpen ? 'block' : 'hidden']" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <div 
      class="sm:hidden" 
      :class="[isMobileMenuOpen ? 'block' : 'hidden']"
    >
      <div class="pt-2 pb-3 space-y-1">
        <router-link 
          to="/" 
          class="block pl-3 pr-4 py-2 border-l-4 text-base font-medium" 
          :class="[$route.name === 'home' ? 'border-primary-500 text-primary-700 bg-primary-50 dark:bg-gray-700 dark:text-white' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-700']"
          @click="isMobileMenuOpen = false"
        >
          Home
        </router-link>
        
        <router-link 
          v-if="authStore.isAuthenticated" 
          to="/dashboard" 
          class="block pl-3 pr-4 py-2 border-l-4 text-base font-medium" 
          :class="[$route.name === 'dashboard' ? 'border-primary-500 text-primary-700 bg-primary-50 dark:bg-gray-700 dark:text-white' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-700']"
          @click="isMobileMenuOpen = false"
        >
          Dashboard
        </router-link>
        
        <router-link 
          v-if="authStore.isAuthenticated" 
          to="/wardrobe" 
          class="block pl-3 pr-4 py-2 border-l-4 text-base font-medium" 
          :class="[$route.name === 'wardrobe' ? 'border-primary-500 text-primary-700 bg-primary-50 dark:bg-gray-700 dark:text-white' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 dark:text-gray-300 dark:hover:bg-gray-700']"
          @click="isMobileMenuOpen = false"
        >
          My Wardrobe
        </router-link>
      </div>
      
      <div v-if="!authStore.isAuthenticated" class="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center px-4 space-x-3">
          <router-link 
            to="/login" 
            class="block text-base font-medium text-gray-500 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white"
            @click="isMobileMenuOpen = false"
          >
            Log in
          </router-link>
          <router-link 
            to="/register" 
            class="btn btn-primary"
            @click="isMobileMenuOpen = false"
          >
            Sign up
          </router-link>
        </div>
      </div>
      
      <div v-else class="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center px-4">
          <div class="flex-shrink-0">
            <div class="h-10 w-10 rounded-full bg-primary-500 flex items-center justify-center text-white">
              {{ authStore.user?.name?.charAt(0) || 'U' }}
            </div>
          </div>
          <div class="ml-3">
            <div class="text-base font-medium text-gray-800 dark:text-white">{{ authStore.user?.name }}</div>
            <div class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ authStore.user?.email }}</div>
          </div>
        </div>
        <div class="mt-3 space-y-1">
          <router-link 
            to="/dashboard" 
            class="block px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
            @click="isMobileMenuOpen = false"
          >
            Dashboard
          </router-link>
          <a 
            href="#" 
            class="block px-4 py-2 text-base font-medium text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
            @click="logout"
          >
            Sign out
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const isMobileMenuOpen = ref(false)
const isProfileMenuOpen = ref(false)

function logout() {
  authStore.logout()
  isProfileMenuOpen.value = false
  isMobileMenuOpen.value = false
}

onMounted(() => {
  if (authStore.token && !authStore.user) {
    authStore.fetchUser()
  }
})
</script>