<template>
  <div class="register-container">
    <div class="register-background"></div>
    <div class="register-card">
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
      
      <div class="register-header">
        <h2>用户注册</h2>
        <p>请填写以下信息完成注册</p>
      </div>
      
      <el-form :model="registerForm" :rules="rules" ref="registerFormRef" label-width="0">
        <el-form-item prop="username">
          <el-input 
            v-model="registerForm.username" 
            :placeholder="usernamePlaceholder"
            prefix-icon="User"
            size="large"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input 
            v-model="registerForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="Lock"
            size="large"
            show-password
          />
        </el-form-item>
        <el-form-item prop="name">
          <el-input 
            v-model="registerForm.name" 
            placeholder="请输入姓名"
            prefix-icon="Avatar"
            size="large"
          />
        </el-form-item>
        <el-form-item prop="role">
          <el-radio-group v-model="registerForm.role" size="large" @change="handleRoleChange">
            <el-radio-button label="TEACHER">教师</el-radio-button>
            <el-radio-button label="STUDENT">学生</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="classId" v-if="registerForm.role === 'STUDENT'">
          <el-select 
            v-model="registerForm.classId" 
            placeholder="请选择班级"
            size="large"
            style="width: 100%"
          >
            <el-option
              v-for="classItem in classes"
              :key="classItem.id"
              :label="classItem.className"
              :value="classItem.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item class="button-item">
          <el-button type="primary" @click="handleRegister" class="register-btn" size="large">
            注册
          </el-button>
        </el-form-item>
        <div class="action-links">
          <el-link type="primary" @click="$router.push('/login')">
            <el-icon><ArrowLeft /></el-icon>
            返回登录
          </el-link>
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
import { ArrowLeft } from '@element-plus/icons-vue'

export default {
  components: {
    ArrowLeft
  },
  data() {
    return {
      registerForm: {
        username: '',
        password: '',
        name: '',
        role: 'STUDENT',
        classId: null
      },
      rules: {
        username: [
          { required: true, message: '请输入账号', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (this.registerForm.role === 'TEACHER') {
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
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度至少6位', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        role: [
          { required: true, message: '请选择角色', trigger: 'change' }
        ],
        classId: [
          { required: true, message: '请选择班级', trigger: 'change' }
        ]
      },
      classes: [
        { id: 1, className: '2025届01班' },
        { id: 2, className: '2025届02班' },
        { id: 3, className: '2025届03班' }
      ]
    }
  },
  computed: {
    usernamePlaceholder() {
      return this.registerForm.role === 'TEACHER' ? '请输入教师学工号 (20220XX)' : '请输入学生学号 (20250X0X)'
    }
  },
  methods: {
    handleRoleChange() {
      if (this.registerForm.role !== 'STUDENT') {
        this.registerForm.classId = null
      }
    },
    handleRegister() {
      this.$refs.registerFormRef.validate(async (valid) => {
        if (valid) {
          try {
            this.$message.success('注册成功')
            this.$router.push('/login')
          } catch (error) {
            this.$message.error('注册失败，请重试')
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.register-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  overflow: hidden;
}

.register-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  z-index: 0;
}

.register-background::before {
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

.register-card {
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

.register-card:hover {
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

.register-header {
  text-align: center;
  margin-bottom: 35px;
}

.register-header h2 {
  color: white;
  margin-bottom: 8px;
  font-size: 26px;
  font-weight: 600;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.register-header p {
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

.register-btn {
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

.register-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
}

.register-btn:active {
  transform: translateY(0);
}

.action-links {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 25px;
}

.action-links .el-link {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
}

.action-links .el-link:hover {
  color: white;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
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

:deep(.el-select .el-input__wrapper) {
  background: rgba(255, 255, 255, 0.95);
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
  .register-card {
    width: 90%;
    padding: 40px 25px;
  }
  
  .system-name {
    font-size: 24px;
  }
  
  .register-header h2 {
    font-size: 22px;
  }
}
</style>
