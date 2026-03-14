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
          <el-menu-item index="/student/dashboard">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/student/scores">
            <el-icon><Document /></el-icon>
            <span>成绩查询</span>
          </el-menu-item>
          <el-menu-item index="/student/schedule">
            <el-icon><Calendar /></el-icon>
            <span>课程表查询</span>
          </el-menu-item>
          <el-menu-item index="/student/notes">
            <el-icon><Document /></el-icon>
            <span>我的笔记</span>
          </el-menu-item>
          <el-menu-item index="/student/inbox">
            <el-icon><Message /></el-icon>
            <div class="inbox-container">
              <span>收件箱</span>
              <span v-if="unreadCount > 0" class="custom-badge">{{ unreadCount }}</span>
            </div>
          </el-menu-item>
          <el-menu-item index="/student/courses">
            <el-icon><Collection /></el-icon>
            <span>课程选修</span>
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
                  <span class="user-class" v-if="userInfo.class">{{ userInfo.class }}</span>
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
import { House, Document, Calendar, SwitchButton, ArrowDown, Moon, Setting, Collection, Message, User } from '@element-plus/icons-vue'

export default {
  components: {
    House,
    Document,
    Calendar,
    SwitchButton,
    ArrowDown,
    Moon,
    Setting,
    Collection,
    Message,
    User
  },
  data() {
    return {
      activeIndex: '',
      userInfo: {},
      isDarkMode: true,
      unreadCount: 1,
      isDragging: false,
      dragOffset: { x: 0, y: 0 },
      originalPosition: { x: 0, y: 0 }
    }
  },
  computed: {
    pageTitle() {
      const titles = {
        '/student/dashboard': '首页',
        '/student/scores': '成绩查询',
        '/student/schedule': '课程表查询',
        '/student/notes': '我的笔记',
        '/student/inbox': '收件箱',
        '/student/courses': '课程选修'
      }
      return titles[this.activeIndex] || '学生端'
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
      this.$router.push('/student/profile')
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
    },
    initBadgeDrag() {
      this.$nextTick(() => {
        const badge = document.querySelector('.custom-badge')
        if (!badge) return

        let longPressTimer
        let isLongPress = false
        let startX, startY

        const startDrag = (e) => {
          isLongPress = false
          const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX
          const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY
          startX = clientX
          startY = clientY

          longPressTimer = setTimeout(() => {
            isLongPress = true
            this.isDragging = true
            const rect = badge.getBoundingClientRect()
            // 计算鼠标相对于图标中心的偏移
            this.dragOffset = {
              x: rect.width / 2,
              y: rect.height / 2
            }
            // 保存原始位置（相对于视口）
            this.originalPosition = {
              x: rect.left,
              y: rect.top
            }
            badge.classList.add('dragging')
            badge.style.position = 'fixed'
            // 图标中心跟随鼠标
            badge.style.left = (clientX - this.dragOffset.x) + 'px'
            badge.style.top = (clientY - this.dragOffset.y) + 'px'
            badge.style.transition = 'none'
          }, 150)
        }

        const moveDrag = (e) => {
          if (!this.isDragging) {
            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX
            const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY
            if (Math.abs(clientX - startX) > 5 || Math.abs(clientY - startY) > 5) {
              clearTimeout(longPressTimer)
            }
            return
          }
          e.preventDefault()
          e.stopPropagation()
          const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX
          const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY
          
          // 使用 requestAnimationFrame 优化性能
          requestAnimationFrame(() => {
            // 图标中心跟随鼠标
            let newX = clientX - this.dragOffset.x
            let newY = clientY - this.dragOffset.y
            
            // 计算与原始位置的距离，限制最大拖动距离为300px
            const dx = newX - this.originalPosition.x
            const dy = newY - this.originalPosition.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            const maxDistance = 300
            
            if (distance > maxDistance) {
              const ratio = maxDistance / distance
              newX = this.originalPosition.x + dx * ratio
              newY = this.originalPosition.y + dy * ratio
            }
            
            badge.style.left = newX + 'px'
            badge.style.top = newY + 'px'
          })
        }

        const endDrag = (e) => {
          clearTimeout(longPressTimer)
          if (this.isDragging) {
            this.isDragging = false
            badge.classList.remove('dragging')
            badge.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
            badge.style.left = this.originalPosition.x + 'px'
            badge.style.top = this.originalPosition.y + 'px'
            
            setTimeout(() => {
              badge.style.position = ''
              badge.style.left = ''
              badge.style.top = ''
              badge.style.transition = ''
            }, 400)
          }
        }

        badge.addEventListener('mousedown', startDrag)
        badge.addEventListener('touchstart', startDrag, { passive: true })
        document.addEventListener('mousemove', moveDrag)
        document.addEventListener('touchmove', moveDrag, { passive: false })
        document.addEventListener('mouseup', endDrag)
        document.addEventListener('touchend', endDrag)

        this.$once('hook:beforeDestroy', () => {
          badge.removeEventListener('mousedown', startDrag)
          badge.removeEventListener('touchstart', startDrag)
          document.removeEventListener('mousemove', moveDrag)
          document.removeEventListener('touchmove', moveDrag)
          document.removeEventListener('mouseup', endDrag)
          document.removeEventListener('touchend', endDrag)
        })
      })
    }
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem('userInfo'))
    this.activeIndex = this.$route.path
    if (!this.isDarkMode) {
      this.toggleDarkMode()
    } else {
      document.documentElement.classList.add('dark')
    }
    this.initBadgeDrag()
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

.user-class {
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

.inbox-container {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  padding: 4px 0;
}

.custom-badge {
  background: linear-gradient(145deg, #ff6b6b 0%, #ee5a5a 50%, #dc4545 100%);
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 0;
  border-radius: 50%;
  line-height: 22px;
  width: 22px;
  height: 22px;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 4px 8px rgba(220, 69, 69, 0.4),
    0 2px 4px rgba(220, 69, 69, 0.3),
    inset 0 1px 1px rgba(255, 255, 255, 0.3),
    inset 0 -1px 1px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  cursor: grab;
  user-select: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  pointer-events: auto;
}

.custom-badge::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 100%);
  border-radius: 50% 50% 0 0;
  pointer-events: none;
}

.custom-badge:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow:
    0 6px 12px rgba(220, 69, 69, 0.5),
    0 3px 6px rgba(220, 69, 69, 0.4),
    inset 0 1px 1px rgba(255, 255, 255, 0.3),
    inset 0 -1px 1px rgba(0, 0, 0, 0.1);
}

.custom-badge:active {
  cursor: grabbing;
  transform: scale(0.95);
  box-shadow:
    0 2px 4px rgba(220, 69, 69, 0.3),
    inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

.custom-badge.dragging {
  position: fixed !important;
  z-index: 99999;
  pointer-events: none;
  transform: scale(1.15);
  box-shadow:
    0 12px 30px rgba(220, 69, 69, 0.7),
    0 6px 15px rgba(220, 69, 69, 0.5),
    inset 0 1px 1px rgba(255, 255, 255, 0.4);
}

:deep(.el-dropdown-menu__item) {
  padding: 10px 20px;
  transition: all 0.3s ease;
}

:deep(.el-menu--vertical .el-menu-item) {
  overflow: visible !important;
}

:deep(.el-menu--vertical .el-sub-menu__title) {
  overflow: visible !important;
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
