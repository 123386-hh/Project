<template>
  <div class="admin-scores">
    <el-card shadow="hover" class="scores-card">
      <template #header>
        <div class="card-header">
          <span>成绩管理</span>
          <el-button type="primary" @click="handleAddScore">
            <el-icon><Plus /></el-icon>
            <span>添加成绩</span>
          </el-button>
        </div>
      </template>
      <div class="scores-filter">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-input v-model="searchQuery" placeholder="搜索学生或课程" clearable>
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </el-col>
        </el-row>
      </div>
      <div class="scores-table">
        <el-table :data="scores" style="width: 100%">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="studentId" label="学生ID" width="100" />
          <el-table-column prop="courseId" label="课程ID" width="100" />
          <el-table-column prop="score" label="成绩" width="100" />
          <el-table-column prop="createdAt" label="创建时间" width="180" />
          <el-table-column label="操作" width="180">
            <template #default="scope">
              <el-button type="primary" size="small" @click="handleEditScore(scope.row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="handleDeleteScore(scope.row.id)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="scores-pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑成绩对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="scoreForm" :rules="rules" ref="scoreFormRef">
        <el-form-item label="学生ID" prop="studentId">
          <el-input v-model="scoreForm.studentId" type="number" placeholder="请输入学生ID" />
        </el-form-item>
        <el-form-item label="课程ID" prop="courseId">
          <el-input v-model="scoreForm.courseId" type="number" placeholder="请输入课程ID" />
        </el-form-item>
        <el-form-item label="成绩" prop="score">
          <el-input v-model="scoreForm.score" type="number" placeholder="请输入成绩" />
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
import { Plus, Search, Edit, Delete } from '@element-plus/icons-vue'

export default {
  name: 'AdminScores',
  components: {
    Plus,
    Search,
    Edit,
    Delete
  },
  setup() {
    const scores = ref([
      { id: 1, studentId: 3, courseId: 1, score: 90, createdAt: '2024-01-01 12:00:00' },
      { id: 2, studentId: 3, courseId: 2, score: 85, createdAt: '2024-01-02 12:00:00' },
      { id: 3, studentId: 3, courseId: 3, score: 95, createdAt: '2024-01-03 12:00:00' }
    ])
    const total = ref(500)
    const currentPage = ref(1)
    const pageSize = ref(10)
    const searchQuery = ref('')
    const dialogVisible = ref(false)
    const dialogTitle = ref('添加成绩')
    const scoreForm = reactive({
      id: null,
      studentId: null,
      courseId: null,
      score: 0
    })
    const rules = {
      studentId: [{ required: true, message: '请输入学生ID', trigger: 'blur' }],
      courseId: [{ required: true, message: '请输入课程ID', trigger: 'blur' }],
      score: [{ required: true, message: '请输入成绩', trigger: 'blur' }]
    }
    const scoreFormRef = ref(null)

    const handleAddScore = () => {
      dialogTitle.value = '添加成绩'
      Object.assign(scoreForm, {
        id: null,
        studentId: null,
        courseId: null,
        score: 0
      })
      dialogVisible.value = true
    }

    const handleEditScore = (score) => {
      dialogTitle.value = '编辑成绩'
      Object.assign(scoreForm, score)
      dialogVisible.value = true
    }

    const handleDeleteScore = (id) => {
      ElMessageBox.confirm('确定要删除这个成绩吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里应该调用API删除成绩
        ElMessage.success('删除成功')
      }).catch(() => {
        // 取消删除
      })
    }

    const handleSearch = () => {
      // 这里应该调用API搜索成绩
      console.log('搜索成绩', searchQuery.value)
    }

    const handleSizeChange = (size) => {
      pageSize.value = size
      // 这里应该调用API获取数据
    }

    const handleCurrentChange = (current) => {
      currentPage.value = current
      // 这里应该调用API获取数据
    }

    const handleSubmit = () => {
      scoreFormRef.value.validate((valid) => {
        if (valid) {
          // 这里应该调用API保存成绩
          ElMessage.success('保存成功')
          dialogVisible.value = false
        }
      })
    }

    return {
      scores,
      total,
      currentPage,
      pageSize,
      searchQuery,
      dialogVisible,
      dialogTitle,
      scoreForm,
      rules,
      scoreFormRef,
      handleAddScore,
      handleEditScore,
      handleDeleteScore,
      handleSearch,
      handleSizeChange,
      handleCurrentChange,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.admin-scores {
  padding: 20px 0;
}

.scores-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.scores-filter {
  margin-bottom: 20px;
}

.scores-table {
  margin-bottom: 20px;
}

.scores-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>