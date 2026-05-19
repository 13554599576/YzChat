<script setup lang="ts">
import { onMounted } from 'vue'
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'
import Sidebar from './components/Sidebar.vue'
import ChatArea from './components/ChatArea.vue'
import { useChatStore } from './stores/chat'

const chatStore = useChatStore()

onMounted(() => {
  chatStore.initializeStore()
})
</script>

<template>
  <div class="app-container">
    <Splitpanes class="default-theme">
      <Pane min-size="20" size="25" max-size="40">
        <Sidebar />
      </Pane>
      <Pane min-size="60" size="75">
        <ChatArea />
      </Pane>
    </Splitpanes>
  </div>
</template>

<style>
/* 现代高级主题的全局变量配置 */
:root {
  --color-primary: #10a37f; /* A sleek green/teal like ChatGPT */
  --color-primary-dark: #0e906f;
  --color-primary-light: #e7f6f2;
  --color-primary-rgb: 16, 163, 127;
  
  --color-background: #ffffff;
  --color-surface: #ffffff;
  --color-surface-dim: #f9f9f9;
  --color-surface-hover: #f0f0f0;
  --color-surface-active: #e5e5e5;
  
  --color-border: #e5e5e5;
  
  --color-text: #2d2d2d;
  --color-text-muted: #8e8e8e;
}

/* 基础样式重置 */
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100vh;
  width: 100vw;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: var(--color-background);
  color: var(--color-text);
  overflow: hidden;
}

.app-container {
  height: 100vh;
  width: 100vw;
}

/* 针对 splitpanes 组件的自定义高级样式 */
.splitpanes__splitter {
  background-color: var(--color-border) !important;
  position: relative;
  transition: background-color 0.2s ease;
}

.splitpanes__splitter:hover {
  background-color: var(--color-primary) !important;
}

.splitpanes__splitter:before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  transition: opacity 0.4s;
  background-color: rgba(var(--color-primary-rgb), 0.1);
  opacity: 0;
  z-index: 1;
}

.splitpanes__splitter:hover:before {
  opacity: 1;
}

.splitpanes--vertical > .splitpanes__splitter:before {
  left: -4px;
  right: -4px;
  height: 100%;
}
</style>
