<template>
  <div class="app">
    <h1>{{ title }}</h1>
    <div class="card">
      <input type="text" v-model="inputContent" placeholder="请输入内容" />
      <button @click="writeFile">将输入内容写入文件</button>
      <button @click="readFile">读取文件内容</button>
      <p v-if="fileContent">文件内容：{{ fileContent }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('Vite + Electron + Vue 3')
const inputContent = ref('')
const fileContent = ref('')
// 写入文件
const writeFile = async () => {
  if (window.electron) {
    window.electron.writeFile(inputContent.value)
  }
}

const readFile = async () => {
  if (window.electron) {
    const result = await window.electron.readFile()
    if (result.success) {
      fileContent.value = result.content
    } else {
      fileContent.value = `错误：${result.error}`
    }
  }
}
</script>

<style scoped>
.app {
  text-align: center;
  padding: 2rem;
}

h1 {
  color: #42b983;
  margin-bottom: 2rem;
}

.card {
  padding: 2rem;
  background: #f5f5f5;
  border-radius: 8px;
  margin: 2rem auto;
  max-width: 400px;
}

button {
  margin: 0.5rem;
  padding: 0.6rem 1.2rem;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover {
  background: #359268;
}

.message {
  margin-top: 1rem;
  color: #42b983;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 1rem;
}
</style>
