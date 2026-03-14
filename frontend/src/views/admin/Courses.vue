<template>
  <div class="admin-courses">
    <el-card shadow="hover" class="courses-card">
      <template #header>
        <div class="card-header">
          <span>课程管理</span>
          <el-button type="primary" @click="handleAddCourse">
            <el-icon><Plus /></el-icon>
            <span>添加课程</span>
          </el-button>
        </div>
      </template>
      <div class="courses-filter">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-input v-model="searchQuery" placeholder="搜索课程" clearable>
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
      <div class="courses-table">
        <el-table :data="courses" style="width: 100%">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="name" label="课程名称" />
          <el-table-column prop="code" label="课程代码" />
          <el-table-column prop="credit" label="学分" width="100" />
          <el-table-column prop="teacherId" label="教师ID" width="100" />
          <el-table-column prop="createdAt" label="创建时间" width="180" />
          <el-table-column label="操作" width="180">
            <template #default="scope">
              <el-button type="primary" size="small" @click="handleEditCourse(scope.row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="handleDeleteCourse(scope.row.id)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="courses-pagination">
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

    <!-- 添加/编辑课程对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="courseForm" :rules="rules" ref="courseFormRef">
        <el-form-item label="课程名称" prop="name">
          <el-input v-model="courseForm.name" placeholder="请输入课程名称" />
        </el-form-item>
        <el-form-item label="课程代码" prop="code">
          <el-input v-model="courseForm.code" placeholder="请输入课程代码" />
        </el-form-item>
        <el-form-item label="学分" prop="credit">
          <el-input v-model="courseForm.credit" type="number" placeholder="请输入学分" />
        </el-form-item>
        <el-form-item label="教师ID" prop="teacherId">
          <el-input v-model="courseForm.teacherId" type="number" placeholder="请输入教师ID" />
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
  name: 'AdminCourses',
  components: {
    Plus,
    Search,
    Edit,
    Delete
  },
  setup() {
    const courses = ref([
      { id: 1, name: '高等数学', code: '高等数学', credit: 4, teacherId: 2, createdAt: '2024-01-01 12:00:00' },
      { id: 2, name: '大学英语', code: '大学英语', credit: 3, teacherId: 3, createdAt: '2024-01-02 12:00:00' },
      { id: 3, name: '计算机基础', code: '计算机基础', credit: 4, teacherId: 4, createdAt: '2024-01-03 12:00:00' },
      { id: 4, name: '大学物理', code: '大学物理', credit: 4, teacherId: 5, createdAt: '2024-01-04 12:00:00' },
      { id: 5, name: '线性代数', code: '线性代数', credit: 3, teacherId: 2, createdAt: '2024-01-05 12:00:00' },
      { id: 6, name: '英语口语', code: '英语口语', credit: 2, teacherId: 3, createdAt: '2024-01-06 12:00:00' },
      { id: 7, name: '编程入门', code: '编程入门', credit: 3, teacherId: 4, createdAt: '2024-01-07 12:00:00' },
      { id: 8, name: '物理实验', code: '物理实验', credit: 2, teacherId: 5, createdAt: '2024-01-08 12:00:00' }
    ])
    const total = ref(50)
    const currentPage = ref(1)
    const pageSize = ref(10)
    const searchQuery = ref('')
    const dialogVisible = ref(false)
    const dialogTitle = ref('添加课程')
    const courseForm = reactive({
      id: null,
      name: '',
      code: '',
      credit: 0,
      teacherId: null
    })
    const rules = {
      name: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
      code: [{ required: true, message: '请输入课程代码', trigger: 'blur' }],
      credit: [{ required: true, message: '请输入学分', trigger: 'blur' }],
      teacherId: [{ required: true, message: '请输入教师ID', trigger: 'blur' }]
    }
    const courseFormRef = ref(null)

    const handleAddCourse = () => {
      dialogTitle.value = '添加课程'
      Object.assign(courseForm, {
        id: null,
        name: '',
        code: '',
        credit: 0,
        teacherId: null
      })
      dialogVisible.value = true
    }

    const handleEditCourse = (course) => {
      dialogTitle.value = '编辑课程'
      Object.assign(courseForm, course)
      dialogVisible.value = true
    }

    const handleDeleteCourse = (id) => {
      ElMessageBox.confirm('确定要删除这个课程吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里应该调用API删除课程
        ElMessage.success('删除成功')
      }).catch(() => {
        // 取消删除
      })
    }

    const handleSearch = () => {
      // 这里应该调用API搜索课程
      console.log('搜索课程', searchQuery.value)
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
      courseFormRef.value.validate((valid) => {
        if (valid) {
          // 这里应该调用API保存课程
          ElMessage.success('保存成功')
          dialogVisible.value = false
        }
      })
    }

    return {
      courses,
      total,
      currentPage,
      pageSize,
      searchQuery,
      dialogVisible,
      dialogTitle,
      courseForm,
      rules,
      courseFormRef,
      handleAddCourse,
      handleEditCourse,
      handleDeleteCourse,
      handleSearch,
      handleSizeChange,
      handleCurrentChange,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.admin-courses {
  padding: 20px 0;
}

.courses-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.courses-filter {
  margin-bottom: 20px;
}

.courses-table {
  margin-bottom: 20px;
}

.courses-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>