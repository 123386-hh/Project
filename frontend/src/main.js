import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './styles/variables.css'
import axios from 'axios'

// 配置axios
axios.defaults.baseURL = '/api'
axios.defaults.withCredentials = true

// 设置默认深色模式
document.documentElement.classList.add('dark')

const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
