<template>
  <div class="resources-container">
    <el-card class="resources-card">
      <template #header>
        <div class="card-header">
          <span>教学资源管理</span>
          <el-button type="primary" @click="showUploadDialog">上传资源</el-button>
        </div>
      </template>
      
      <!-- 资源分类标签 -->
      <div class="resource-tabs">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="全部" name="all"></el-tab-pane>
          <el-tab-pane label="课件" name="courseware"></el-tab-pane>
          <el-tab-pane label="习题" name="exercises"></el-tab-pane>
          <el-tab-pane label="参考资料" name="references"></el-tab-pane>
        </el-tabs>
      </div>
      
      <!-- 资源列表 -->
      <el-table :data="filteredResources" style="width: 100%" stripe>
        <el-table-column prop="id" label="资源ID" width="80"></el-table-column>
        <el-table-column prop="title" label="资源名称" min-width="200"></el-table-column>
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getResourceTypeTag(row.type)">{{ getResourceTypeText(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="courseName" label="课程" width="150"></el-table-column>
        <el-table-column prop="uploadTime" label="上传时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.uploadTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="size" label="大小" width="100"></el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button size="small" @click="downloadResource(row)">下载</el-button>
            <el-button size="small" type="danger" @click="deleteResource(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 上传资源对话框 -->
    <el-dialog
      v-model="uploadDialogVisible"
      title="上传资源"
      width="600px"
    >
      <el-form :model="newResource" label-width="100px">
        <el-form-item label="资源名称">
          <el-input v-model="newResource.title" placeholder="请输入资源名称"></el-input>
        </el-form-item>
        <el-form-item label="资源类型">
          <el-select v-model="newResource.type" placeholder="选择资源类型">
            <el-option label="课件" value="courseware"></el-option>
            <el-option label="习题" value="exercises"></el-option>
            <el-option label="参考资料" value="references"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="课程">
          <el-select v-model="newResource.courseId" placeholder="选择课程">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.courseName"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="资源文件">
          <el-upload
            class="upload-demo"
            action="#"
            :on-change="handleFileUpload"
            :auto-upload="false"
            :file-list="uploadFileList"
          >
            <el-button type="primary">选择文件</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="newResource.description"
            type="textarea"
            rows="3"
            placeholder="请输入资源描述"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="uploadDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="uploadResource">上传</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

export default {
  name: 'TeacherResources',
  setup() {
    const resources = ref([])
    const courses = ref([
      { id: 1, courseName: '高等数学' },
      { id: 2, courseName: '大学英语' },
      { id: 3, courseName: '计算机基础' },
      { id: 4, courseName: '大学物理' }
    ])
    const activeTab = ref('all')
    const uploadDialogVisible = ref(false)
    const uploadFileList = ref([])
    const newResource = ref({
      title: '',
      type: '',
      courseId: '',
      description: '',
      file: null
    })
    
    // 模拟资源数据
    const mockResources = [
      {
        id: 1,
        title: '高等数学第一章课件',
        type: 'courseware',
        courseId: 1,
        courseName: '高等数学',
        uploadTime: '2026-03-10 10:00',
        size: '2.5MB',
        fileUrl: '#',
        description: '高等数学第一章的课件内容'
      },
      {
        id: 2,
        title: '大学英语单词表',
        type: 'references',
        courseId: 2,
        courseName: '大学英语',
        uploadTime: '2026-03-09 14:30',
        size: '1.2MB',
        fileUrl: '#',
        description: '大学英语常用单词表'
      },
      {
        id: 3,
        title: '计算机基础习题集',
        type: 'exercises',
        courseId: 3,
        courseName: '计算机基础',
        uploadTime: '2026-03-08 09:15',
        size: '3.8MB',
        fileUrl: '#',
        description: '计算机基础习题集及答案'
      },
      {
        id: 4,
        title: '大学物理实验指导',
        type: 'references',
        courseId: 4,
        courseName: '大学物理',
        uploadTime: '2026-03-07 16:45',
        size: '5.2MB',
        fileUrl: '#',
        description: '大学物理实验指导书'
      }
    ]
    
    // 过滤资源
    const filteredResources = computed(() => {
      if (activeTab.value === 'all') {
        return resources.value
      }
      return resources.value.filter(resource => resource.type === activeTab.value)
    })
    
    // 加载资源数据
    const loadResources = () => {
      // 模拟API请求
      setTimeout(() => {
        resources.value = mockResources
      }, 500)
    }
    
    // 显示上传对话框
    const showUploadDialog = () => {
      newResource.value = {
        title: '',
        type: '',
        courseId: '',
        description: '',
        file: null
      }
      uploadFileList.value = []
      uploadDialogVisible.value = true
    }
    
    // 处理文件上传
    const handleFileUpload = (file) => {
      uploadFileList.value = [file]
      newResource.value.file = file
    }
    
    // 上传资源
    const uploadResource = () => {
      if (!newResource.value.title || !newResource.value.type || !newResource.value.courseId || !newResource.value.file) {
        ElMessage.error('请填写完整的资源信息并选择文件')
        return
      }
      
      // 模拟上传
      setTimeout(() => {
        const newId = resources.value.length + 1
        const course = courses.value.find(c => c.id === newResource.value.courseId)
        const resource = {
          id: newId,
          title: newResource.value.title,
          type: newResource.value.type,
          courseId: newResource.value.courseId,
          courseName: course.courseName,
          uploadTime: new Date().toLocaleString(),
          size: `${(newResource.value.file.size / 1024 / 1024).toFixed(1)}MB`,
          fileUrl: '#',
          description: newResource.value.description
        }
        resources.value.push(resource)
        uploadDialogVisible.value = false
        ElMessage.success('资源上传成功')
      }, 1000)
    }
    
    // 下载资源
    const downloadResource = (resource) => {
      ElMessage.info('下载功能开发中')
    }
    
    // 删除资源
    const deleteResource = (resource) => {
      ElMessageBox.confirm(
        `确定要删除资源 "${resource.title}" 吗？`,
        '删除确认',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        // 模拟删除
        setTimeout(() => {
          const index = resources.value.findIndex(r => r.id === resource.id)
          if (index > -1) {
            resources.value.splice(index, 1)
          }
          ElMessage.success('资源删除成功')
        }, 500)
      }).catch(() => {
        // 取消删除
      })
    }
    
    // 获取资源类型标签颜色
    const getResourceTypeTag = (type) => {
      const typeMap = {
        'courseware': 'primary',
        'exercises': 'success',
        'references': 'info'
      }
      return typeMap[type] || 'default'
    }
    
    // 获取资源类型文本
    const getResourceTypeText = (type) => {
      const typeMap = {
        'courseware': '课件',
        'exercises': '习题',
        'references': '参考资料'
      }
      return typeMap[type] || type
    }
    
    // 格式化日期
    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleString()
    }
    
    onMounted(() => {
      loadResources()
    })
    
    return {
      resources,
      courses,
      activeTab,
      uploadDialogVisible,
      uploadFileList,
      newResource,
      filteredResources,
      showUploadDialog,
      handleFileUpload,
      uploadResource,
      downloadResource,
      deleteResource,
      getResourceTypeTag,
      getResourceTypeText,
      formatDate
    }
  }
}
</script>

<style scoped>
.resources-container {
  padding: 20px;
  height: 100%;
  background-color: var(--bg-secondary);
  transition: var(--transition);
}

.resources-card {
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

.resource-tabs {
  margin-bottom: 20px;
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
  
  .resource-tabs {
    margin-bottom: 15px;
  }
}
</style>