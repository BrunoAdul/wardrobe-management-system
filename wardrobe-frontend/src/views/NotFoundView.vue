<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full text-center">
      <div class="text-6xl font-extrabold text-primary-600 dark:text-primary-400">404</div>
      <h1 class="mt-4 text-3xl font-bold text-gray-900 dark:text-white">Page not found</h1>
      <p class="mt-2 text-base text-gray-500 dark:text-gray-400">Sorry, we couldn't find the page you're looking for.</p>
      <div class="mt-6">
        <router-link to="/" class="btn btn-primary">
          Go back home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Not found view component
</script>