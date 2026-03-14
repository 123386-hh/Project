<template>
  <div class="dashboard">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <div class="welcome-left">
          <div class="welcome-avatar">
            <el-avatar :size="80" :src="getStudentAvatar(userInfo.name)"></el-avatar>
            <div class="avatar-decoration"></div>
          </div>
          <div class="welcome-text">
            <h1 class="welcome-title">你好，{{ userInfo.name }}</h1>
            <p class="welcome-subtitle">今天是 {{ currentDate }}，祝你学习愉快！</p>
          </div>
        </div>
        <div class="welcome-stats">
          <div class="stat-card">
            <div class="stat-icon blue">
              <el-icon><Reading /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ scores.length }}</div>
              <div class="stat-label">已修课程</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon purple">
              <el-icon><Star /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ gpa }}</div>
              <div class="stat-label">当前绩点</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon green">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-number">{{ passedCount }}</div>
              <div class="stat-label">已通过</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 成绩统计卡片 -->
    <div class="stats-overview">
      <div class="stat-item-card excellent">
        <div class="stat-item-icon">
          <el-icon><Trophy /></el-icon>
        </div>
        <div class="stat-item-info">
          <div class="stat-item-value">{{ excellentCount }}</div>
          <div class="stat-item-label">优秀课程</div>
        </div>
      </div>
      <div class="stat-item-card good">
        <div class="stat-item-icon">
          <el-icon><Medal /></el-icon>
        </div>
        <div class="stat-item-info">
          <div class="stat-item-value">{{ goodCount }}</div>
          <div class="stat-item-label">良好课程</div>
        </div>
      </div>
      <div class="stat-item-card warning" v-if="warningCount > 0">
        <div class="stat-item-icon">
          <el-icon><Warning /></el-icon>
        </div>
        <div class="stat-item-info">
          <div class="stat-item-value">{{ warningCount }}</div>
          <div class="stat-item-label">需关注</div>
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
          <el-tag type="success" effect="dark" size="large">学生</el-tag>
        </div>
      </template>
      <div class="profile-content">
        <div class="profile-grid">
          <div class="profile-item">
            <div class="profile-icon blue">
              <el-icon><User /></el-icon>
            </div>
            <div class="profile-detail">
              <div class="profile-label">姓名</div>
              <div class="profile-value">{{ userInfo.name }}</div>
            </div>
          </div>
          <div class="profile-item">
            <div class="profile-icon purple">
              <el-icon><Postcard /></el-icon>
            </div>
            <div class="profile-detail">
              <div class="profile-label">学号</div>
              <div class="profile-value">{{ userInfo.username }}</div>
            </div>
          </div>
          <div class="profile-item">
            <div class="profile-icon green">
              <el-icon><School /></el-icon>
            </div>
            <div class="profile-detail">
              <div class="profile-label">班级</div>
              <div class="profile-value">{{ userInfo.class || '2025届01班' }}</div>
            </div>
          </div>
          <div class="profile-item">
            <div class="profile-icon orange">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="profile-detail">
              <div class="profile-label">当前绩点</div>
              <div class="profile-value highlight">{{ gpa }}</div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 预警信息卡片 -->
    <el-card class="warning-card" v-if="hasWarning" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title warning">
            <el-icon><WarningFilled /></el-icon>
            <span>学习预警</span>
          </div>
          <el-tag type="warning" effect="dark">{{ warnings.length }} 项</el-tag>
        </div>
      </template>
      <div class="warning-content">
        <div v-for="warning in warnings" :key="warning.id" class="warning-item">
          <div class="warning-icon">
            <el-icon><Warning /></el-icon>
          </div>
          <div class="warning-text">{{ warning.message }}</div>
        </div>
      </div>
    </el-card>

    <!-- 成绩概览 -->
    <el-card class="score-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><DataAnalysis /></el-icon>
            <span>成绩分析</span>
          </div>
          <el-radio-group v-model="chartType" size="small">
            <el-radio-button label="bar">柱状图</el-radio-button>
            <el-radio-button label="radar">雷达图</el-radio-button>
          </el-radio-group>
        </div>
      </template>
      <div class="score-content">
        <el-empty v-if="!scores.length" description="暂无成绩数据">
          <template #image>
            <el-icon :size="60" class="empty-icon"><DataAnalysis /></el-icon>
          </template>
        </el-empty>
        <div v-else class="chart-container">
          <div ref="scoreChart" style="width: 100%; height: 400px;"></div>
        </div>
      </div>
    </el-card>

    <!-- 课程成绩列表 -->
    <el-card class="course-list-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><List /></el-icon>
            <span>课程成绩</span>
          </div>
          <div class="header-actions">
            <el-input
              v-model="searchQuery"
              placeholder="搜索课程"
              prefix-icon="Search"
              clearable
              style="width: 200px"
              size="small"
            />
          </div>
        </div>
      </template>
      <div class="course-list">
        <div v-for="score in filteredScores" :key="score.id" class="course-score-item">
          <div class="course-info">
            <div class="course-icon" :style="{ background: getCourseColor(score.id) }">
              <el-icon><Document /></el-icon>
            </div>
            <div class="course-detail">
              <div class="course-name">{{ score.course.courseName }}</div>
              <div class="course-code">{{ score.course.courseCode }} · {{ score.course.credits }} 学分</div>
            </div>
          </div>
          <div class="score-info">
            <div class="score-circle" :class="getScoreClass(score.score)">
              {{ score.score }}
            </div>
            <div class="score-detail">
              <div class="score-grade" :class="getGradeClass(score.score)">{{ getGrade(score.score) }}</div>
              <div class="score-gpa">绩点 {{ score.gpa }}</div>
            </div>
          </div>
          <div class="comparison-info">
            <div class="comparison-item">
              <span class="comparison-label">班级平均</span>
              <span class="comparison-value" :class="score.score >= score.classAverage ? 'above' : 'below'">
                {{ score.classAverage }}
                <el-icon v-if="score.score >= score.classAverage"><ArrowUp /></el-icon>
                <el-icon v-else><ArrowDown /></el-icon>
              </span>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'
