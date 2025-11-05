<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'send', text: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const inputRef = ref<HTMLInputElement | null>(null)

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

const handleSubmit = () => {
  if (props.modelValue.trim()) {
    emit('send', props.modelValue)
    setTimeout(() => {
      inputRef.value?.focus()
    }, 0)
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    handleSubmit()
  }
}
</script>

<template>
  <div class="chat-input">
    <input
      ref="inputRef"
      :value="modelValue"
      type="text"
      class="chat-input__field"
      placeholder="メッセージを入力..."
      @input="handleInput"
      @keydown="handleKeydown"
    />
    <button
      type="button"
      class="chat-input__button"
      :disabled="!modelValue.trim()"
      @click="handleSubmit"
    >
      送信
    </button>
  </div>
</template>

<style scoped>
.chat-input {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  background-color: #fff;
  border-top: 1px solid #e0e0e0;
}

.chat-input__field {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #ccc;
  border-radius: 1.5rem;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.chat-input__field:focus {
  border-color: #007bff;
}

.chat-input__button {
  padding: 0.75rem 1.5rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.chat-input__button:hover:not(:disabled) {
  background-color: #0056b3;
}

.chat-input__button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
