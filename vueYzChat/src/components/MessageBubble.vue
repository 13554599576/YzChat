<script setup lang="ts">
import { computed } from 'vue'
import { User, Bot } from 'lucide-vue-next'

const props = defineProps<{
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}>()

const timeString = computed(() => {
  return new Date(props.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
})
</script>

<template>
  <div class="message-wrapper" :class="props.role">
    <div class="avatar">
      <User v-if="props.role === 'user'" :size="20" />
      <Bot v-else :size="20" />
    </div>
    
    <div class="message-content">
      <div class="bubble">
        {{ props.content }}
      </div>
      <div class="timestamp">{{ timeString }}</div>
    </div>
  </div>
</template>

<style scoped>
.message-wrapper {
  display: flex;
  gap: 12px;
  width: 100%;
  margin-bottom: 24px;
}

.message-wrapper.user {
  flex-direction: row-reverse;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.user .avatar {
  background-color: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.assistant .avatar {
  background-color: var(--color-surface-active);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.message-content {
  display: flex;
  flex-direction: column;
  max-width: 70%;
  gap: 4px;
}

.user .message-content {
  align-items: flex-end;
}

.assistant .message-content {
  align-items: flex-start;
}

.bubble {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 15px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-wrap: break-word;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

.user .bubble {
  background-color: var(--color-primary);
  color: white;
  border-bottom-right-radius: 4px;
}

.assistant .bubble {
  background-color: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-bottom-left-radius: 4px;
}

.timestamp {
  font-size: 11px;
  color: var(--color-text-muted);
  padding: 0 4px;
}
</style>
