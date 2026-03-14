<template>
  <div class="admin-layout">
    <el-container>
      <el-aside width="240px" class="admin-sidebar">
        <div class="logo">
          <div class="logo-icon">
            <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
              <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" fill="currentColor"/>
              <path d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372 372-166.6 372-372-166.6-372-372-372zm0 680c-170 0-308-138-308-308s138-308 308-308 308 138 308 308-138 308-308 308z" fill="currentColor"/>
              <path d="M720 304a32 32 0 0 0-32-32H336a32 32 0 0 0-32 32v416a32 32 0 0 0 32 32h352a32 32 0 0 0 32-32V304zm-32 416H368V336h320v384z" fill="currentColor"/>
              <path d="M400 400h224v32H400v-32zm0 80h224v32H400v-32zm0 80h224v32H400v-32z" fill="currentColor"/>
            </svg>
          </div>
          <h3>学生成绩管理系统</h3>
        </div>
        <el-menu
          :default-active="activeMenu"
          class="el-menu-vertical-demo"
          @select="handleMenuSelect"
        >
          <el-menu-item index="/admin/dashboard">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/admin/users">
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/courses">
            <el-icon><Document /></el-icon>
            <span>课程管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/schedule">
            <el-icon><Calendar /></el-icon>
            <span>课程表管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/scores">
            <el-icon><DataAnalysis /></el-icon>
            <span>成绩管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/notes">
            <el-icon><Document /></el-icon>
            <span>我的笔记</span>
          </el-menu-item>
          <el-menu-item index="/admin/logs">
            <el-icon><DataLine /></el-icon>
            <span>操作日志</span>
          </el-menu-item>
          <el-menu-item index="/admin/inbox">
            <el-icon><Message /></el-icon>
            <span>收件箱</span>
          </el-menu-item>
          <el-menu-item @click="handleLogout" class="logout-item">
            <el-icon><SwitchButton /></el-icon>
            <span>退出登录</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-container>
        <el-header class="admin-header">
          <div class="header-left">
            <div class="page-title">{{ pageTitle }}</div>
          </div>
          <div class="admin-header-user">
            <el-dropdown>
              <span class="el-dropdown-link">
                <el-avatar :size="42" :src="userInfo.avatar"></el-avatar>
                <div class="user-info-details">
                  <span class="user-name">{{ userInfo.name }}</span>
                  <span class="role" v-if="userInfo.role">{{ userInfo.role === 'ADMIN' ? '管理员' : userInfo.role === 'TEACHER' ? '教师' : '' }}</span>
                </div>
                <el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="handlePersonal">
                    <el-icon><User /></el-icon>
                    个人主页
                  </el-dropdown-item>
                  <el-dropdown-item @click="handleSettings">
                    <el-icon><Setting /></el-icon>
                    设置
                  </el-dropdown-item>
                  <el-dropdown-item @click="toggleDarkMode">
                    <el-icon><Moon /></el-icon>
                    {{ isDarkMode ? '切换到浅色模式' : '切换到深色模式' }}
                  </el-dropdown-item>
                  <el-dropdown-item @click="handleLogout" divided>
                    <el-icon><SwitchButton /></el-icon>
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        <el-main class="admin-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { House, User, Document, Calendar, DataAnalysis, SwitchButton, ArrowDown, Moon, Setting, Message, DataLine } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

export default {
  name: 'AdminLayout',
  components: {
    House,
    User,
    Document,
    Calendar,
    DataAnalysis,
    SwitchButton,
    ArrowDown,
    Moon,
    Setting,
    Message,
    DataLine
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const activeMenu = computed(() => route.path)
    const userInfo = ref(JSON.parse(localStorage.getItem('userInfo')))
    const isDarkMode = ref(true)

    onMounted(() => {
      if (!isDarkMode.value) {
        toggleDarkMode()
      } else {
        document.documentElement.classList.add('dark')
      }
    })

    const pageTitle = computed(() => {
      const titles = {
        '/admin/dashboard': '首页',
        '/admin/users': '用户管理',
        '/admin/courses': '课程管理',
        '/admin/schedule': '课程表管理',
        '/admin/scores': '成绩管理',
        '/admin/notes': '我的笔记',
        '/admin/logs': '操作日志',
        '/admin/inbox': '收件箱'
      }
      return titles[route.path] || '管理员端'
    })

    const handleMenuSelect = (key) => {
      router.push(key)
    }

    const handlePersonal = () => {
      router.push('/admin/profile')
    }

    const handleSettings = () => {
      ElMessage.info('设置功能开发中')
    }

    const toggleDarkMode = () => {
      isDarkMode.value = !isDarkMode.value
      if (isDarkMode.value) {
        document.documentElement.classList.add('dark')
        updateDarkModeStyles()
        ElMessage.success('已切换到深色模式')
      } else {
        document.documentElement.classList.remove('dark')
        removeDarkModeStyles()
        ElMessage.success('已切换到浅色模式')
      }
    }

    const updateDarkModeStyles = () => {
    }

    const removeDarkModeStyles = () => {
    }

    const handleLogout = () => {
      localStorage.removeItem('userInfo')
      router.push('/login')
    }

    return {
      activeMenu,
      userInfo,
      isDarkMode,
      pageTitle,
      handleMenuSelect,
      handlePersonal,
      handleSettings,
      toggleDarkMode,
      handleLogout
    }
  }
}
</script>

