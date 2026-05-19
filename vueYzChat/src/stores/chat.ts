import { defineStore } from 'pinia'
import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export interface Session {
  id: string
  title: string
  createdAt: number
}

export const useChatStore = defineStore('chat', () => {
  const sessions = ref<Session[]>([])
  const currentSessionId = ref<string | null>(null)
  const messages = ref<Record<string, Message[]>>({})

  // 初始化一个新会话
  const createNewSession = (title: string = 'New Chat') => {
    const sessionId = uuidv4()
    const newSession: Session = {
      id: sessionId,
      title,
      createdAt: Date.now()
    }
    sessions.value.unshift(newSession)
    messages.value[sessionId] = []
    currentSessionId.value = sessionId
    return sessionId
  }

  // 确保总是至少有一个会话
  const initializeStore = () => {
    if (sessions.value.length === 0) {
      createNewSession()
    }
  }

  // 切换会话
  const switchSession = (id: string) => {
    currentSessionId.value = id
  }

  // 添加消息到当前会话
  const addMessage = (content: string, role: 'user' | 'assistant' = 'user') => {
    if (!currentSessionId.value) return

    const newMessage: Message = {
      id: uuidv4(),
      role,
      content,
      timestamp: Date.now()
    }

    if (!messages.value[currentSessionId.value]) {
      messages.value[currentSessionId.value] = []
    }
    
    messages.value[currentSessionId.value]!.push(newMessage)

    // 如果标题是 "New Chat"，则根据用户的第一条消息更新会话标题
    const session = sessions.value.find(s => s.id === currentSessionId.value)
    if (session && session.title === 'New Chat' && role === 'user') {
      session.title = content.slice(0, 15) + (content.length > 15 ? '...' : '')
    }

    return newMessage
  }

  return {
    sessions,
    currentSessionId,
    messages,
    createNewSession,
    initializeStore,
    switchSession,
    addMessage
  }
})
