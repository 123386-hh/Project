<template>
  <div class="dashboard">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <div class="welcome-text">
          <h1 class="welcome-title">欢迎回来，{{ userInfo.name }}老师</h1>
          <p class="welcome-subtitle">今天是 {{ currentDate }}，祝您工作愉快！</p>
        </div>
        <div class="welcome-stats">
          <div class="stat-card">
            <div class="stat-icon blue">
              <el-icon><Reading /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ courses.length }}</div>
              <div class="stat-label">授课课程</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon green">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ totalStudentCount }}</div>
              <div class="stat-label">授课学生</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon orange">
              <el-icon><DocumentChecked /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ gradedCount }}</div>
              <div class="stat-label">已批改</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 个人信息卡片 -->
    <el-card class="profile-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><UserFilled /></el-icon>
            <span>个人信息</span>
          </div>
          <el-tag type="primary" effect="dark" size="large">
            {{ userInfo.role === 'ADMIN' ? '管理员' : '教师' }}
          </el-tag>
        </div>
      </template>
      <div class="profile-content">
        <div class="profile-avatar">
          <el-avatar :size="80" :src="userInfo.avatar" class="avatar-img"></el-avatar>
          <div class="avatar-decoration"></div>
        </div>
        <div class="profile-info">
          <div class="info-row">
            <div class="info-item">
              <div class="info-icon">
                <el-icon><User /></el-icon>
              </div>
              <div class="info-detail">
                <div class="info-label">姓名</div>
                <div class="info-value">{{ userInfo.name }}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <el-icon><Postcard /></el-icon>
              </div>
              <div class="info-detail">
                <div class="info-label">学工号</div>
                <div class="info-value">{{ userInfo.username }}</div>
              </div>
            </div>
          </div>
          <div class="info-row">
            <div class="info-item">
              <div class="info-icon">
                <el-icon><Collection /></el-icon>
              </div>
              <div class="info-detail">
                <div class="info-label">教授课程</div>
                <div class="info-value">{{ courses.length }} 门</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">
                <el-icon><Notebook /></el-icon>
              </div>
              <div class="info-detail">
                <div class="info-label">教学科目</div>
                <div class="info-value subjects">{{ teachingSubjects }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 课程列表 -->
    <el-card class="courses-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><Reading /></el-icon>
            <span>教授课程</span>
          </div>
          <el-button type="primary" text>
            <el-icon><ArrowRight /></el-icon>
            查看全部
          </el-button>
        </div>
      </template>
      <div class="courses-grid">
        <div v-for="course in courses" :key="course.id" class="course-item">
          <div class="course-icon" :style="{ background: getCourseColor(course.id) }">
            <el-icon><Document /></el-icon>
          </div>
          <div class="course-info">
            <div class="course-name">{{ course.courseName }}</div>
            <div class="course-code">{{ course.courseCode }}</div>
          </div>
          <div class="course-meta">
            <el-tag size="small" type="info">{{ course.credits }} 学分</el-tag>
            <div class="student-count">
              <el-icon><User /></el-icon>
              <span>{{ course.studentCount }} 人</span>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 成绩统计 -->
    <el-card class="scores-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><TrendCharts /></el-icon>
            <span>成绩统计</span>
          </div>
        </div>
      </template>
      <div class="scores-content">
        <div class="course-selector-wrapper">
          <div class="selector-label">选择课程查看成绩统计</div>
          <el-select v-model="selectedCourse" placeholder="请选择课程" @change="loadCourseScores" size="large">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.courseName"
              :value="course.id"
            />
          </el-select>
        </div>
        
        <div v-if="selectedCourse" class="scores-dashboard">
          <!-- 统计卡片 -->
          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-box-icon blue">
                <el-icon><User /></el-icon>
              </div>
              <div class="stat-box-content">
                <div class="stat-box-value">{{ totalStudents }}</div>
                <div class="stat-box-label">总人数</div>
              </div>
            </div>
            <div class="stat-box">
              <div class="stat-box-icon purple">
                <el-icon><DataAnalysis /></el-icon>
              </div>
              <div class="stat-box-content">
                <div class="stat-box-value">{{ averageScore }}</div>
                <div class="stat-box-label">平均分</div>
              </div>
            </div>
            <div class="stat-box">
              <div class="stat-box-icon green">
                <el-icon><Top /></el-icon>
              </div>
              <div class="stat-box-content">
                <div class="stat-box-value">{{ maxScore }}</div>
                <div class="stat-box-label">最高分</div>
              </div>
            </div>
            <div class="stat-box">
              <div class="stat-box-icon orange">
                <el-icon><Bottom /></el-icon>
              </div>
              <div class="stat-box-content">
                <div class="stat-box-value">{{ minScore }}</div>
                <div class="stat-box-label">最低分</div>
              </div>
            </div>
          </div>

          <!-- 图表区域 -->
          <div class="chart-wrapper">
            <div ref="scoreChart" style="width: 100%; height: 400px;"></div>
          </div>

          <!-- 成绩分布说明 -->
          <div class="score-legend">
            <div class="legend-item">
              <div class="legend-dot" style="background: #67c23a;"></div>
              <span>优秀 (90-100)</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background: #409eff;"></div>
              <span>良好 (80-89)</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background: #e6a23c;"></div>
              <span>中等 (70-79)</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background: #f56c6c;"></div>
              <span>及格 (60-69)</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background: #909399;"></div>
              <span>不及格 (&lt;60)</span>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          <el-empty description="请选择课程查看成绩统计">
            <template #image>
              <el-icon :size="60" class="empty-icon"><DataAnalysis /></el-icon>
            </template>
          </el-empty>
        </div>
      </div>
    </el-card>

    <!-- 学生成绩列表 -->
    <el-card v-if="selectedCourse" class="student-list-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><List /></el-icon>
            <span>学生成绩列表</span>
          </div>
          <div class="header-actions">
            <el-input
              v-model="searchQuery"
              placeholder="搜索学生姓名"
              prefix-icon="Search"
              clearable
              style="width: 200px"
            />
          </div>
        </div>
      </template>
      <el-table :data="filteredScores" style="width: 100%" stripe highlight-current-row>
        <el-table-column type="index" label="序号" width="80" align="center" />
        <el-table-column prop="studentName" label="学生姓名" min-width="120">
          <template #default="{ row }">
            <div class="student-name-cell">
              <el-avatar :size="32" :src="getStudentAvatar(row.studentName)"></el-avatar>
              <span>{{ row.studentName }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="score" label="成绩" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getScoreTagType(row.score)" effect="dark" round>
              {{ row.score }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="等级" width="100" align="center">
          <template #default="{ row }">
            <span :class="['grade-text', getGradeClass(row.score)]">{{ getGrade(row.score) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="showStudentDetail(row)">
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 学生成绩详情对话框 -->
    <el-dialog
      v-model="studentDetailVisible"
      title="学生成绩详情"
      width="600px"
      class="detail-dialog"
    >
      <div class="student-detail" v-if="selectedStudent">
        <div class="detail-header">
          <el-avatar :size="80" :src="getStudentAvatar(selectedStudent.studentName)"></el-avatar>
          <div class="detail-info">
            <h3>{{ selectedStudent.studentName }}</h3>
            <p>学号：20210{{ String(selectedStudent.id).padStart(3, '0') }}</p>
            <p>课程：{{ getCourseName(selectedCourse) }}</p>
          </div>
          <div class="detail-score">
            <div class="score-circle" :class="getScoreClass(selectedStudent.score)">
              {{ selectedStudent.score }}
            </div>
            <div class="score-grade">{{ getGrade(selectedStudent.score) }}</div>
          </div>
        </div>
        <el-divider />
        <div class="detail-comment">
          <div class="comment-title">教师评语</div>
          <el-input
            v-model="studentComment"
            type="textarea"
            :rows="4"
            placeholder="请输入对学生的评语，方便与学生沟通..."
          ></el-input>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="studentDetailVisible = false">取消</el-button>
          <el-button type="primary" @click="saveStudentComment">保存评语</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import axios from 'axios'
import * as echarts from 'echarts'
import { 
  User, UserFilled, Reading, Document, Collection, Notebook, 
  Postcard, ArrowRight, TrendCharts, DataAnalysis, Top, Bottom, 
  List, Search, DocumentChecked 
} from '@element-plus/icons-vue'

export default {
  components: {
    User, UserFilled, Reading, Document, Collection, Notebook,
    Postcard, ArrowRight, TrendCharts, DataAnalysis, Top, Bottom,
    List, Search, DocumentChecked
  },
  data() {
    return {
      userInfo: {},
      currentDate: '',
      courses: [
        { id: 1, courseName: '高等数学', courseCode: 'MATH101', credits: 4, studentCount: 45 },
        { id: 2, courseName: '线性代数', courseCode: 'MATH201', credits: 3, studentCount: 40 },
        { id: 3, courseName: '概率论', courseCode: 'MATH301', credits: 3, studentCount: 38 }
      ],
      selectedCourse: null,
      courseScores: [],
      chart: null,
      searchQuery: '',
      studentDetailVisible: false,
      selectedStudent: null,
      studentComment: '',
      studentComments: {},
      gradedCount: 156
    }
  },
  computed: {
    teachingSubjects() {
      return this.courses.map(course => course.courseName).join('、')
    },
    totalStudents() {
      return this.courseScores.length
    },
    averageScore() {
      if (this.courseScores.length === 0) return 0
      const total = this.courseScores.reduce((sum, score) => sum + score.score, 0)
      return (total / this.courseScores.length).toFixed(1)
    },
    maxScore() {
      if (this.courseScores.length === 0) return 0
      return Math.max(...this.courseScores.map(score => score.score))
    },
    minScore() {
      if (this.courseScores.length === 0) return 0
      return Math.min(...this.courseScores.map(score => score.score))
    },
    totalStudentCount() {
      return this.courses.reduce((sum, course) => sum + course.studentCount, 0)
    },
    filteredScores() {
      if (!this.searchQuery) return this.courseScores
      return this.courseScores.filter(score => 
        score.studentName.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem('userInfo'))
    this.setCurrentDate()
    this.loadCourses()
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.dispose()
    }
  },
  methods: {
    setCurrentDate() {
      const date = new Date()
      const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
      this.currentDate = date.toLocaleDateString('zh-CN', options)
    },
    async loadCourses() {
      try {
        const response = await axios.get('/teacher/courses')
        if (response.data && response.data.length > 0) {
          this.courses = response.data
        }
      } catch (error) {
        console.error('Failed to load courses:', error)
      }
    },
    async loadCourseScores() {
      if (!this.selectedCourse) return
      
      try {
        const response = await axios.get(`/teacher/scores?courseId=${this.selectedCourse}`)
        this.courseScores = response.data || this.generateMockScores()
        this.$nextTick(() => {
          this.initChart()
        })
      } catch (error) {
        console.error('Failed to load scores:', error)
        this.courseScores = this.generateMockScores()
        this.$nextTick(() => {
          this.initChart()
        })
      }
    },
    generateMockScores() {
      const courseScores = {
        1: Array.from({ length: 45 }, (_, i) => ({
          id: i + 1,
          studentName: ['赵六', '钱七', '孙八', '周九', '吴十', '郑一', '王二', '李三', '张四', '刘五'][i % 10] + (Math.floor(i / 10) || ''),
          score: Math.floor(Math.random() * 40) + 60
        })),
        2: Array.from({ length: 40 }, (_, i) => ({
          id: i + 1,
          studentName: ['赵六', '钱七', '孙八', '周九', '吴十', '郑一', '王二', '李三', '张四', '刘五'][i % 10] + (Math.floor(i / 10) || ''),
          score: Math.floor(Math.random() * 40) + 60
        })),
        3: Array.from({ length: 38 }, (_, i) => ({
          id: i + 1,
          studentName: ['赵六', '钱七', '孙八', '周九', '吴十', '郑一', '王二', '李三', '张四', '刘五'][i % 10] + (Math.floor(i / 10) || ''),
          score: Math.floor(Math.random() * 40) + 60
        }))
      }
      
      return courseScores[this.selectedCourse] || []
    },
    initChart() {
      if (!this.courseScores.length) return
      
      const chartDom = this.$refs.scoreChart
      if (this.chart) {
        this.chart.dispose()
      }
      this.chart = echarts.init(chartDom)
      
      const scoreRanges = {
        '优秀(90-100)': 0,
        '良好(80-89)': 0,
        '中等(70-79)': 0,
        '及格(60-69)': 0,
        '不及格(<60)': 0
      }
      
      this.courseScores.forEach(score => {
        if (score.score >= 90) scoreRanges['优秀(90-100)']++
        else if (score.score >= 80) scoreRanges['良好(80-89)']++
        else if (score.score >= 70) scoreRanges['中等(70-79)']++
        else if (score.score >= 60) scoreRanges['及格(60-69)']++
        else scoreRanges['不及格(<60)']++
      })
      
      const isDarkMode = document.documentElement.classList.contains('dark')
      const textColor = isDarkMode ? '#ffffff' : '#303133'
      
      const option = {
        title: {
          text: '成绩分布',
          left: 'center',
          top: 10,
          textStyle: {
            color: textColor,
            fontSize: 18,
            fontWeight: 'bold'
          }
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c}人 ({d}%)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e4e7ed',
          borderWidth: 1,
          textStyle: {
            color: '#303133'
          }
        },
        series: [
          {
            name: '成绩分布',
            type: 'pie',
            radius: ['40%', '65%'],
            center: ['50%', '55%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 8,
              borderColor: isDarkMode ? '#1e1e1e' : '#fff',
              borderWidth: 2
            },
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}\n{c}人',
              fontSize: 12,
              color: textColor
            },
            labelLine: {
              show: true,
              length: 15,
              length2: 10
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold'
              },
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
            data: [
              { value: scoreRanges['优秀(90-100)'], name: '优秀', itemStyle: { color: '#67c23a' } },
              { value: scoreRanges['良好(80-89)'], name: '良好', itemStyle: { color: '#409eff' } },
              { value: scoreRanges['中等(70-79)'], name: '中等', itemStyle: { color: '#e6a23c' } },
              { value: scoreRanges['及格(60-69)'], name: '及格', itemStyle: { color: '#f56c6c' } },
              { value: scoreRanges['不及格(<60)'], name: '不及格', itemStyle: { color: '#909399' } }
            ]
          }
        ]
      }
      
      this.chart.setOption(option)
      
      window.addEventListener('resize', () => {
        this.chart && this.chart.resize()
      })
    },
    getScoreTagType(score) {
      if (score >= 90) return 'success'
      if (score >= 80) return ''
      if (score >= 70) return 'warning'
      if (score >= 60) return 'danger'
      return 'info'
    },
    getGrade(score) {
      if (score >= 90) return '优秀'
      if (score >= 80) return '良好'
      if (score >= 70) return '中等'
      if (score >= 60) return '及格'
      return '不及格'
    },
    getGradeClass(score) {
      if (score >= 90) return 'grade-excellent'
      if (score >= 80) return 'grade-good'
      if (score >= 70) return 'grade-medium'
      if (score >= 60) return 'grade-pass'
      return 'grade-fail'
    },
    getScoreClass(score) {
      if (score >= 90) return 'score-excellent'
      if (score >= 80) return 'score-good'
      if (score >= 70) return 'score-medium'
      if (score >= 60) return 'score-pass'
      return 'score-fail'
    },
    getCourseName(courseId) {
      const course = this.courses.find(c => c.id === courseId)
      return course ? course.courseName : ''
    },
    getCourseColor(id) {
      const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      ]
      return colors[(id - 1) % colors.length]
    },
    getStudentAvatar(name) {
      const maleNames = ['赵六', '钱七', '孙八', '周九', '吴十', '郑一']
      const isMale = maleNames.some(maleName => name.includes(maleName))
      const gender = isMale ? 'male' : 'female'
      return `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}&gender=${gender}`
    },
    showStudentDetail(row) {
      this.selectedStudent = row
      const commentKey = `${this.selectedCourse}_${row.id}`
      this.studentComment = this.studentComments[commentKey] || ''
      this.studentDetailVisible = true
    },
    saveStudentComment() {
      if (this.selectedStudent) {
        const commentKey = `${this.selectedCourse}_${this.selectedStudent.id}`
        this.studentComments[commentKey] = this.studentComment
        this.$message.success('评语保存成功')
        this.studentDetailVisible = false
      }
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 24px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);
  min-height: 100vh;
}

/* 欢迎区域 */
.welcome-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  color: white;
  box-shadow: 0 10px 40px rgba(102, 126, 234, 0.3);
}

.welcome-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
}

