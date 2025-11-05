<script setup lang="ts">
import type { ChatMessage } from '@/composables/useChat'

interface Props {
  message: ChatMessage
}

defineProps<Props>()

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString('ja-JP', {
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <div :class="['chat-message', `chat-message--${message.sender}`]">
    <div class="chat-message__bubble">
      <p class="chat-message__text">{{ message.text }}</p>
      <span class="chat-message__time">{{ formatTime(message.timestamp) }}</span>
    </div>
  </div>
</template>

<style scoped>
.chat-message {
  display: flex;
  margin-bottom: 1rem;
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.chat-message--user {
  justify-content: flex-end;
}

.chat-message--bot {
  justify-content: flex-start;
}

.chat-message__bubble {
  max-width: 70%;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.chat-message--user .chat-message__bubble {
  background-color: #007bff;
  color: white;
  border-bottom-right-radius: 0.25rem;
}

.chat-message--bot .chat-message__bubble {
  background-color: #f1f3f5;
  color: #333;
  border-bottom-left-radius: 0.25rem;
}

.chat-message__text {
  margin: 0 0 0.25rem 0;
  word-wrap: break-word;
}

.chat-message__time {
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
