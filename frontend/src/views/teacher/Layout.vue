<template>
  <div class="layout-container">
    <el-container style="height: 100vh;">
      <el-aside width="240px" class="aside">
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
          :default-active="activeIndex"
          class="el-menu-vertical-demo"
          @select="handleSelect"
        >
          <el-menu-item index="/teacher/dashboard">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/teacher/dashboard">
            <el-icon><Document /></el-icon>
            <span>成绩管理</span>
          </el-menu-item>
          <el-menu-item index="/teacher/schedule">
            <el-icon><Calendar /></el-icon>
            <span>课程表查询</span>
          </el-menu-item>
          <el-menu-item index="/teacher/notes">
            <el-icon><Document /></el-icon>
            <span>我的笔记</span>
          </el-menu-item>
          <el-menu-item index="/teacher/assignments">
            <el-icon><Notebook /></el-icon>
            <span>作业管理</span>
          </el-menu-item>
          <el-menu-item index="/teacher/resources">
            <el-icon><Folder /></el-icon>
            <span>教学资源</span>
          </el-menu-item>
          <el-menu-item index="/teacher/inbox">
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
        <el-header class="header">
          <div class="header-left">
            <div class="page-title">{{ pageTitle }}</div>
          </div>
          <div class="user-info">
            <el-dropdown>
              <span class="el-dropdown-link">
                <el-avatar :size="42" :src="userInfo.avatar"></el-avatar>
                <div class="user-info-details">
                  <span class="user-name">{{ userInfo.name }}</span>
                  <span class="role" v-if="userInfo.role">{{ userInfo.role === 'TEACHER' ? '教师' : userInfo.role === 'ADMIN' ? '管理员' : '' }}</span>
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
        <el-main class="main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import { House, Collection, Calendar, Document, SwitchButton, ArrowDown, Moon, Setting, Message, Notebook, Folder, User } from '@element-plus/icons-vue'

export default {
  components: {
    House,
    Collection,
    Calendar,
    Document,
    SwitchButton,
    ArrowDown,
    Moon,
    Setting,
    Message,
    Notebook,
    Folder,
    User
  },
  data() {
    return {
      activeIndex: '',
      userInfo: {},
      isDarkMode: false
    }
  },
  computed: {
    pageTitle() {
      const titles = {
        '/teacher/dashboard': '首页',
        '/teacher/schedule': '课程表查询',
        '/teacher/notes': '我的笔记',
        '/teacher/assignments': '作业管理',
        '/teacher/resources': '教学资源',
        '/teacher/inbox': '收件箱'
      }
      return titles[this.activeIndex] || '教师端'
    }
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem('userInfo'))
    this.activeIndex = this.$route.path
    if (this.isDarkMode) {
      this.toggleDarkMode()
    } else {
      document.documentElement.classList.remove('dark')
    }
  },
  watch: {
    $route: {
      handler() {
        this.activeIndex = this.$route.path
      },
      immediate: true
    }
  },
  methods: {
    handleSelect(key) {
      this.$router.push(key)
    },
    handlePersonal() {
      this.$router.push('/teacher/profile')
    },
    handleSettings() {
      this.$message.info('设置功能开发中')
    },
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
      if (this.isDarkMode) {
        document.documentElement.classList.add('dark')
        this.updateDarkModeStyles()
        this.$message.success('已切换到深色模式')
      } else {
        document.documentElement.classList.remove('dark')
        this.removeDarkModeStyles()
        this.$message.success('已切换到浅色模式')
      }
    },
    updateDarkModeStyles() {
    },
    removeDarkModeStyles() {
    },
    handleLogout() {
      localStorage.removeItem('userInfo')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.layout-container {
  width: 100%;
  height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.aside {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  color: white;
  transition: all 0.3s ease;
  min-height: 100vh;
  height: 100vh;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
}

.aside:hover {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
}

.aside:active {
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
}

.el-menu-vertical-demo {
  background-color: transparent !important;
  min-height: 100vh;
  height: 100vh;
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

.header {
  background-color: var(--bg-header);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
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

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.el-dropdown-link {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: var(--text-primary);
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
  margin-right: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.el-avatar:hover {
  transform: scale(1.05);
  transition: all 0.3s ease;
}

.main {
  background-color: var(--bg-secondary);
  padding: 30px;
  transition: all 0.3s ease;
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
  .aside {
    width: 200px;
  }
  
  .logo h3 {
    font-size: 16px;
  }
  
  .header {
    padding: 0 15px;
  }
  
  .page-title {
    font-size: 16px;
  }
  
  .main {
    padding: 15px;
  }
}
</style>