import * as echarts from 'echarts'
import { 
  User, UserFilled, Reading, Star, Check, Trophy, Medal, Warning, WarningFilled,
  Postcard, School, TrendCharts, DataAnalysis, List, Search, Document,
  ArrowUp, ArrowDown
} from '@element-plus/icons-vue'

export default {
  components: {
    User, UserFilled, Reading, Star, Check, Trophy, Medal, Warning, WarningFilled,
    Postcard, School, TrendCharts, DataAnalysis, List, Search, Document,
    ArrowUp, ArrowDown
  },
  data() {
    return {
      userInfo: {},
      currentDate: '',
      chartType: 'bar',
      searchQuery: '',
      scores: [
        {
          id: 1,
          course: { courseName: '高等数学', courseCode: 'MATH101', credits: 4 },
          score: 85,
          gpa: 3.5,
          classAverage: 75
        },
        {
          id: 2,
          course: { courseName: '大学英语', courseCode: 'ENGL101', credits: 3 },
          score: 78,
          gpa: 3.0,
          classAverage: 72
        },
        {
          id: 3,
          course: { courseName: '计算机基础', courseCode: 'CS101', credits: 4 },
          score: 92,
          gpa: 4.0,
          classAverage: 80
        },
        {
          id: 4,
          course: { courseName: '大学物理', courseCode: 'PHYS101', credits: 4 },
          score: 58,
          gpa: 1.0,
          classAverage: 68
        },
        {
          id: 5,
          course: { courseName: '线性代数', courseCode: 'MATH201', credits: 3 },
          score: 88,
          gpa: 3.5,
          classAverage: 76
        },
        {
          id: 6,
          course: { courseName: '大学语文', courseCode: 'CHN101', credits: 2 },
          score: 90,
          gpa: 4.0,
          classAverage: 78
        },
        {
          id: 7,
          course: { courseName: '思想道德修养', courseCode: 'POL101', credits: 2 },
          score: 82,
          gpa: 3.0,
          classAverage: 75
        }
      ],
      gpa: 0,
      warnings: [],
      chart: null
    }
  },
  computed: {
    hasWarning() {
      return this.warnings.length > 0
    },
    passedCount() {
      return this.scores.filter(s => s.score >= 60).length
    },
    excellentCount() {
      return this.scores.filter(s => s.score >= 90).length
    },
    goodCount() {
      return this.scores.filter(s => s.score >= 80 && s.score < 90).length
    },
    warningCount() {
      return this.scores.filter(s => s.score < 70).length
    },
    filteredScores() {
      if (!this.searchQuery) return this.scores
      return this.scores.filter(score => 
        score.course.courseName.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
  },
  watch: {
    chartType() {
      this.$nextTick(() => {
        this.initChart()
      })
    }
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem('userInfo'))
    this.setCurrentDate()
    this.calculateGPA()
    this.checkWarnings()
    this.$nextTick(() => {
      this.initChart()
    })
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
    async loadScores() {
      try {
        const response = await axios.get(`/student/scores`)
        this.scores = response.data
        this.calculateGPA()
        this.checkWarnings()
        this.initChart()
      } catch (error) {
        console.error('Failed to load scores:', error)
      }
    },
    calculateGPA() {
      if (this.scores.length === 0) {
        this.gpa = 0
        return
      }
      const totalCredits = this.scores.reduce((sum, score) => sum + score.course.credits, 0)
      const weightedSum = this.scores.reduce((sum, score) => sum + (score.gpa * score.course.credits), 0)
      this.gpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : 0
    },
    checkWarnings() {
      this.warnings = []
      this.scores.forEach((score, index) => {
        if (score.score < 60) {
          this.warnings.push({
            id: `warning-${index}-1`,
            message: `${score.course.courseName} 成绩 ${score.score} 分，需要重修`
          })
        } else if (score.score < 70) {
          this.warnings.push({
            id: `warning-${index}-2`,
            message: `${score.course.courseName} 成绩 ${score.score} 分，需要加强学习`
          })
        }
      })
      if (parseFloat(this.gpa) < 2.0) {
        this.warnings.push({
          id: 'warning-gpa',
          message: `当前绩点 ${this.gpa}，低于2.0，需要加强学习`
        })
      }
    },
    initChart() {
      if (!this.scores.length) return
      
      const chartDom = this.$refs.scoreChart
      if (this.chart) {
        this.chart.dispose()
      }
      this.chart = echarts.init(chartDom)

      if (this.chartType === 'bar') {
        this.initBarChart()
      } else {
        this.initRadarChart()
      }

      window.addEventListener('resize', () => {
        this.chart && this.chart.resize()
      })
    },
    initBarChart() {
      const courseNames = this.scores.map(score => score.course.courseName)
      const scoreValues = this.scores.map(score => score.score)
      const classAverages = this.scores.map(score => score.classAverage)

      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e4e7ed',
          textStyle: { color: '#303133' }
        },
        legend: {
          data: ['个人成绩', '班级平均分'],
          bottom: 0
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '10%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: courseNames,
          axisLabel: { rotate: 30, fontSize: 11 }
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100
        },
        series: [
          {
            name: '个人成绩',
            type: 'bar',
            data: scoreValues,
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#667eea' },
                { offset: 1, color: '#764ba2' }
              ]),
              borderRadius: [8, 8, 0, 0]
            },
            label: {
              show: true,
              position: 'top',
              color: '#667eea',
              fontSize: 12,
              fontWeight: 'bold'
            }
          },
          {
            name: '班级平均分',
            type: 'line',
            data: classAverages,
            itemStyle: { color: '#e6a23c' },
            lineStyle: { type: 'dashed', width: 2 },
            symbol: 'circle',
            symbolSize: 8,
            label: {
              show: true,
              position: 'top',
              color: '#e6a23c',
              fontSize: 11,
              fontWeight: 'bold',
              formatter: '{c}'
            }
          }
        ]
      }
      this.chart.setOption(option)
    },
    initRadarChart() {
      const courseNames = this.scores.map(score => score.course.courseName)
      const scoreValues = this.scores.map(score => score.score)
      const classAverages = this.scores.map(score => score.classAverage)

      const option = {
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e4e7ed',
          textStyle: { color: '#303133' }
        },
        legend: {
          data: ['个人成绩', '班级平均'],
          bottom: 0
        },
        radar: {
          indicator: courseNames.map(name => ({ name, max: 100 })),
          radius: '65%'
        },
        series: [{
          type: 'radar',
          data: [
            {
              value: scoreValues,
              name: '个人成绩',
              areaStyle: {
                color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                  { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
                  { offset: 1, color: 'rgba(102, 126, 234, 0.1)' }
                ])
              },
              lineStyle: { color: '#667eea', width: 2 },
              itemStyle: { color: '#667eea' }
            },
            {
              value: classAverages,
              name: '班级平均',
              lineStyle: { color: '#e6a23c', type: 'dashed', width: 2 },
              itemStyle: { color: '#e6a23c' }
            }
          ]
        }]
      }
      this.chart.setOption(option, true)
    },
    getScoreClass(score) {
      if (score >= 90) return 'score-excellent'
      if (score >= 80) return 'score-good'
      if (score >= 70) return 'score-medium'
      if (score >= 60) return 'score-pass'
      return 'score-fail'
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
    getCourseColor(id) {
      const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
      ]
      return colors[(id - 1) % colors.length]
    },
    getStudentAvatar(name) {
      return `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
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

.welcome-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.welcome-avatar {
  position: relative;
}

.welcome-avatar :deep(.el-avatar) {
  border: 4px solid white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.avatar-decoration {
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 2px dashed rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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

.stat-icon.purple {
  background: rgba(118, 75, 162, 0.3);
}

.stat-icon.green {
  background: rgba(103, 194, 58, 0.3);
}

.stat-number {
  font-size: 24px;
  font-weight: 700;
}

.stat-label {
  font-size: 13px;
  opacity: 0.9;
}

/* 统计概览 */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-item-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.stat-item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.stat-item-card.excellent .stat-item-icon {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.stat-item-card.good .stat-item-icon {
  background: linear-gradient(135deg, #409eff 0%, #1677ff 100%);
}

.stat-item-card.warning .stat-item-icon {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.stat-item-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-item-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  line-height: 1;
}

.stat-item-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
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

.header-title.warning {
  color: #e6a23c;
}

.header-title .el-icon {
  font-size: 22px;
  color: #667eea;
}

.header-title.warning .el-icon {
  color: #e6a23c;
}

/* 个人信息卡片 */
.profile-card :deep(.el-card__body) {
  padding: 24px;
}

.profile-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.profile-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.profile-item:hover {
  background: #e8f4ff;
  transform: translateX(4px);
}

.profile-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
}

.profile-icon.blue {
  background: linear-gradient(135deg, #409eff 0%, #1677ff 100%);
}

.profile-icon.purple {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.profile-icon.green {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.profile-icon.orange {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.profile-label {
  font-size: 13px;
  color: #909399;
  margin-bottom: 2px;
}

.profile-value {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.profile-value.highlight {
  color: #667eea;
  font-size: 18px;
}

/* 预警卡片 */
.warning-card :deep(.el-card__body) {
  padding: 20px;
}

.warning-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.warning-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #fdf6ec;
  border-radius: 12px;
  border-left: 4px solid #e6a23c;
}

.warning-icon {
  width: 36px;
  height: 36px;
  background: #e6a23c;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
}

.warning-text {
  font-size: 14px;
  color: #606266;
}

/* 成绩卡片 */
.score-card :deep(.el-card__body) {
  padding: 24px;
}

.score-content {
  min-height: 400px;
}

.chart-container {
  background: #f8f9fa;
  border-radius: 16px;
  padding: 20px;
}

.empty-icon {
  color: #c0c4cc;
}

/* 课程列表 */
.course-list-card :deep(.el-card__body) {
  padding: 0;
}

.course-list {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.course-score-item {
  display: flex;
  align-items: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.course-score-item:hover {
  background: white;
  border-color: #667eea;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.1);
  transform: translateY(-2px);
}

.course-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 16px;
}

.course-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  flex-shrink: 0;
}

.course-detail {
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

.score-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 40px;
}

.score-circle {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: white;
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

.score-detail {
  text-align: center;
}

.score-grade {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 2px;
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

.score-gpa {
  font-size: 12px;
  color: #909399;
}

.comparison-info {
  min-width: 100px;
}

.comparison-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.comparison-label {
  font-size: 12px;
  color: #909399;
}

.comparison-value {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.comparison-value.above {
  color: #67c23a;
}

.comparison-value.below {
  color: #f56c6c;
}

/* 响应式 */
@media screen and (max-width: 1200px) {
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .profile-grid {
    grid-template-columns: 1fr;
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
  
  .welcome-left {
    flex-direction: column;
  }
  
  .welcome-title {
    font-size: 22px;
  }
  
  .stats-overview {
    grid-template-columns: 1fr;
  }
  
  .course-score-item {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .course-info {
    flex-direction: column;
  }
  
  .score-info {
    margin-right: 0;
  }
}
</style>
