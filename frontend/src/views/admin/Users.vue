<template>
  <div class="admin-users">
    <el-card shadow="hover" class="users-card">
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <el-button type="primary" @click="handleAddUser">
            <el-icon><Plus /></el-icon>
            <span>添加用户</span>
          </el-button>
        </div>
      </template>
      <div class="users-filter">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-input v-model="searchQuery" placeholder="搜索用户" clearable>
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-select v-model="roleFilter" placeholder="选择角色" clearable>
              <el-option label="所有角色" value="" />
              <el-option label="管理员" value="ADMIN" />
              <el-option label="教师" value="TEACHER" />
              <el-option label="学生" value="STUDENT" />
            </el-select>
          </el-col>
          <el-col :span="4">
            <el-button type="primary" @click="handleSearch">搜索</el-button>
          </el-col>
        </el-row>
      </div>
      <div class="users-table">
        <el-table :data="users" style="width: 100%">
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" />
          <el-table-column prop="name" label="姓名" />
          <el-table-column prop="role" label="角色" />
          <el-table-column prop="email" label="邮箱" />
          <el-table-column label="班级" width="120">
            <template #default="scope">
              {{ getClassName(scope.row.classId) }}
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="创建时间" width="180" />
          <el-table-column label="操作" width="180">
            <template #default="scope">
              <el-button type="primary" size="small" @click="handleEditUser(scope.row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="handleDeleteUser(scope.row.id)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="users-pagination">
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

    <!-- 添加/编辑用户对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="userForm" :rules="rules" ref="userFormRef">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="userForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="userForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="userForm.role" placeholder="请选择角色">
            <el-option label="管理员" value="ADMIN" />
            <el-option label="教师" value="TEACHER" />
            <el-option label="学生" value="STUDENT" />
          </el-select>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="班级ID" prop="classId">
          <el-input v-model="userForm.classId" placeholder="请输入班级ID" />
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
  name: 'AdminUsers',
  components: {
    Plus,
    Search,
    Edit,
    Delete
  },
  setup() {
    const users = ref([
      { id: 1, username: '2022001', name: '管理员', role: 'ADMIN', email: 'admin@example.com', classId: null, createdAt: '2024-01-01 12:00:00' },
      { id: 2, username: '2022002', name: '李明', role: 'TEACHER', email: 'liming@example.com', classId: null, createdAt: '2024-01-02 12:00:00' },
      { id: 3, username: '2022003', name: '王二', role: 'TEACHER', email: 'wanger@example.com', classId: null, createdAt: '2024-01-03 12:00:00' },
      { id: 4, username: '2022004', name: '张三', role: 'TEACHER', email: 'zhangsan@example.com', classId: null, createdAt: '2024-01-04 12:00:00' },
      { id: 5, username: '2022005', name: '李四', role: 'TEACHER', email: 'lisi@example.com', classId: null, createdAt: '2024-01-05 12:00:00' },
      { id: 6, username: '2022006', name: '王五', role: 'TEACHER', email: 'wangwu@example.com', classId: null, createdAt: '2024-01-06 12:00:00' },
      { id: 7, username: '2022007', name: '赵六', role: 'TEACHER', email: 'zhaoliu@example.com', classId: null, createdAt: '2024-01-07 12:00:00' },
      { id: 8, username: '2022008', name: '钱七', role: 'TEACHER', email: 'qianqi@example.com', classId: null, createdAt: '2024-01-08 12:00:00' },
      { id: 9, username: '20250101', name: '孙八', role: 'STUDENT', email: 'sunba@example.com', classId: 1, createdAt: '2024-01-09 12:00:00' },
      { id: 10, username: '20250102', name: '周九', role: 'STUDENT', email: 'zhoujiu@example.com', classId: 1, createdAt: '2024-01-10 12:00:00' },
      { id: 11, username: '20250103', name: '吴十', role: 'STUDENT', email: 'wushi@example.com', classId: 1, createdAt: '2024-01-11 12:00:00' },
      { id: 12, username: '20250104', name: '郑一', role: 'STUDENT', email: 'zhengyi@example.com', classId: 1, createdAt: '2024-01-12 12:00:00' },
      { id: 13, username: '20250105', name: '王二', role: 'STUDENT', email: 'wanger2@example.com', classId: 1, createdAt: '2024-01-13 12:00:00' },
      { id: 14, username: '20250106', name: '张三', role: 'STUDENT', email: 'zhangsan2@example.com', classId: 1, createdAt: '2024-01-14 12:00:00' },
      { id: 15, username: '20250107', name: '李四', role: 'STUDENT', email: 'lisi2@example.com', classId: 1, createdAt: '2024-01-15 12:00:00' },
      { id: 16, username: '20250108', name: '王五', role: 'STUDENT', email: 'wangwu2@example.com', classId: 1, createdAt: '2024-01-16 12:00:00' },
      { id: 17, username: '20250201', name: '赵六', role: 'STUDENT', email: 'zhaoliu2@example.com', classId: 2, createdAt: '2024-01-17 12:00:00' },
      { id: 18, username: '20250202', name: '钱七', role: 'STUDENT', email: 'qianqi2@example.com', classId: 2, createdAt: '2024-01-18 12:00:00' },
      { id: 19, username: '20250203', name: '孙八', role: 'STUDENT', email: 'sunba2@example.com', classId: 2, createdAt: '2024-01-19 12:00:00' },
      { id: 20, username: '20250204', name: '周九', role: 'STUDENT', email: 'zhoujiu2@example.com', classId: 2, createdAt: '2024-01-20 12:00:00' },
      { id: 21, username: '20250205', name: '吴十', role: 'STUDENT', email: 'wushi2@example.com', classId: 2, createdAt: '2024-01-21 12:00:00' },
      { id: 22, username: '20250206', name: '郑一', role: 'STUDENT', email: 'zhengyi2@example.com', classId: 2, createdAt: '2024-01-22 12:00:00' },
      { id: 23, username: '20250207', name: '王二', role: 'STUDENT', email: 'wanger3@example.com', classId: 2, createdAt: '2024-01-23 12:00:00' },
      { id: 24, username: '20250208', name: '张三', role: 'STUDENT', email: 'zhangsan3@example.com', classId: 2, createdAt: '2024-01-24 12:00:00' },
      { id: 25, username: '20250209', name: '李四', role: 'STUDENT', email: 'lisi3@example.com', classId: 2, createdAt: '2024-01-25 12:00:00' },
      { id: 26, username: '20250210', name: '王五', role: 'STUDENT', email: 'wangwu3@example.com', classId: 2, createdAt: '2024-01-26 12:00:00' },
      { id: 27, username: '20250301', name: '赵六', role: 'STUDENT', email: 'zhaoliu3@example.com', classId: 3, createdAt: '2024-01-27 12:00:00' },
      { id: 28, username: '20250302', name: '钱七', role: 'STUDENT', email: 'qianqi3@example.com', classId: 3, createdAt: '2024-01-28 12:00:00' },
      { id: 29, username: '20250303', name: '孙八', role: 'STUDENT', email: 'sunba3@example.com', classId: 3, createdAt: '2024-01-29 12:00:00' },
      { id: 30, username: '20250304', name: '周九', role: 'STUDENT', email: 'zhoujiu3@example.com', classId: 3, createdAt: '2024-01-30 12:00:00' },
      { id: 31, username: '20250305', name: '吴十', role: 'STUDENT', email: 'wushi3@example.com', classId: 3, createdAt: '2024-01-31 12:00:00' }
    ])
    const total = ref(100)
    const currentPage = ref(1)
    const pageSize = ref(10)
    const searchQuery = ref('')
    const roleFilter = ref('')
    const dialogVisible = ref(false)
    const dialogTitle = ref('添加用户')
    const userForm = reactive({
      id: null,
      username: '',
      name: '',
      password: '',
      role: '',
      email: '',
      classId: null
    })
    const rules = {
      username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
      name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
      password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
      role: [{ required: true, message: '请选择角色', trigger: 'change' }],
      email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }]
    }
    const userFormRef = ref(null)

    const handleAddUser = () => {
      dialogTitle.value = '添加用户'
      Object.assign(userForm, {
        id: null,
        username: '',
        name: '',
        password: '',
        role: '',
        email: '',
        classId: null
      })
      dialogVisible.value = true
    }

    const handleEditUser = (user) => {
      dialogTitle.value = '编辑用户'
      Object.assign(userForm, user)
      dialogVisible.value = true
    }

    const handleDeleteUser = (id) => {
      ElMessageBox.confirm('确定要删除这个用户吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 这里应该调用API删除用户
        ElMessage.success('删除成功')
      }).catch(() => {
        // 取消删除
      })
    }

    const handleSearch = () => {
      // 这里应该调用API搜索用户
      console.log('搜索用户', searchQuery.value, roleFilter.value)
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
      userFormRef.value.validate((valid) => {
        if (valid) {
          // 这里应该调用API保存用户
          ElMessage.success('保存成功')
          dialogVisible.value = false
        }
      })
    }

    const getClassName = (classId) => {
      if (!classId) return ''
      const classMap = {
        1: '2025届01班',
        2: '2025届02班',
        3: '2025届03班'
      }
      return classMap[classId] || `班级${classId}`
    }

    return {
      users,
      total,
      currentPage,
      pageSize,
      searchQuery,
      roleFilter,
      dialogVisible,
      dialogTitle,
      userForm,
      rules,
      userFormRef,
      handleAddUser,
      handleEditUser,
      handleDeleteUser,
      handleSearch,
      handleSizeChange,
      handleCurrentChange,
      handleSubmit,
      getClassName
    }
  }
}
</script>

<style scoped>
.admin-users {
  padding: 20px 0;
}

.users-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.users-filter {
  margin-bottom: 20px;
}

.users-table {
  margin-bottom: 20px;
}

.users-pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>