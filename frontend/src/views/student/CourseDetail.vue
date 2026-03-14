<template>
  <div class="course-detail-container">
    <el-card class="course-card">
      <template #header>
        <div class="card-header">
          <h2>{{ course.name }}</h2>
          <el-tag>{{ course.teacher }}</el-tag>
        </div>
      </template>
      <div class="course-info">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程代码">{{ course.code }}</el-descriptions-item>
          <el-descriptions-item label="学分">{{ course.credit }}</el-descriptions-item>
          <el-descriptions-item label="上课时间">{{ course.time }}</el-descriptions-item>
          <el-descriptions-item label="上课地点">{{ course.location }}</el-descriptions-item>
        </el-descriptions>
      </div>
      
      <div class="course-content">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="课程信息">
            <div class="tab-content">
              <h3>课程简介</h3>
              <p>{{ course.description }}</p>
            </div>
          </el-tab-pane>
          <el-tab-pane label="作业">
            <div class="tab-content">
              <el-button type="primary" class="add-btn">提交作业</el-button>
              <el-table :data="homeworks" style="width: 100%" class="mt-20">
                <el-table-column prop="title" label="作业标题" width="200"></el-table-column>
                <el-table-column prop="deadline" label="截止时间"></el-table-column>
                <el-table-column prop="status" label="状态">
                  <template #default="scope">
                    <el-tag :type="scope.row.status === '已提交' ? 'success' : 'warning'">
                      {{ scope.row.status }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button type="primary" size="small">查看</el-button>
                    <el-button type="success" size="small" v-if="scope.row.status !== '已提交'">提交</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-tab-pane>
          <el-tab-pane label="课件">
            <div class="tab-content">
              <el-table :data="materials" style="width: 100%">
                <el-table-column prop="name" label="课件名称" width="200"></el-table-column>
                <el-table-column prop="uploadTime" label="上传时间"></el-table-column>
                <el-table-column prop="size" label="大小"></el-table-column>
                <el-table-column label="操作">
                  <template #default="scope">
                    <el-button type="primary" size="small">下载</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: '0',
      course: {
        name: '高等数学',
        code: 'MATH101',
        credit: 4,
        teacher: '李明',
        time: '周一 1-2节, 周三 3-4节',
        location: '教学楼A101',
        description: '高等数学是大学数学的基础课程，主要包括微积分、线性代数等内容。通过本课程的学习，学生将掌握数学分析的基本思想和方法，为后续课程的学习打下坚实的基础。'
      },
      homeworks: [
        {
          id: 1,
          title: '第一章习题',
          deadline: '2026-03-20',
          status: '已提交'
        },
        {
          id: 2,
          title: '第二章习题',
          deadline: '2026-03-27',
          status: '未提交'
        }
      ],
      materials: [
        {
          id: 1,
          name: '第一章课件.pdf',
          uploadTime: '2026-03-01',
          size: '1.2MB'
        },
        {
          id: 2,
          name: '第二章课件.pdf',
          uploadTime: '2026-03-08',
          size: '1.5MB'
        }
      ]
    }
  },
  mounted() {
    // 可以通过路由参数获取课程ID，然后从后端获取课程详情
    // const courseId = this.$route.params.id
    // this.fetchCourseDetail(courseId)
  },
  methods: {
    fetchCourseDetail(courseId) {
      // 模拟从后端获取课程详情
      // 实际项目中应该调用API
    }
  }
}
</script>

<style scoped>
.course-detail-container {
  padding: 20px;
}

.course-card {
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

.course-info {
  margin: 20px 0;
}

.course-content {
  margin-top: 20px;
}

.tab-content {
  padding: 20px 0;
}

.add-btn {
  margin-bottom: 20px;
}

.mt-20 {
  margin-top: 20px;
}
</style>