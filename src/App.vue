<script setup lang="ts">
import ChatContainer from '@/containers/ChatContainer.vue'
</script>

<template>
  <ChatContainer />
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    sans-serif;
  background-color: #f5f5f5;
}

#app {
  min-height: 100vh;
}
</style>
