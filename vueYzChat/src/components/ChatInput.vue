<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { SendHorizonal } from 'lucide-vue-next'

const props = defineProps<{
  disabled?: boolean
}>()

const emit = defineEmits<{
  (e: 'send', message: string): void
}>()

const inputMessage = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const adjustHeight = async () => {
  await nextTick()
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = `${Math.min(textareaRef.value.scrollHeight, 200)}px`
  }
}

watch(inputMessage, () => {
  adjustHeight()
})

const handleSend = () => {
  const content = inputMessage.value.trim()
  if (!content || props.disabled) return
  
  emit('send', content)
  inputMessage.value = ''
  
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}
</script>

<template>
  <div class="chat-input-container">
    <div class="input-wrapper">
      <textarea
        ref="textareaRef"
        v-model="inputMessage"
        class="message-input"
        placeholder="Type a message..."
        rows="1"
        :disabled="props.disabled"
        @keydown="handleKeydown"
      ></textarea>
      
      <button 
        class="send-btn" 
        :class="{ active: inputMessage.trim().length > 0 }"
        :disabled="props.disabled || inputMessage.trim().length === 0"
        @click="handleSend"
      >
        <SendHorizonal :size="18" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.chat-input-container {
  padding: 16px 24px;
  background-color: transparent;
  border-top: 1px solid var(--color-border);
}

.input-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 24px;
  padding: 8px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input-wrapper:focus-within {
  border-color: var(--color-primary-light);
  box-shadow: 0 4px 16px rgba(var(--color-primary-rgb), 0.1);
}

.message-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--color-text);
  font-size: 15px;
  line-height: 1.5;
  resize: none;
  padding: 8px 0;
  max-height: 200px;
  font-family: inherit;
}

.message-input::placeholder {
  color: var(--color-text-muted);
}

.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background-color: var(--color-surface-hover);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  margin-bottom: 2px;
}

.send-btn.active {
  background-color: var(--color-primary);
  color: white;
}

.send-btn.active:hover {
  background-color: var(--color-primary-dark);
  transform: scale(1.05);
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>
