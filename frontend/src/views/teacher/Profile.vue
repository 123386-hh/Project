<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <div class="profile-header">
        <div class="avatar-section">
          <div class="avatar-wrapper">
            <el-avatar :size="120" :src="userInfo.avatar" class="avatar"></el-avatar>
            <el-button type="primary" size="small" class="upload-btn" @click="handleAvatarUpload">
              <el-icon><Camera /></el-icon>
              更换头像
            </el-button>
            <input type="file" ref="avatarInput" @change="handleAvatarChange" accept="image/*" style="display: none">
          </div>
        </div>
        <div class="info-section">
          <h2 class="user-name">{{ userInfo.name }}</h2>
          <p class="user-role">教师</p>
          <p class="user-dept" v-if="userInfo.department">{{ userInfo.department }}</p>
        </div>
      </div>

      <el-divider />

      <el-form :model="profileForm" :rules="rules" ref="profileFormRef" label-width="100px" class="profile-form">
        <el-form-item label="工号">
          <el-input v-model="userInfo.username" disabled></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="profileForm.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="profileForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="职称" prop="title">
          <el-select v-model="profileForm.title" placeholder="请选择职称" style="width: 100%">
            <el-option label="助教" value="助教"></el-option>
            <el-option label="讲师" value="讲师"></el-option>
            <el-option label="副教授" value="副教授"></el-option>
            <el-option label="教授" value="教授"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属院系" prop="department">
          <el-input v-model="profileForm.department" placeholder="请输入所属院系"></el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="profileForm.phone" placeholder="请输入手机号"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="profileForm.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>
        <el-form-item label="个人简介" prop="bio">
          <el-input 
            v-model="profileForm.bio" 
            type="textarea" 
            :rows="4"
            placeholder="请输入个人简介"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave" :loading="saving">保存修改</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="stats-card">
      <template #header>
        <div class="card-header">
          <span>教学统计</span>
        </div>
      </template>
      <el-row :gutter="20">
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">{{ stats.totalCourses }}</div>
            <div class="stat-label">授课课程</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">{{ stats.totalStudents }}</div>
            <div class="stat-label">授课学生</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">{{ stats.totalAssignments }}</div>
            <div class="stat-label">发布作业</div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script>
import { Camera } from '@element-plus/icons-vue'

export default {
  components: {
    Camera
  },
  data() {
    return {
      userInfo: {},
      profileForm: {
        name: '',
        gender: '男',
        title: '讲师',
        department: '',
        phone: '',
        email: '',
        bio: ''
      },
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        phone: [
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ],
        email: [
          { type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
        ]
      },
      saving: false,
      stats: {
        totalCourses: 5,
        totalStudents: 120,
        totalAssignments: 24
      }
    }
  },
  mounted() {
    this.loadUserInfo()
  },
  methods: {
    loadUserInfo() {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'))
      this.userInfo = userInfo
      this.profileForm.name = userInfo.name || ''
      this.profileForm.gender = userInfo.gender || '男'
      this.profileForm.title = userInfo.title || '讲师'
      this.profileForm.department = userInfo.department || ''
      this.profileForm.phone = userInfo.phone || ''
      this.profileForm.email = userInfo.email || ''
      this.profileForm.bio = userInfo.bio || ''
    },
    handleAvatarUpload() {
      this.$refs.avatarInput.click()
    },
    handleAvatarChange(event) {
      const file = event.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          this.userInfo.avatar = e.target.result
          this.$message.success('头像更新成功')
          this.updateUserInfo()
        }
        reader.readAsDataURL(file)
      }
    },
    handleSave() {
      this.$refs.profileFormRef.validate((valid) => {
        if (valid) {
          this.saving = true
          setTimeout(() => {
            this.userInfo.name = this.profileForm.name
            this.userInfo.gender = this.profileForm.gender
            this.userInfo.title = this.profileForm.title
            this.userInfo.department = this.profileForm.department
            this.userInfo.phone = this.profileForm.phone
            this.userInfo.email = this.profileForm.email
            this.userInfo.bio = this.profileForm.bio
            this.updateUserInfo()
            this.saving = false
            this.$message.success('保存成功')
          }, 500)
        }
      })
    },
    handleCancel() {
      this.loadUserInfo()
      this.$message.info('已取消修改')
    },
    updateUserInfo() {
      localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
    }
  }
}
</script>

<style scoped>
.profile-container {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.profile-card {
  margin-bottom: 20px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 40px;
  padding: 20px 0;
}

.avatar-section {
  flex-shrink: 0;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
}

.avatar {
  border: 4px solid var(--el-color-primary);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.upload-btn {
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 12px;
}

.info-section {
  flex: 1;
}

.user-name {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.user-role {
  font-size: 16px;
  color: var(--text-secondary);
  margin: 0 0 4px 0;
}

.user-dept {
  font-size: 14px;
  color: var(--text-tertiary);
  margin: 0;
}

.profile-form {
  padding: 20px 0;
}

.stats-card {
  margin-bottom: 20px;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.stat-item {
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

@media screen and (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }

  .info-section {
    text-align: center;
  }
}
</style>
