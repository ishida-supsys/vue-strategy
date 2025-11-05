import { ref, computed, type Ref } from 'vue'

export interface ChatMessage {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export function useChat() {
  const messages: Ref<ChatMessage[]> = ref([
    {
      id: '1',
      text: 'こんにちは！何かお手伝いできることはありますか？',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])

  const inputText = ref('')

  const hasMessages = computed(() => messages.value.length > 0)

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    messages.value.push(userMessage)

    // シンプルなボットの応答をシミュレート
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: `「${text}」というメッセージを受け取りました！`,
        sender: 'bot',
        timestamp: new Date(),
      }
      messages.value.push(botMessage)
    }, 500)

    inputText.value = ''
  }

  const clearMessages = () => {
    messages.value = []
  }

  return {
    messages,
    inputText,
    hasMessages,
    sendMessage,
    clearMessages,
  }
}
