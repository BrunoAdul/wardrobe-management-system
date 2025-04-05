<template>
  <div class="relative">
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div class="md:flex md:items-center md:justify-between">
          <div class="md:w-1/2 mb-10 md:mb-0">
            <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Organize Your Wardrobe Like Never Before
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-white/90">
              Simplify your life with our smart wardrobe management system. Track, organize, and plan your outfits with ease.
            </p>
            <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <router-link to="/register" class="btn bg-white text-primary-700 hover:bg-gray-100 px-6 py-3 text-base font-medium">
                Get Started
              </router-link>
              <router-link to="/login" class="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-6 py-3 text-base font-medium">
                Sign In
              </router-link>
            </div>
          </div>
          <div class="md:w-1/2 flex justify-center">
            <img src="@/assets/images/hero-wardrobe.svg" alt="Wardrobe Management" class="w-full max-w-md">
          </div>
        </div>
      </div>
    </div>

    <!-- Features Section -->
    <div class="py-16 bg-white dark:bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white">Features that make wardrobe management easy</h2>
          <p class="mt-4 text-lg text-gray-600 dark:text-gray-400">Everything you need to organize your clothing collection</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div class="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Clothing Inventory</h3>
            <p class="text-gray-600 dark:text-gray-400">Keep track of all your clothing items in one place with detailed information and images.</p>
          </div>

          <!-- Feature 2 -->
          <div class="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Smart Categorization</h3>
            <p class="text-gray-600 dark:text-gray-400">Organize your clothes by categories, colors, seasons, and more for easy access.</p>
          </div>

          <!-- Feature 3 -->
          <div class="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
            <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Quick Search</h3>
            <p class="text-gray-600 dark:text-gray-400">Find any item in your wardrobe instantly with our powerful search functionality.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- How It Works Section -->
    <div class="py-16 bg-gray-50 dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white">How It Works</h2>
          <p class="mt-4 text-lg text-gray-600 dark:text-gray-400">Get started in just a few simple steps</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Step 1 -->
          <div class="flex flex-col items-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">1</div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Create an Account</h3>
            <p class="text-gray-600 dark:text-gray-400 text-center">Sign up for free and set up your personal wardrobe space.</p>
          </div>

          <!-- Step 2 -->
          <div class="flex flex-col items-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">2</div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Add Your Items</h3>
            <p class="text-gray-600 dark:text-gray-400 text-center">Upload photos and details of your clothing items.</p>
          </div>

          <!-- Step 3 -->
          <div class="flex flex-col items-center">
            <div class="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">3</div>
            <h3 class="text-xl font-medium text-gray-900 dark:text-white mb-2">Organize & Enjoy</h3>
            <p class="text-gray-600 dark:text-gray-400 text-center">Categorize your items and enjoy a well-organized wardrobe.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="bg-primary-600 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to organize your wardrobe?</h2>
        <p class="text-xl mb-8 max-w-3xl mx-auto">Join thousands of users who have transformed their wardrobe management experience.</p>
        <router-link to="/register" class="btn bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 text-lg font-medium">
          Get Started for Free
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Home view component
</script>