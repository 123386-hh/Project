<template>
  <div class="inbox-container">
    <el-card class="inbox-card">
      <template #header>
        <div class="card-header">
          <h2>我的收件箱</h2>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="全部邮件">
          <el-table :data="emails" style="width: 100%">
            <el-table-column prop="sender" label="发件人" width="180">
              <template #default="scope">
                <span :class="{ 'warning-sender': scope.row.isWarning }">{{ scope.row.sender }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="subject" label="主题" min-width="300" show-overflow-tooltip>
              <template #default="scope">
                <span :class="{ 'warning-subject': scope.row.isWarning }">{{ scope.row.subject }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="sendTime" label="发送时间" width="160"></el-table-column>
            <el-table-column label="操作" width="160">
              <template #default="scope">
                <el-button type="primary" size="small" @click="viewEmail(scope.row)">查看</el-button>
                <el-button type="danger" size="small" @click="deleteEmail(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="未读邮件">
          <el-table :data="unreadEmails" style="width: 100%">
            <el-table-column prop="sender" label="发件人" width="180">
              <template #default="scope">
                <span :class="{ 'warning-sender': scope.row.isWarning }">{{ scope.row.sender }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="subject" label="主题" min-width="300" show-overflow-tooltip>
              <template #default="scope">
                <span :class="{ 'warning-subject': scope.row.isWarning }">{{ scope.row.subject }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="sendTime" label="发送时间" width="160"></el-table-column>
            <el-table-column label="操作" width="160">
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
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: '0',
      emailDialogVisible: false,
      currentEmail: {},
      emails: [
        {
          id: 1,
          sender: '李四老师',
          subject: '大学物理成绩不合格提醒',
          content: '你本学期大学物理科目成绩不合格，需要补考，补考不通过就需要重修，补考合格后成绩登记为60分。',
          sendTime: '2026-03-13 10:00',
          read: false,
          isWarning: true
        },
        {
          id: 2,
          sender: '李明老师',
          subject: '高等数学作业布置',
          content: '同学们，本周高等数学的作业已经布置，请大家按时完成。作业内容是课本第一章的习题1-5题，截止时间是本周五晚上12点。',
          sendTime: '2026-03-10 09:00',
          read: false
        },
        {
          id: 3,
          sender: '王二老师',
          subject: '大学英语考试通知',
          content: '各位同学，大学英语期中考试将在下周进行，请大家做好准备。考试范围是课本第一至第三章的内容，题型包括听力、阅读、写作等。',
          sendTime: '2026-03-09 14:30',
          read: true
        },
        {
          id: 4,
          sender: '系统通知',
          subject: '账号安全提醒',
          content: '您的账号最近在新设备上登录，请确认是否是您本人操作。如果不是，请及时修改密码。',
          sendTime: '2026-03-08 10:00',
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
    }
  }
}
</script>

<style scoped>
.inbox-container {
  padding: 20px;
  width: 100%;
  min-height: calc(100vh - 120px);
}

.inbox-card {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  min-height: 600px;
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

.warning-sender {
  color: #f56c6c;
  font-weight: bold;
}

.warning-subject {
  color: #f56c6c;
  font-weight: bold;
}
</style>