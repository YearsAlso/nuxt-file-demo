<template>
  <div class="container">
    <NuxtRouteAnnouncer />
    <h1>文本编辑器</h1>
    
    <div class="editor-section">
      <textarea 
        v-model="textContent" 
        placeholder="在此输入文本内容..."
        rows="10"
        class="text-editor"
      ></textarea>
      
      <div class="button-group">
        <button @click="saveToFile" :disabled="saving" class="btn-primary">
          {{ saving ? '保存中...' : '保存到文件' }}
        </button>
        <button @click="loadFromFile" :disabled="loading" class="btn-secondary">
          {{ loading ? '加载中...' : '加载文件' }}
        </button>
      </div>
      
      <div v-if="message" :class="['message', messageType]">
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { $fetch } from 'ofetch'

const textContent = ref('')
const saving = ref(false)
const loading = ref(false)
const message = ref('')
const messageType = ref<'success' | 'error'>('success')

const saveToFile = async () => {
  if (!textContent.value.trim()) {
    showMessage('请输入一些内容', 'error')
    return
  }
  
  saving.value = true
  message.value = ''
  
  try {
    await $fetch('/api/save', {
      method: 'POST',
      body: {
        content: textContent.value
      }
    })
    
    showMessage('文件保存成功！', 'success')
  } catch (error) {
    showMessage('保存失败: ' + (error as Error).message, 'error')
  } finally {
    saving.value = false
  }
}

const loadFromFile = async () => {
  loading.value = true
  message.value = ''
  
  try {
    const data = await $fetch('/api/load')
    textContent.value = (data as { content: string }).content
    showMessage('文件加载成功！', 'success')
  } catch (error) {
    showMessage('加载失败: ' + (error as Error).message, 'error')
  } finally {
    loading.value = false
  }
}

const showMessage = (msg: string, type: 'success' | 'error') => {
  message.value = msg
  messageType.value = type
  setTimeout(() => {
    message.value = ''
  }, 3000)
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
}

.editor-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.text-editor {
  width: 100%;
  padding: 1rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: 'Courier New', monospace;
  resize: vertical;
  transition: border-color 0.3s;
}

.text-editor:focus {
  outline: none;
  border-color: #42b983;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #42b983;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #359268;
}

.btn-secondary {
  background-color: #3498db;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background-color: #2980b9;
}

.message {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
  font-weight: 500;
}

.message.success {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}
</style>