.welcome-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.welcome-subtitle {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

.welcome-stats {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.stat-card {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 140px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-icon.blue {
  background: rgba(64, 158, 255, 0.3);
}

.stat-icon.green {
  background: rgba(103, 194, 58, 0.3);
}

.stat-icon.orange {
  background: rgba(230, 162, 60, 0.3);
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
}

.stat-label {
  font-size: 13px;
  opacity: 0.9;
}

/* 卡片样式 */
:deep(.el-card) {
  border-radius: 16px;
  border: none;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
  transition: all 0.3s ease;
}

:deep(.el-card:hover) {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

:deep(.el-card__header) {
  padding: 20px 24px;
  border-bottom: 1px solid #ebeef5;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.header-title .el-icon {
  font-size: 22px;
  color: #667eea;
}

/* 个人信息卡片 */
.profile-card :deep(.el-card__body) {
  padding: 24px;
}

.profile-content {
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

.profile-avatar {
  position: relative;
  flex-shrink: 0;
}

.avatar-img {
  border: 4px solid #fff;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
}

.avatar-decoration {
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 2px dashed #667eea;
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.profile-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.info-item:hover {
  background: #e8f4ff;
  transform: translateX(4px);
}

.info-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}

.info-label {
  font-size: 13px;
  color: #909399;
  margin-bottom: 4px;
}

.info-value {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.info-value.subjects {
  color: #667eea;
}

/* 课程列表 */
.courses-card :deep(.el-card__body) {
  padding: 20px;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.course-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.course-item:hover {
  background: white;
  border-color: #667eea;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.15);
  transform: translateY(-2px);
}

.course-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
}

.course-info {
  flex: 1;
  min-width: 0;
}

.course-name {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.course-code {
  font-size: 13px;
  color: #909399;
}

.course-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.student-count {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #606266;
}

/* 成绩统计 */
.scores-card :deep(.el-card__body) {
  padding: 24px;
}

.course-selector-wrapper {
  text-align: center;
  margin-bottom: 32px;
}

.selector-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 12px;
}

.scores-dashboard {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-box {
  background: white;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.stat-box:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.stat-box-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-box-icon.blue {
  background: linear-gradient(135deg, #409eff 0%, #1677ff 100%);
}

.stat-box-icon.purple {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-box-icon.green {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.stat-box-icon.orange {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.stat-box-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  line-height: 1;
}

.stat-box-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}

.chart-wrapper {
  background: #f8f9fa;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
}

.score-legend {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
  margin-top: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #606266;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

/* 空状态 */
.empty-state {
  padding: 60px 20px;
}

.empty-icon {
  color: #c0c4cc;
}

/* 学生列表 */
.student-list-card :deep(.el-card__body) {
  padding: 0;
}

:deep(.el-table) {
  border-radius: 0 0 16px 16px;
}

:deep(.el-table__header) {
  background: #f5f7fa;
}

.student-name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.grade-text {
  font-weight: 600;
}

.grade-excellent {
  color: #67c23a;
}

.grade-good {
  color: #409eff;
}

.grade-medium {
  color: #e6a23c;
}

.grade-pass {
  color: #f56c6c;
}

.grade-fail {
  color: #909399;
}

/* 详情对话框 */
.detail-dialog :deep(.el-dialog__body) {
  padding: 0;
}

.student-detail {
  padding: 24px;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.detail-info {
  flex: 1;
}

.detail-info h3 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 8px 0;
}

.detail-info p {
  font-size: 14px;
  color: #909399;
  margin: 4px 0;
}

.detail-score {
  text-align: center;
}

.score-circle {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
}

.score-excellent {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.score-good {
  background: linear-gradient(135deg, #409eff 0%, #1677ff 100%);
}

.score-medium {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.score-pass {
  background: linear-gradient(135deg, #f56c6c 0%, #c45656 100%);
}

.score-fail {
  background: linear-gradient(135deg, #909399 0%, #606266 100%);
}

.score-grade {
  font-size: 14px;
  color: #606266;
  font-weight: 500;
}

.comment-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
}

/* 响应式 */
@media screen and (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .dashboard {
    padding: 16px;
  }
  
  .welcome-content {
    flex-direction: column;
    text-align: center;
  }
  
  .welcome-title {
    font-size: 22px;
  }
  
  .profile-content {
    flex-direction: column;
    align-items: center;
  }
  
  .info-row {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .courses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