<style scoped>
.admin-layout {
  height: 100vh;
  width: 100%;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: all 0.3s ease;
  overflow: hidden;
}

.admin-layout > .el-container {
  height: 100vh;
}

.admin-sidebar {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%) !important;
  color: white;
  transition: all 0.3s ease;
  min-height: 100vh;
  height: 100vh;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
  overflow-x: hidden;
}

.admin-sidebar:hover {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%) !important;
}

.admin-sidebar:active {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%) !important;
}

.el-menu-vertical-demo {
  background-color: transparent !important;
  min-height: calc(100vh - 140px);
  border-right: none;
  transition: all 0.3s ease;
}

.logo {
  text-align: center;
  padding: 30px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.logo-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.logo-icon svg {
  width: 35px;
  height: 35px;
  color: white;
}

.logo h3 {
  color: white;
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.el-menu-item {
  color: rgba(255, 255, 255, 0.85) !important;
  transition: all 0.3s ease;
  margin: 4px 12px;
  border-radius: 12px;
}

.el-menu-item:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white !important;
  transform: translateX(5px);
  transition: all 0.3s ease;
}

.el-menu-item.is-active {
  background: rgba(255, 255, 255, 0.25);
  color: white !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.el-menu-item i {
  color: rgba(255, 255, 255, 0.85) !important;
  transition: all 0.3s ease;
}

.el-menu-item:hover i,
.el-menu-item.is-active i {
  color: white !important;
  transition: all 0.3s ease;
}

.logout-item {
  margin-top: 20px;
}

.logout-item:hover {
  background: rgba(255, 107, 107, 0.2);
}

.admin-header {
  background-color: var(--bg-header);
  color: var(--text-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  font-size: 18px;
  font-weight: bold;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.header-left {
  display: flex;
  align-items: center;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.admin-header-user {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.el-dropdown-link:hover {
  background-color: var(--bg-secondary);
  transition: all 0.3s ease;
}

.user-info-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.user-name {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.role {
  font-size: 12px;
  color: var(--text-tertiary);
  margin-top: 2px;
  transition: all 0.3s ease;
}

.el-avatar {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.el-avatar:hover {
  transform: scale(1.05);
  transition: all 0.3s ease;
}

.admin-main {
  background-color: var(--bg-secondary);
  padding: 30px;
  transition: all 0.3s ease;
}

/* 深色模式下的侧边栏样式覆盖 */
html.dark .admin-sidebar,
html.dark .admin-sidebar:hover,
html.dark .admin-sidebar:active {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%) !important;
}

html.dark .el-menu-vertical-demo {
  background-color: transparent !important;
  min-height: calc(100vh - 140px);
}

html.dark .el-menu-item {
  color: rgba(255, 255, 255, 0.85) !important;
}

html.dark .el-menu-item:hover {
  background: rgba(255, 255, 255, 0.15) !important;
  color: white !important;
}

html.dark .el-menu-item.is-active {
  background: rgba(255, 255, 255, 0.25) !important;
  color: white !important;
}

:deep(.el-dropdown-menu__item) {
  padding: 10px 20px;
  transition: all 0.3s ease;
}

:deep(.el-dropdown-menu__item:hover) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  transition: all 0.3s ease;
}

:deep(.el-dropdown-menu__item i) {
  margin-right: 8px;
}

@media screen and (max-width: 768px) {
  .admin-sidebar {
    width: 200px;
  }
  
  .logo h3 {
    font-size: 16px;
  }
  
  .admin-header {
    padding: 0 15px;
  }
  
  .page-title {
    font-size: 16px;
  }
  
  .admin-main {
    padding: 15px;
  }
}
</style>
