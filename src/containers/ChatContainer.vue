<script setup lang="ts">
import { useChat } from '@/composables/useChat'
import ChatMessageList from '@/components/ChatMessageList.vue'
import ChatInput from '@/components/ChatInput.vue'

const { messages, inputText, sendMessage, clearMessages } = useChat()

const handleSend = (text: string) => {
  sendMessage(text)
}
</script>

<template>
  <div class="chat-container">
    <div class="chat-container__header">
      <h1 class="chat-container__title">チャットアプリ</h1>
      <button type="button" class="chat-container__clear-button" @click="clearMessages">
        クリア
      </button>
    </div>

    <ChatMessageList :messages="messages" />

    <ChatInput v-model="inputText" @send="handleSend" />
  </div>
</template>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 800px;
  margin: 0 auto;
  background-color: #fff;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.chat-container__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: #007bff;
  color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.chat-container__title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.chat-container__clear-button {
  padding: 0.5rem 1rem;
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.chat-container__clear-button:hover {
  background-color: rgba(255, 255, 255, 0.3);
}
</style>
