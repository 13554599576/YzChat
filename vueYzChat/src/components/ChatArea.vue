<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useChatStore } from '../stores/chat'
import { storeToRefs } from 'pinia'
import MessageBubble from './MessageBubble.vue'
import ChatInput from './ChatInput.vue'
import { MessagesSquare } from 'lucide-vue-next'

const chatStore = useChatStore()
const { currentSessionId, messages } = storeToRefs(chatStore)

const scrollContainer = ref<HTMLDivElement | null>(null)

const scrollToBottom = async () => {
  await nextTick()
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
  }
}

// 监听消息变化并滚动到底部
watch(() => currentSessionId.value ? messages.value[currentSessionId.value]?.length : 0, () => {
  scrollToBottom()
})

watch(currentSessionId, () => {
  scrollToBottom()
})

const handleSendMessage = (content: string) => {
  if (!currentSessionId.value) return
  
  // 添加用户消息
  chatStore.addMessage(content, 'user')
  
  // 模拟助手的回复（仅供演示）
  setTimeout(() => {
    chatStore.addMessage(`This is an automated reply to: "${content}"\n\nI am the assistant UI mock.`, 'assistant')
  }, 600)
}
</script>

<template>
  <div class="chat-area">
    <!-- 头部标题区 -->
    <div class="chat-header">
      <h2 class="session-title">
        {{ currentSessionId ? chatStore.sessions.find(s => s.id === currentSessionId)?.title : 'No Session Selected' }}
      </h2>
    </div>

    <!-- 消息展示容器 -->
    <div class="messages-container" ref="scrollContainer">
      <div v-if="!currentSessionId" class="empty-state">
        <MessagesSquare :size="48" class="empty-icon" />
        <h3>Welcome to YzChat</h3>
        <p>Select a session or start a new chat to begin.</p>
      </div>
      
      <div v-else-if="!messages[currentSessionId]?.length" class="empty-state">
        <MessagesSquare :size="48" class="empty-icon" />
        <h3>Empty Chat</h3>
        <p>Send a message to start the conversation.</p>
      </div>

      <div v-else class="messages-list">
        <MessageBubble 
          v-for="msg in messages[currentSessionId]" 
          :key="msg.id"
          :role="msg.role"
          :content="msg.content"
          :timestamp="msg.timestamp"
        />
      </div>
    </div>

    <!-- 底部输入区 -->
    <ChatInput 
      :disabled="!currentSessionId" 
      @send="handleSendMessage" 
    />
  </div>
</template>

<style scoped>
.chat-area {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-background);
}

.chat-header {
  padding: 16px 24px;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
  z-index: 10;
}

.session-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text);
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  scroll-behavior: smooth;
}

.messages-list {
  display: flex;
  flex-direction: column;
  max-width: 800px;
  margin: 0 auto;
}

.empty-state {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  gap: 16px;
  text-align: center;
}

.empty-icon {
  opacity: 0.5;
  color: var(--color-primary);
}

.empty-state h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text);
}

.empty-state p {
  margin: 0;
  font-size: 15px;
}
</style>
