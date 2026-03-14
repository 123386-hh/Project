<template>
  <div class="login-container">
    <div class="login-background"></div>
    <div class="login-card">
      <div class="logo-section">
        <div class="logo-icon">
          <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
            <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" fill="currentColor"/>
            <path d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372 372-166.6 372-372-166.6-372-372-372zm0 680c-170 0-308-138-308-308s138-308 308-308 308 138 308 308-138 308-308 308z" fill="currentColor"/>
            <path d="M720 304a32 32 0 0 0-32-32H336a32 32 0 0 0-32 32v416a32 32 0 0 0 32 32h352a32 32 0 0 0 32-32V304zm-32 416H368V336h320v384z" fill="currentColor"/>
            <path d="M400 400h224v32H400v-32zm0 80h224v32H400v-32zm0 80h224v32H400v-32z" fill="currentColor"/>
          </svg>
        </div>
        <h1 class="system-name">学生成绩管理系统</h1>
        <p class="system-subtitle">Student Grade Management System</p>
      </div>
      
      <div class="login-header">
        <h2>欢迎登录</h2>
        <p>请输入您的账号和密码</p>
      </div>
      
      <el-form :model="loginForm" :rules="rules" ref="loginFormRef" label-width="0">
        <el-form-item prop="username">
          <el-input 
            v-model="loginForm.username" 
            :placeholder="usernamePlaceholder"
            prefix-icon="User"
            size="large"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
        <el-form-item prop="role">
          <el-radio-group v-model="loginForm.role" size="large">
            <el-radio-button label="TEACHER">教师</el-radio-button>
            <el-radio-button label="STUDENT">学生</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item class="button-item">
          <el-button type="primary" @click="handleLogin" class="login-btn" size="large">
            登录
          </el-button>
        </el-form-item>
        <div class="action-links">
          <el-link type="primary" @click="handleForgotPassword">忘记密码？</el-link>
          <span class="divider">|</span>
          <el-link type="primary" @click="$router.push('/register')">注册账号</el-link>
        </div>
      </el-form>
    </div>
    
    <div class="footer">
      <p>&copy; 2025 学生成绩管理系统 版权所有</p>
      <p>技术支持：校园信息化中心</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      loginForm: {
        username: '',
        password: '',
        role: 'STUDENT'
      },
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (this.loginForm.role === 'TEACHER') {
                if (!/^20220\d{2}$/.test(value)) {
                  callback(new Error('教师账号格式应为：20220XX'))
                } else {
                  callback()
                }
              } else {
                if (!/^20250\d{3}$/.test(value)) {
                  callback(new Error('学生账号格式应为：20250X0X'))
                } else {
                  callback()
                }
              }
            },
            trigger: 'blur'
          }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        role: [
          { required: true, message: '请选择角色', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    usernamePlaceholder() {
      return this.loginForm.role === 'TEACHER' ? '请输入教师学工号 (20220XX)' : '请输入学生学号 (20250X0X)'
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginFormRef.validate((valid) => {
        if (valid) {
          try {
            let role = this.loginForm.role
            const getAvatar = (name, role) => {
              if (role === 'STUDENT') {
                const maleNames = ['李明', '王二', '张三', '李四', '王五', '赵六', '孙八', '周九', '吴十', '郑一']
                const femaleNames = ['钱七', '周八', '吴九', '郑十', '王芳', '李娜', '张静', '刘芳', '陈静', '杨芳']
                
                let gender = 'male'
                if (femaleNames.includes(name)) {
                  gender = 'female'
                } else if (maleNames.includes(name)) {
                  gender = 'male'
                } else {
                  gender = Math.random() > 0.5 ? 'male' : 'female'
                }
                
                return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20${gender}%20avatar%20for%20student&image_size=square`
              } else {
                return 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20avatar%20portrait&image_size=square'
              }
            }
            
            let userInfo = {
              id: 1,
              username: this.loginForm.username,
              name: '用户',
              role: role,
              avatar: getAvatar('用户', role)
            }
            
            const teachers = {
              '2022001': { name: '管理员', courses: ['高等数学', '大学物理'], classes: ['2025届01班', '2025届02班'] },
              '2022002': { name: '李明', courses: ['高等数学', '线性代数'], classes: ['2025届01班'] },
              '2022003': { name: '王二', courses: ['大学英语', '英语口语'], classes: ['2025届01班', '2025届02班'] },
              '2022004': { name: '张三', courses: ['计算机基础', '编程入门'], classes: ['2025届02班'] },
              '2022005': { name: '李四', courses: ['大学物理', '物理实验'], classes: ['2025届01班'] }
            }
            
            const students = {
              '20250101': { name: '赵六', class: '2025届01班' },
              '20250102': { name: '钱七', class: '2025届01班' },
              '20250103': { name: '孙八', class: '2025届01班' },
              '20250201': { name: '周九', class: '2025届02班' },
              '20250202': { name: '吴十', class: '2025届02班' }
            }
            
            if (this.loginForm.username === '2022001') {
              userInfo.role = 'ADMIN'
              userInfo.name = teachers['2022001'].name
              userInfo.avatar = getAvatar(userInfo.name, userInfo.role)
            } else if (role === 'TEACHER') {
              if (teachers[this.loginForm.username]) {
                userInfo.name = teachers[this.loginForm.username].name
                userInfo.courses = teachers[this.loginForm.username].courses
                userInfo.classes = teachers[this.loginForm.username].classes
                userInfo.avatar = getAvatar(userInfo.name, userInfo.role)
              } else {
                userInfo.name = '教师'
                userInfo.avatar = getAvatar(userInfo.name, userInfo.role)
              }
            } else if (role === 'STUDENT') {
              if (students[this.loginForm.username]) {
                userInfo.name = students[this.loginForm.username].name
                userInfo.class = students[this.loginForm.username].class
                userInfo.avatar = getAvatar(userInfo.name, userInfo.role)
              } else {
                userInfo.name = '学生'
                userInfo.avatar = getAvatar(userInfo.name, userInfo.role)
              }
            }
            
            localStorage.setItem('userInfo', JSON.stringify(userInfo))
            
            if (userInfo.role === 'ADMIN') {
              this.$router.push('/admin/dashboard')
            } else if (userInfo.role === 'TEACHER') {
              this.$router.push('/teacher/dashboard')
            } else if (userInfo.role === 'STUDENT') {
              this.$router.push('/student/dashboard')
            }
          } catch (error) {
            console.error('登录失败:', error)
            this.$message.error('登录失败，请重试')
          }
        }
      })
    },
    handleForgotPassword() {
      this.$message.info('请联系管理员重置密码')
    }
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  overflow: hidden;
}

.login-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  z-index: 0;
}

.login-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 30%);
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

.login-card {
  position: relative;
  width: 480px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 50px 40px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.18);
  z-index: 1;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  animation: slideUp 0.6s ease-out;
}

.login-card:hover {
  transform: translateY(-10px);
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.logo-section {
  text-align: center;
  margin-bottom: 40px;
}

.logo-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

.logo-icon svg {
  width: 50px;
  height: 50px;
  color: white;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.system-name {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  letter-spacing: 1px;
}

.system-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 300;
  letter-spacing: 0.5px;
}

.login-header {
  text-align: center;
  margin-bottom: 35px;
}

.login-header h2 {
  color: white;
  margin-bottom: 8px;
  font-size: 26px;
  font-weight: 600;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.login-header p {
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  font-weight: 300;
}

.button-item {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  margin-bottom: 0;
}

.login-btn {
  width: 100%;
  height: 50px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.login-btn:active {
  transform: translateY(0);
}

.action-links {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 25px;
  gap: 15px;
}

.action-links .el-link {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  transition: all 0.3s ease;
}

.action-links .el-link:hover {
  color: white;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
}

.divider {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

.footer {
  position: absolute;
  bottom: 20px;
  left: 0;
  width: 100%;
  text-align: center;
  z-index: 1;
}

.footer p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  margin: 5px 0;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

:deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  background: white;
  border-color: rgba(102, 126, 234, 0.6);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

:deep(.el-input__wrapper.is-focus) {
  background: white;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15), 0 6px 20px rgba(0, 0, 0, 0.15);
}

:deep(.el-input__inner) {
  color: #333;
  font-size: 15px;
  font-weight: 500;
}

:deep(.el-input__inner::placeholder) {
  color: #999 !important;
  font-weight: 400;
}

:deep(.el-input__prefix-inner) {
  color: #667eea;
}

:deep(.el-radio-button__inner) {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  transition: all 0.3s ease;
}

:deep(.el-radio-button__inner:hover) {
  background: rgba(255, 255, 255, 0.3);
}

:deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  box-shadow: 0 2px 10px rgba(102, 126, 234, 0.4);
}

:deep(.el-form-item__error) {
  color: #ff6b6b;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.95);
  padding: 4px 8px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

@media screen and (max-width: 768px) {
  .login-card {
    width: 90%;
    padding: 40px 25px;
  }
  
  .system-name {
    font-size: 24px;
  }
  
  .login-header h2 {
    font-size: 22px;
  }
}
</style>
