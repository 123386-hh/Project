<template>
  <div class="logs-container">
    <el-card class="logs-card">
      <template #header>
        <div class="card-header">
          <span>操作日志审计</span>
        </div>
      </template>
      
      <!-- 搜索和筛选区域 -->
      <div class="search-filter">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="操作类型">
            <el-select v-model="searchForm.operationType" placeholder="选择操作类型" clearable>
              <el-option label="用户管理" value="USER_MANAGEMENT"></el-option>
              <el-option label="课程管理" value="COURSE_MANAGEMENT"></el-option>
              <el-option label="成绩管理" value="SCORE_MANAGEMENT"></el-option>
              <el-option label="课表管理" value="SCHEDULE_MANAGEMENT"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="操作人">
            <el-input v-model="searchForm.operator" placeholder="输入操作人" clearable></el-input>
          </el-form-item>
          <el-form-item label="操作时间">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
            ></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <!-- 日志列表 -->
      <el-table :data="logsData" style="width: 100%" stripe>
        <el-table-column prop="id" label="日志ID" width="80"></el-table-column>
        <el-table-column prop="operationType" label="操作类型" width="120">
          <template #default="scope">
            <el-tag :type="getOperationTypeTag(scope.row.operationType)">
              {{ getOperationTypeText(scope.row.operationType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="operator" label="操作人" width="120"></el-table-column>
        <el-table-column prop="operationTime" label="操作时间" width="180"></el-table-column>
        <el-table-column prop="ipAddress" label="IP地址" width="150"></el-table-column>
        <el-table-column prop="description" label="操作描述" min-width="300"></el-table-column>
        <el-table-column prop="details" label="详细信息" min-width="200">
          <template #default="scope">
            <el-button type="text" @click="showDetails(scope.row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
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
      
      <!-- 详情对话框 -->
      <el-dialog
        v-model="dialogVisible"
        title="操作详情"
        width="600px"
      >
        <div class="log-details">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="日志ID">{{ selectedLog.id }}</el-descriptions-item>
            <el-descriptions-item label="操作类型">{{ getOperationTypeText(selectedLog.operationType) }}</el-descriptions-item>
            <el-descriptions-item label="操作人">{{ selectedLog.operator }}</el-descriptions-item>
            <el-descriptions-item label="操作时间">{{ selectedLog.operationTime }}</el-descriptions-item>
            <el-descriptions-item label="IP地址">{{ selectedLog.ipAddress }}</el-descriptions-item>
            <el-descriptions-item label="操作描述">{{ selectedLog.description }}</el-descriptions-item>
            <el-descriptions-item label="详细信息">
              <pre>{{ JSON.stringify(selectedLog.details, null, 2) }}</pre>
            </el-descriptions-item>
          </el-descriptions>
        </div>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogVisible = false">关闭</el-button>
          </span>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

export default {
  name: 'AdminLogs',
  setup() {
    const logsData = ref([])
    const searchForm = ref({
      operationType: '',
      operator: ''
    })
    const dateRange = ref([])
    const currentPage = ref(1)
    const pageSize = ref(10)
    const total = ref(0)
    const dialogVisible = ref(false)
    const selectedLog = ref({})
    
    // 模拟操作日志数据
    const mockLogs = [
      {
        id: 1,
        operationType: 'USER_MANAGEMENT',
        operator: '管理员',
        operationTime: '2026-03-13 10:23:45',
        ipAddress: '192.168.1.100',
        description: '删除用户：张三',
        details: {
          userId: 1001,
          userName: '张三',
          action: 'DELETE',
          timestamp: '2026-03-13 10:23:45'
        }
      },
      {
        id: 2,
        operationType: 'SCORE_MANAGEMENT',
        operator: '李四',
        operationTime: '2026-03-13 09:15:30',
        ipAddress: '192.168.1.101',
        description: '修改学生赵六的大学物理成绩',
        details: {
          studentId: 1002,
          studentName: '赵六',
          courseId: 2001,
          courseName: '大学物理',
          oldScore: 65,
          newScore: 58,
          action: 'UPDATE',
          timestamp: '2026-03-13 09:15:30'
        }
      },
      {
        id: 3,
        operationType: 'COURSE_MANAGEMENT',
        operator: '管理员',
        operationTime: '2026-03-12 16:45:20',
        ipAddress: '192.168.1.100',
        description: '删除课程：高等数学',
        details: {
          courseId: 2002,
          courseName: '高等数学',
          action: 'DELETE',
          timestamp: '2026-03-12 16:45:20'
        }
      },
      {
        id: 4,
        operationType: 'SCHEDULE_MANAGEMENT',
        operator: '管理员',
        operationTime: '2026-03-12 14:30:15',
        ipAddress: '192.168.1.100',
        description: '修改课程表',
        details: {
          scheduleId: 3001,
          action: 'UPDATE',
          timestamp: '2026-03-12 14:30:15'
        }
      },
      {
        id: 5,
        operationType: 'USER_MANAGEMENT',
        operator: '管理员',
        operationTime: '2026-03-11 11:20:30',
        ipAddress: '192.168.1.100',
        description: '添加新用户：王五',
        details: {
          userId: 1003,
          userName: '王五',
          role: 'STUDENT',
          action: 'CREATE',
          timestamp: '2026-03-11 11:20:30'
        }
      }
    ]
    
    // 加载日志数据
    const loadLogs = () => {
      // 模拟API请求
      setTimeout(() => {
        logsData.value = mockLogs
        total.value = mockLogs.length
      }, 500)
    }
    
    // 搜索操作
    const handleSearch = () => {
      ElMessage.info('搜索功能开发中')
      // 实际项目中这里应该调用API进行搜索
    }
    
    // 重置搜索
    const resetSearch = () => {
      searchForm.value = {
        operationType: '',
        operator: ''
      }
      dateRange.value = []
    }
    
    // 分页处理
    const handleSizeChange = (size) => {
      pageSize.value = size
      loadLogs()
    }
    
    const handleCurrentChange = (current) => {
      currentPage.value = current
      loadLogs()
    }
    
    // 显示详情
    const showDetails = (row) => {
      selectedLog.value = row
      dialogVisible.value = true
    }
    
    // 获取操作类型标签颜色
    const getOperationTypeTag = (type) => {
      const typeMap = {
        'USER_MANAGEMENT': 'warning',
        'COURSE_MANAGEMENT': 'primary',
        'SCORE_MANAGEMENT': 'danger',
        'SCHEDULE_MANAGEMENT': 'info'
      }
      return typeMap[type] || 'default'
    }
    
    // 获取操作类型文本
    const getOperationTypeText = (type) => {
      const typeMap = {
        'USER_MANAGEMENT': '用户管理',
        'COURSE_MANAGEMENT': '课程管理',
        'SCORE_MANAGEMENT': '成绩管理',
        'SCHEDULE_MANAGEMENT': '课表管理'
      }
      return typeMap[type] || type
    }
    
    onMounted(() => {
      loadLogs()
    })
    
    return {
      logsData,
      searchForm,
      dateRange,
      currentPage,
      pageSize,
      total,
      dialogVisible,
      selectedLog,
      handleSearch,
      resetSearch,
      handleSizeChange,
      handleCurrentChange,
      showDetails,
      getOperationTypeTag,
      getOperationTypeText
    }
  }
}
</script>

<style scoped>
.logs-container {
  padding: 20px;
  height: 100%;
  background-color: var(--bg-secondary);
  transition: var(--transition);
}

.logs-card {
  margin-bottom: 20px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: var(--transition);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
  color: var(--text-primary);
  transition: var(--transition);
}

.search-filter {
  margin-bottom: 20px;
  padding: 15px;
  background-color: var(--bg-secondary);
  border-radius: 8px;
  transition: var(--transition);
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: end;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.log-details {
  max-height: 400px;
  overflow-y: auto;
}

.log-details pre {
  white-space: pre-wrap;
  word-wrap: break-word;
  background-color: var(--bg-secondary);
  padding: 10px;
  border-radius: 4px;
  transition: var(--transition);
}

.dialog-footer {
  text-align: right;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-form {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-form .el-form-item {
    margin-bottom: 10px;
  }
}
</style>