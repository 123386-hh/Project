<template>
  <div class="admin-inbox">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>收件箱</span>
          <el-button type="primary" @click="handleCompose">
            <el-icon><Edit /></el-icon>
            <span>撰写消息</span>
          </el-button>
        </div>
      </template>
      <div class="inbox-filter">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-input v-model="searchQuery" placeholder="搜索消息" clearable>
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-select v-model="filterType" placeholder="消息类型" clearable>
              <el-option label="所有消息" value="" />
              <el-option label="系统消息" value="system" />
              <el-option label="用户消息" value="user" />
            </el-select>
          </el-col>
          <el-col :span="4">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </el-col>
        </el-row>
      </div>
      <div class="messages-list">
        <el-empty v-if="!messages.length" description="暂无消息" />
        <el-table :data="messages" style="width: 100%">
          <el-table-column prop="subject" label="主题" />
          <el-table-column prop="sender" label="发送者" width="150" />
          <el-table-column prop="createdAt" label="发送时间" width="180" />
          <el-table-column label="操作" width="120">
            <template #default="scope">
              <el-button type="primary" size="small" @click="handleViewMessage(scope.row)">
                <el-icon><View /></el-icon>
                查看
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-card>

    <!-- 查看消息对话框 -->
    <el-dialog
      v-model="messageDialogVisible"
      title="消息详情"
      width="500px"
    >
      <div class="message-detail">
        <div class="message-subject">{{ currentMessage.subject }}</div>
        <div class="message-meta">
          <span>发送者: {{ currentMessage.sender }}</span>
          <span>发送时间: {{ currentMessage.createdAt }}</span>
        </div>
        <div class="message-content">{{ currentMessage.content }}</div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="messageDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 撰写消息对话框 -->
    <el-dialog
      v-model="composeDialogVisible"
      title="撰写消息"
      width="500px"
    >
      <el-form :model="composeForm" :rules="composeRules" ref="composeFormRef">
        <el-form-item label="接收者" prop="receiver">
          <el-input v-model="composeForm.receiver" placeholder="请输入接收者" />
        </el-form-item>
        <el-form-item label="主题" prop="subject">
          <el-input v-model="composeForm.subject" placeholder="请输入消息主题" />
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input v-model="composeForm.content" type="textarea" :rows="4" placeholder="请输入消息内容" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="composeDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSendMessage">发送</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { Edit, Search, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

export default {
  name: 'AdminInbox',
  components: {
    Edit,
    Search,
    View
  },
  setup() {
    const messages = ref([
      {
        id: 1,
        subject: '系统通知',
        sender: '系统',
        content: '您的账户已成功登录，如非本人操作，请及时修改密码。',
        createdAt: '2024-01-01 12:00:00',
        type: 'system'
      },
      {
        id: 2,
        subject: '用户注册申请',
        sender: '系统',
        content: '有新用户申请注册，需要您的审核。',
        createdAt: '2024-01-02 12:00:00',
        type: 'system'
      }
    ])
    const searchQuery = ref('')
    const filterType = ref('')
    const messageDialogVisible = ref(false)
    const composeDialogVisible = ref(false)
    const currentMessage = reactive({
      subject: '',
      sender: '',
      content: '',
      createdAt: ''
    })
    const composeForm = reactive({
      receiver: '',
      subject: '',
      content: ''
    })
    const composeRules = {
      receiver: [{ required: true, message: '请输入接收者', trigger: 'blur' }],
      subject: [{ required: true, message: '请输入消息主题', trigger: 'blur' }],
      content: [{ required: true, message: '请输入消息内容', trigger: 'blur' }]
    }
    const composeFormRef = ref(null)

    const handleCompose = () => {
      Object.assign(composeForm, {
        receiver: '',
        subject: '',
        content: ''
      })
      composeDialogVisible.value = true
    }

    const handleViewMessage = (message) => {
      Object.assign(currentMessage, message)
      messageDialogVisible.value = true
    }

    const handleSearch = () => {
      // 这里应该调用API搜索消息
      console.log('搜索消息', searchQuery.value, filterType.value)
    }

    const handleSendMessage = () => {
      composeFormRef.value.validate((valid) => {
        if (valid) {
          // 这里应该调用API发送消息
          ElMessage.success('发送成功')
          composeDialogVisible.value = false
        }
      })
    }

    return {
      messages,
      searchQuery,
      filterType,
      messageDialogVisible,
      composeDialogVisible,
      currentMessage,
      composeForm,
      composeRules,
      composeFormRef,
      handleCompose,
      handleViewMessage,
      handleSearch,
      handleSendMessage
    }
  }
}
</script>

<style scoped>
.admin-inbox {
  padding: 20px 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.inbox-filter {
  margin-bottom: 20px;
}

.messages-list {
  margin-top: 20px;
}

.message-detail {
  padding: 20px 0;
}

.message-subject {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
}

.message-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-size: 14px;
  color: #909399;
}

.message-content {
  line-height: 1.5;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>