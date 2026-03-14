<template>
  <div class="assignments-container">
    <el-card class="assignments-card">
      <template #header>
        <div class="card-header">
          <span>作业管理</span>
          <el-button type="primary" @click="showAddAssignmentDialog">发布作业</el-button>
        </div>
      </template>
      
      <!-- 作业列表 -->
      <el-table :data="assignments" style="width: 100%" stripe>
        <el-table-column prop="id" label="作业ID" width="80"></el-table-column>
        <el-table-column prop="title" label="作业标题" min-width="200"></el-table-column>
        <el-table-column prop="courseName" label="课程" width="150"></el-table-column>
        <el-table-column prop="deadline" label="截止时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.deadline) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'ACTIVE' ? 'success' : 'info'">
              {{ row.status === 'ACTIVE' ? '进行中' : '已截止' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submissionCount" label="已提交" width="80"></el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button size="small" @click="viewSubmissions(row)">查看提交</el-button>
            <el-button size="small" type="primary" @click="editAssignment(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 发布作业对话框 -->
    <el-dialog
      v-model="addDialogVisible"
      title="发布作业"
      width="600px"
    >
      <el-form :model="newAssignment" label-width="100px">
        <el-form-item label="作业标题">
          <el-input v-model="newAssignment.title" placeholder="请输入作业标题"></el-input>
        </el-form-item>
        <el-form-item label="课程">
          <el-select v-model="newAssignment.courseId" placeholder="选择课程">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.courseName"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="作业内容">
          <el-input
            v-model="newAssignment.content"
            type="textarea"
            rows="4"
            placeholder="请输入作业内容"
          ></el-input>
        </el-form-item>
        <el-form-item label="截止时间">
          <el-date-picker
            v-model="newAssignment.deadline"
            type="datetime"
            placeholder="选择截止时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="附件">
          <el-upload
            class="upload-demo"
            action="#"
            :on-change="handleFileChange"
            :auto-upload="false"
            :file-list="fileList"
          >
            <el-button type="primary">上传附件</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="addDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveAssignment">发布</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 查看提交对话框 -->
    <el-dialog
      v-model="submissionDialogVisible"
      :title="selectedAssignment ? `作业提交 - ${selectedAssignment.title}` : '作业提交'"
      width="800px"
    >
      <el-table :data="submissions" style="width: 100%" stripe>
        <el-table-column prop="studentName" label="学生姓名" width="120"></el-table-column>
        <el-table-column prop="studentId" label="学号" width="120"></el-table-column>
        <el-table-column prop="submissionTime" label="提交时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.submissionTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="fileUrl" label="提交文件" min-width="200">
          <template #default="{ row }">
            <a v-if="row.fileUrl" :href="row.fileUrl" target="_blank">查看文件</a>
            <span v-else>无提交</span>
          </template>
        </el-table-column>
        <el-table-column prop="score" label="评分" width="80">
          <template #default="{ row }">
            <el-input-number
              v-model="row.score"
              :min="0"
              :max="100"
              :step="1"
              @change="handleScoreChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="feedback" label="反馈" min-width="200">
          <template #default="{ row }">
            <el-input
              v-model="row.feedback"
              type="textarea"
              rows="2"
              placeholder="请输入反馈"
              @change="handleFeedbackChange(row)"
            ></el-input>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="submissionDialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="saveGrades">保存评分</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

export default {
  name: 'TeacherAssignments',
  setup() {
    const assignments = ref([])
    const courses = ref([
      { id: 1, courseName: '高等数学' },
      { id: 2, courseName: '大学英语' },
      { id: 3, courseName: '计算机基础' },
      { id: 4, courseName: '大学物理' }
    ])
    const addDialogVisible = ref(false)
    const submissionDialogVisible = ref(false)
    const selectedAssignment = ref(null)
    const submissions = ref([])
    const fileList = ref([])
    const newAssignment = ref({
      title: '',
      courseId: '',
      content: '',
      deadline: '',
      attachments: []
    })
    
    // 模拟作业数据
    const mockAssignments = [
      {
        id: 1,
        title: '高等数学第一章习题',
        courseName: '高等数学',
        courseId: 1,
        content: '完成教材第一章的习题1-10',
        deadline: '2026-03-20 23:59',
        status: 'ACTIVE',
        submissionCount: 15
      },
      {
        id: 2,
        title: '大学英语作文',
        courseName: '大学英语',
        courseId: 2,
        content: '写一篇关于环境保护的英语作文，不少于200字',
        deadline: '2026-03-18 23:59',
        status: 'ACTIVE',
        submissionCount: 12
      },
      {
        id: 3,
        title: '计算机基础实验报告',
        courseName: '计算机基础',
        courseId: 3,
        content: '完成实验三的实验报告',
        deadline: '2026-03-15 23:59',
        status: 'COMPLETED',
        submissionCount: 20
      }
    ]
    
    // 模拟提交数据
    const mockSubmissions = [
      {
        id: 1,
        studentId: '20250101',
        studentName: '赵六',
        submissionTime: '2026-03-10 14:30',
        fileUrl: '#',
        score: null,
        feedback: ''
      },
      {
        id: 2,
        studentId: '20250102',
        studentName: '钱七',
        submissionTime: '2026-03-11 09:15',
        fileUrl: '#',
        score: 85,
        feedback: '完成得很好，继续努力！'
      },
      {
        id: 3,
        studentId: '20250103',
        studentName: '孙八',
        submissionTime: '2026-03-12 16:45',
        fileUrl: '#',
        score: null,
        feedback: ''
      }
    ]
    
    // 加载作业数据
    const loadAssignments = () => {
      // 模拟API请求
      setTimeout(() => {
        assignments.value = mockAssignments
      }, 500)
    }
    
    // 显示添加作业对话框
    const showAddAssignmentDialog = () => {
      newAssignment.value = {
        title: '',
        courseId: '',
        content: '',
        deadline: '',
        attachments: []
      }
      fileList.value = []
      addDialogVisible.value = true
    }
    
    // 保存作业
    const saveAssignment = () => {
      if (!newAssignment.value.title || !newAssignment.value.courseId || !newAssignment.value.content || !newAssignment.value.deadline) {
        ElMessage.error('请填写完整的作业信息')
        return
      }
      
      // 模拟保存
      setTimeout(() => {
        const newId = assignments.value.length + 1
        const course = courses.value.find(c => c.id === newAssignment.value.courseId)
        const assignment = {
          id: newId,
          title: newAssignment.value.title,
          courseName: course.courseName,
          courseId: newAssignment.value.courseId,
          content: newAssignment.value.content,
          deadline: newAssignment.value.deadline,
          status: 'ACTIVE',
          submissionCount: 0
        }
        assignments.value.push(assignment)
        addDialogVisible.value = false
        ElMessage.success('作业发布成功')
      }, 500)
    }
    
    // 查看提交
    const viewSubmissions = (assignment) => {
      selectedAssignment.value = assignment
      submissions.value = mockSubmissions
      submissionDialogVisible.value = true
    }
    
    // 编辑作业
    const editAssignment = (assignment) => {
      ElMessage.info('编辑功能开发中')
    }
    
    // 处理文件上传
    const handleFileChange = (file) => {
      fileList.value.push(file)
      newAssignment.value.attachments.push(file.name)
    }
    
    // 处理评分变化
    const handleScoreChange = (row) => {
      // 可以在这里添加实时保存逻辑
    }
    
    // 处理反馈变化
    const handleFeedbackChange = (row) => {
      // 可以在这里添加实时保存逻辑
    }
    
    // 保存评分
    const saveGrades = () => {
      ElMessage.success('评分保存成功')
      submissionDialogVisible.value = false
    }
    
    // 格式化日期
    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleString()
    }
    
    onMounted(() => {
      loadAssignments()
    })
    
    return {
      assignments,
      courses,
      addDialogVisible,
      submissionDialogVisible,
      selectedAssignment,
      submissions,
      fileList,
      newAssignment,
      showAddAssignmentDialog,
      saveAssignment,
      viewSubmissions,
      editAssignment,
      handleFileChange,
      handleScoreChange,
      handleFeedbackChange,
      saveGrades,
      formatDate
    }
  }
}
</script>

<style scoped>
.assignments-container {
  padding: 20px;
  height: 100%;
  background-color: var(--bg-secondary);
  transition: var(--transition);
}

.assignments-card {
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

.dialog-footer {
  text-align: right;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .card-header .el-button {
    align-self: flex-end;
  }
}
</style>