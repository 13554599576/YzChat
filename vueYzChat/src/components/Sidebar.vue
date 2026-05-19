<script setup lang="ts">
import { useChatStore } from '../stores/chat'
import { MessageSquare, Plus, Settings } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'

const chatStore = useChatStore()
const { sessions, currentSessionId } = storeToRefs(chatStore)

const handleNewChat = () => {
  chatStore.createNewSession()
}

const handleSwitchSession = (id: string) => {
  chatStore.switchSession(id)
}
</script>

<template>
  <div class="sidebar">
    <!-- 头部操作区 -->
    <div class="sidebar-header">
      <button class="new-chat-btn" @click="handleNewChat">
        <Plus :size="18" />
        <span>New Chat</span>
      </button>
    </div>

    <!-- 会话列表 -->
    <div class="session-list">
      <div 
        v-for="session in sessions" 
        :key="session.id"
        class="session-item"
        :class="{ active: currentSessionId === session.id }"
        @click="handleSwitchSession(session.id)"
      >
        <MessageSquare :size="18" class="session-icon" />
        <div class="session-info">
          <span class="session-title">{{ session.title }}</span>
          <span class="session-date">{{ new Date(session.createdAt).toLocaleDateString() }}</span>
        </div>
      </div>
    </div>

    <!-- 底部设置 -->
    <div class="sidebar-footer">
      <button class="settings-btn">
        <Settings :size="18" />
        <span>Settings</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-surface-dim);
  border-right: 1px solid var(--color-border);
}

.sidebar-header {
  padding: 16px;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb), 0.2);
}

.new-chat-btn:hover {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}

.new-chat-btn:active {
  transform: translateY(1px);
}

.session-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.session-item:hover {
  background-color: var(--color-surface-hover);
}

.session-item.active {
  background-color: var(--color-surface-active);
}

.session-icon {
  color: var(--color-text-muted);
}

.session-item.active .session-icon {
  color: var(--color-primary);
}

.session-info {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.session-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.session-date {
  font-size: 11px;
  color: var(--color-text-muted);
  margin-top: 4px;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid var(--color-border);
}

.settings-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  background: transparent;
  color: var(--color-text);
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.settings-btn:hover {
  background-color: var(--color-surface-hover);
}

.settings-btn:active {
  background-color: var(--color-surface-active);
}
</style>
