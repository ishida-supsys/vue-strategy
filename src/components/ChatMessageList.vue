<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import type { ChatMessage as ChatMessageType } from '@/composables/useChat'
import ChatMessage from './ChatMessage.vue'

interface Props {
  messages: ChatMessageType[]
}

const props = defineProps<Props>()

const messageListRef = ref<HTMLElement | null>(null)

const scrollToBottom = () => {
  if (messageListRef.value) {
    messageListRef.value.scrollTop = messageListRef.value.scrollHeight
  }
}

watch(
  () => props.messages.length,
  () => {
    nextTick(() => {
      scrollToBottom()
    })
  }
)
</script>

<template>
  <div ref="messageListRef" class="chat-message-list">
    <ChatMessage v-for="message in messages" :key="message.id" :message="message" />
  </div>
</template>

<style scoped>
.chat-message-list {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.chat-message-list::-webkit-scrollbar {
  width: 8px;
}

.chat-message-list::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.chat-message-list::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.chat-message-list::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
