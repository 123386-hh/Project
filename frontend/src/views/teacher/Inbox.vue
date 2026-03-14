<template>
  <div class="inbox-container">
    <el-card class="inbox-card">
      <template #header>
        <div class="card-header">
          <h2>我的收件箱</h2>
          <el-button type="primary" @click="showSendEmailDialog">发送邮件</el-button>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="全部邮件">
          <el-table :data="emails" style="width: 100%">
            <el-table-column prop="sender" label="发件人" width="150"></el-table-column>
            <el-table-column prop="subject" label="主题" show-overflow-tooltip></el-table-column>
            <el-table-column prop="sendTime" label="发送时间"></el-table-column>
            <el-table-column label="操作">
              <template #default="scope">
                <el-button type="primary" size="small" @click="viewEmail(scope.row)">查看</el-button>
                <el-button type="danger" size="small" @click="deleteEmail(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="未读邮件">
          <el-table :data="unreadEmails" style="width: 100%">
            <el-table-column prop="sender" label="发件人" width="150"></el-table-column>
            <el-table-column prop="subject" label="主题" show-overflow-tooltip></el-table-column>
            <el-table-column prop="sendTime" label="发送时间"></el-table-column>
            <el-table-column label="操作">
              <template #default="scope">
                <el-button type="primary" size="small" @click="viewEmail(scope.row)">查看</el-button>
                <el-button type="danger" size="small" @click="deleteEmail(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    
    <!-- 邮件查看对话框 -->
    <el-dialog
      title="邮件详情"
      v-model="emailDialogVisible"
      width="700px"
    >
      <div class="email-detail">
        <div class="email-header">
          <div class="email-sender">
            <span class="label">发件人：</span>
            <span>{{ currentEmail.sender }}</span>
          </div>
          <div class="email-subject">
            <span class="label">主题：</span>
            <span>{{ currentEmail.subject }}</span>
          </div>
          <div class="email-time">
            <span class="label">发送时间：</span>
            <span>{{ currentEmail.sendTime }}</span>
          </div>
        </div>
        <div class="email-content">
          {{ currentEmail.content }}
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="emailDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 发送邮件对话框 -->
    <el-dialog
      title="发送邮件"
      v-model="sendEmailDialogVisible"
      width="700px"
    >
      <el-form :model="emailForm" :rules="emailRules" ref="emailFormRef">
        <el-form-item label="收件人" prop="recipient">
          <el-select v-model="emailForm.recipient" multiple placeholder="选择收件人">
            <el-option label="全体学生" value="全体学生"></el-option>
            <el-option label="赵六" value="赵六"></el-option>
            <el-option label="钱七" value="钱七"></el-option>
            <el-option label="孙八" value="孙八"></el-option>
            <el-option label="周九" value="周九"></el-option>
            <el-option label="吴十" value="吴十"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="主题" prop="subject">
          <el-input v-model="emailForm.subject"></el-input>
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input
            v-model="emailForm.content"
            type="textarea"
            rows="6"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="sendEmailDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="sendEmail">发送</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: '0',
      emailDialogVisible: false,
      sendEmailDialogVisible: false,
      currentEmail: {},
      emailForm: {
        recipient: [],
        subject: '',
        content: ''
      },
      emailRules: {
        recipient: [
          { required: true, message: '请选择收件人', trigger: 'blur' }
        ],
        subject: [
          { required: true, message: '请输入邮件主题', trigger: 'blur' }
        ],
        content: [
          { required: true, message: '请输入邮件内容', trigger: 'blur' }
        ]
      },
      emails: [
        {
          id: 1,
          sender: '系统通知',
          subject: '新学生注册',
          content: '有新学生注册了您的课程，请及时查看。',
          sendTime: '2026-03-10 10:00',
          read: false
        },
        {
          id: 2,
          sender: '张三老师',
          subject: '教学研讨会通知',
          content: '本周三下午2点将举行教学研讨会，请准时参加。',
          sendTime: '2026-03-09 15:30',
          read: true
        },
        {
          id: 3,
          sender: '赵六',
          subject: '关于作业的问题',
          content: '老师，我对本周的作业有一些疑问，想请教您一下。',
          sendTime: '2026-03-08 16:00',
          read: false
        }
      ]
    }
  },
  computed: {
    unreadEmails() {
      return this.emails.filter(email => !email.read)
    }
  },
  methods: {
    viewEmail(email) {
      // 标记为已读
      email.read = true
      this.currentEmail = email
      this.emailDialogVisible = true
    },
    deleteEmail(id) {
      this.$confirm('确定要删除这封邮件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.emails = this.emails.filter(email => email.id !== id)
        this.$message.success('邮件删除成功')
      }).catch(() => {
        // 取消删除
      })
    },
    showSendEmailDialog() {
      this.emailForm = {
        recipient: [],
        subject: '',
        content: ''
      }
      this.sendEmailDialogVisible = true
    },
    sendEmail() {
      this.$refs.emailFormRef.validate((valid) => {
        if (valid) {
          // 模拟发送邮件
          this.emails.unshift({
            id: this.emails.length + 1,
            sender: '我',
            subject: this.emailForm.subject,
            content: this.emailForm.content,
            sendTime: new Date().toLocaleString(),
            read: true
          })
          this.sendEmailDialogVisible = false
          this.$message.success('邮件发送成功')
        }
      })
    }
  }
}
</script>

<style scoped>
.inbox-container {
  padding: 20px;
}

.inbox-card {
  max-width: 1000px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  margin: 0;
  color: #409eff;
}

.email-detail {
  padding: 20px 0;
}

.email-header {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e4e7ed;
}

.email-sender,
.email-subject,
.email-time {
  margin-bottom: 10px;
}

.label {
  font-weight: bold;
  margin-right: 10px;
}

.email-content {
  line-height: 1.6;
  white-space: pre-wrap;
}
</style>