<template>
  <div class="admin-notes">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>我的笔记</span>
          <el-button type="primary" @click="handleAddNote">
            <el-icon><Plus /></el-icon>
            <span>添加笔记</span>
          </el-button>
        </div>
      </template>
      <div class="notes-list">
        <el-empty v-if="!notes.length" description="暂无笔记" />
        <el-card v-for="note in notes" :key="note.id" class="note-card" shadow="hover">
          <template #header>
            <div class="note-header">
              <span class="note-title">{{ note.title }}</span>
              <div class="note-actions">
                <el-button type="primary" size="small" @click="handleEditNote(note)">
                  <el-icon><Edit /></el-icon>
                  编辑
                </el-button>
                <el-button type="danger" size="small" @click="handleDeleteNote(note.id)">
                  <el-icon><Delete /></el-icon>
                  删除
                </el-button>
              </div>
            </div>
          </template>
          <div class="note-content">{{ note.content }}</div>
          <div class="note-footer">
            <span class="note-date">{{ note.createdAt }}</span>
          </div>
        </el-card>
      </div>
    </el-card>

    <!-- 添加/编辑笔记对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="noteForm" :rules="rules" ref="noteFormRef">
        <el-form-item label="标题" prop="title">
          <el-input v-model="noteForm.title" placeholder="请输入笔记标题" />
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input v-model="noteForm.content" type="textarea" :rows="4" placeholder="请输入笔记内容" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessageBox, ElMessage } from 'element-plus'

export default {
  name: 'AdminNotes',
  components: {
    Plus,
    Edit,
    Delete
  },
  setup() {
    const notes = ref([
      {
        id: 1,
        title: '系统管理笔记',
        content: '管理员需要定期检查系统运行状态，确保所有功能正常。',
        createdAt: '2026-03-01 12:00:00'
      },
      {
        id: 2,
        title: '用户管理',
        content: '新用户注册后需要及时审核，确保信息的准确性。',
        createdAt: '2026-03-02 12:00:00'
      },
      {
        id: 3,
        title: '系统维护计划',
        content: '每周一进行系统备份，每月进行一次系统更新和安全检查。',
        createdAt: '2026-03-03 10:00:00'
      },
      {
        id: 4,
        title: '用户权限管理',
        content: '根据用户角色分配相应的权限，确保系统安全。',
        createdAt: '2026-03-04 14:00:00'
      },
      {
        id: 5,
        title: '数据备份策略',
        content: '采用增量备份和全量备份相结合的方式，确保数据安全。',
        createdAt: '2026-03-05 09:00:00'
      },
      {
        id: 6,
        title: '系统性能优化',
        content: '定期清理系统缓存，优化数据库查询，提高系统响应速度。',
        createdAt: '2026-03-06 11:00:00'
      },
      {
        id: 7,
        title: '安全管理措施',
        content: '加强系统安全防护，定期更新安全补丁，防止恶意攻击。',
        createdAt: '2026-03-07 15:00:00'
      },
      {
        id: 8,
        title: '用户反馈处理',
        content: '及时处理用户反馈的问题，不断改进系统功能。',
        createdAt: '2026-03-08 10:00:00'
      },
      {
        id: 9,
        title: '系统升级计划',
        content: '计划在本月底进行系统升级，新增功能包括课程表管理和成绩分析。',
        createdAt: '2026-03-09 14:00:00'
      },
      {
        id: 10,
        title: '管理员培训计划',
        content: '为新管理员提供系统操作培训，确保其能够熟练使用系统。',
        createdAt: '2026-03-10 09:00:00'
      }
    ])
    const dialogVisible = ref(false)
    const dialogTitle = ref('添加笔记')
    const noteForm = reactive({
      id: null,
      title: '',
      content: ''
    })
    const rules = {
      title: [{ required: true, message: '请输入笔记标题', trigger: 'blur' }],
      content: [{ required: true, message: '请输入笔记内容', trigger: 'blur' }]
    }
    const noteFormRef = ref(null)

    const handleAddNote = () => {
      dialogTitle.value = '添加笔记'
      Object.assign(noteForm, {
        id: null,
        title: '',
        content: ''
      })
      dialogVisible.value = true
    }

    const handleEditNote = (note) => {
      dialogTitle.value = '编辑笔记'
      Object.assign(noteForm, note)
      dialogVisible.value = true
    }

    const handleDeleteNote = (id) => {
      ElMessageBox.confirm('确定要删除这个笔记吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里应该调用API删除笔记
        ElMessage.success('删除成功')
      }).catch(() => {
        // 取消删除
      })
    }

    const handleSubmit = () => {
      noteFormRef.value.validate((valid) => {
        if (valid) {
          // 这里应该调用API保存笔记
          ElMessage.success('保存成功')
          dialogVisible.value = false
        }
      })
    }

    return {
      notes,
      dialogVisible,
      dialogTitle,
      noteForm,
      rules,
      noteFormRef,
      handleAddNote,
      handleEditNote,
      handleDeleteNote,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.admin-notes {
  padding: 20px 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notes-list {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.note-card {
  margin-bottom: 20px;
}

.note-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.note-title {
  font-weight: bold;
  font-size: 16px;
}

.note-content {
  margin: 10px 0;
  line-height: 1.5;
}

.note-footer {
  margin-top: 10px;
  font-size: 12px;
  color: #909399;
  text-align: right;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>