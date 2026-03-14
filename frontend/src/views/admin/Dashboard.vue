<template>
  <div class="admin-dashboard">
    <!-- 欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <div class="welcome-text">
          <h1 class="welcome-title">管理员控制台</h1>
          <p class="welcome-subtitle">今天是 {{ currentDate }}，系统运行正常</p>
        </div>
        <div class="welcome-actions">
          <el-button type="primary" size="large" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新数据
          </el-button>
        </div>
      </div>
    </div>

    <!-- 统计概览 -->
    <div class="stats-overview">
      <div class="stat-card primary">
        <div class="stat-icon-wrapper">
          <div class="stat-icon">
            <el-icon><User /></el-icon>
          </div>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ userCount }}</div>
          <div class="stat-label">用户总数</div>
          <div class="stat-trend up">
            <el-icon><ArrowUp /></el-icon>
            <span>+12%</span>
          </div>
        </div>
      </div>
      <div class="stat-card success">
        <div class="stat-icon-wrapper">
          <div class="stat-icon">
            <el-icon><Reading /></el-icon>
          </div>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ courseCount }}</div>
          <div class="stat-label">课程总数</div>
          <div class="stat-trend up">
            <el-icon><ArrowUp /></el-icon>
            <span>+5%</span>
          </div>
        </div>
      </div>
      <div class="stat-card warning">
        <div class="stat-icon-wrapper">
          <div class="stat-icon">
            <el-icon><DocumentChecked /></el-icon>
          </div>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ scoreCount }}</div>
          <div class="stat-label">成绩记录</div>
          <div class="stat-trend up">
            <el-icon><ArrowUp /></el-icon>
            <span>+8%</span>
          </div>
        </div>
      </div>
      <div class="stat-card danger">
        <div class="stat-icon-wrapper">
          <div class="stat-icon">
            <el-icon><Warning /></el-icon>
          </div>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ warningCount }}</div>
          <div class="stat-label">预警数量</div>
          <div class="stat-trend down">
            <el-icon><ArrowDown /></el-icon>
            <span>-3%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="charts-section">
      <el-row :gutter="24">
        <el-col :xs="24" :lg="12">
          <el-card class="chart-card" shadow="hover">
            <template #header>
              <div class="card-header">
                <div class="header-title">
                  <el-icon><PieChart /></el-icon>
                  <span>用户角色分布</span>
                </div>
                <el-tag type="info" effect="plain">实时</el-tag>
              </div>
            </template>
            <div class="chart-container">
              <div ref="roleChartRef" class="chart"></div>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :lg="12">
          <el-card class="chart-card" shadow="hover">
            <template #header>
              <div class="card-header">
                <div class="header-title">
                  <el-icon><Histogram /></el-icon>
                  <span>成绩分布统计</span>
                </div>
                <el-tag type="info" effect="plain">本周</el-tag>
              </div>
            </template>
            <div class="chart-container">
              <div ref="scoreChartRef" class="chart"></div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 最近活动 -->
    <el-card class="activity-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><Timer /></el-icon>
            <span>最近活动</span>
          </div>
          <el-button type="primary" text>
            查看全部
            <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
      </template>
      <div class="activity-list">
        <div v-for="(activity, index) in recentActivities" :key="index" class="activity-item">
          <div class="activity-icon" :class="activity.type">
            <el-icon>
              <component :is="activity.icon" />
            </el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">{{ activity.title }}</div>
            <div class="activity-desc">{{ activity.description }}</div>
          </div>
          <div class="activity-time">{{ activity.time }}</div>
        </div>
      </div>
    </el-card>

    <!-- 系统状态 -->
    <el-card class="system-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-title">
            <el-icon><Monitor /></el-icon>
            <span>系统状态</span>
          </div>
          <el-tag type="success" effect="dark">
            <el-icon><CircleCheck /></el-icon>
            运行正常
          </el-tag>
        </div>
      </template>
      <div class="system-status">
        <div class="status-item">
          <div class="status-label">服务器状态</div>
          <div class="status-value">
            <el-progress :percentage="98" status="success" :stroke-width="8" />
          </div>
        </div>
        <div class="status-item">
          <div class="status-label">数据库连接</div>
          <div class="status-value">
            <el-progress :percentage="100" status="success" :stroke-width="8" />
          </div>
        </div>
        <div class="status-item">
          <div class="status-label">内存使用</div>
          <div class="status-value">
            <el-progress :percentage="65" status="warning" :stroke-width="8" />
          </div>
        </div>
        <div class="status-item">
          <div class="status-label">存储空间</div>
          <div class="status-value">
            <el-progress :percentage="42" status="success" :stroke-width="8" />
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import {
  User, Reading, DocumentChecked, Warning, Refresh,
  ArrowUp, ArrowDown, PieChart, Histogram, Timer,
  ArrowRight, Monitor, CircleCheck, Plus, Edit, Delete
} from '@element-plus/icons-vue'

export default {
  name: 'AdminDashboard',
  components: {
    User, Reading, DocumentChecked, Warning, Refresh,
    ArrowUp, ArrowDown, PieChart, Histogram, Timer,
    ArrowRight, Monitor, CircleCheck, Plus, Edit, Delete
  },
  setup() {
    const userCount = ref(100)
    const courseCount = ref(50)
    const scoreCount = ref(500)
    const warningCount = ref(20)
    const currentDate = ref('')
    const roleChartRef = ref(null)
    const scoreChartRef = ref(null)
    let roleChart = null
    let scoreChart = null

    const recentActivities = ref([
      {
        type: 'add',
        icon: 'Plus',
        title: '新增用户',
        description: '管理员添加了新教师"王五"',
        time: '5分钟前'
      },
      {
        type: 'edit',
        icon: 'Edit',
        title: '修改课程',
        description: '更新了"高等数学"课程信息',
        time: '15分钟前'
      },
      {
        type: 'delete',
        icon: 'Delete',
        title: '删除记录',
        description: '删除了重复的成绩记录',
        time: '1小时前'
      },
      {
        type: 'warning',
        icon: 'Warning',
        title: '系统预警',
        description: '检测到异常登录尝试',
        time: '2小时前'
      }
    ])

    const setCurrentDate = () => {
      const date = new Date()
      const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
      currentDate.value = date.toLocaleDateString('zh-CN', options)
    }

    const refreshData = () => {
      // 模拟刷新数据
      userCount.value = Math.floor(Math.random() * 50) + 100
      courseCount.value = Math.floor(Math.random() * 20) + 50
      scoreCount.value = Math.floor(Math.random() * 100) + 500
      warningCount.value = Math.floor(Math.random() * 10) + 15
    }

    const initRoleChart = () => {
      if (roleChartRef.value) {
        roleChart = echarts.init(roleChartRef.value)
        const option = {
          tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}人 ({d}%)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#e4e7ed',
            textStyle: { color: '#303133' }
          },
          legend: {
            bottom: '5%',
            left: 'center',
            itemWidth: 12,
            itemHeight: 12,
            textStyle: { color: '#606266' }
          },
          series: [
            {
              name: '用户角色',
              type: 'pie',
              radius: ['45%', '70%'],
              center: ['50%', '45%'],
              avoidLabelOverlap: false,
              itemStyle: {
                borderRadius: 8,
                borderColor: '#fff',
                borderWidth: 2
              },
              label: {
                show: true,
                position: 'outside',
                formatter: '{b}\n{c}人',
                fontSize: 12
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
                { value: 5, name: '管理员', itemStyle: { color: '#f56c6c' } },
                { value: 25, name: '教师', itemStyle: { color: '#409eff' } },
                { value: 70, name: '学生', itemStyle: { color: '#67c23a' } }
              ]
            }
          ]
        }
        roleChart.setOption(option)
      }
    }

    const initScoreChart = () => {
      if (scoreChartRef.value) {
        scoreChart = echarts.init(scoreChartRef.value)
        const option = {
          tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#e4e7ed',
            textStyle: { color: '#303133' }
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            data: ['不及格', '及格', '中等', '良好', '优秀'],
            axisLabel: { color: '#606266' },
            axisLine: { lineStyle: { color: '#dcdfe6' } }
          },
          yAxis: {
            type: 'value',
            axisLabel: { color: '#606266' },
            splitLine: { lineStyle: { color: '#ebeef5' } }
          },
          series: [
            {
              name: '学生数',
              type: 'bar',
              barWidth: '50%',
              data: [
                { value: 20, itemStyle: { color: '#909399' } },
                { value: 30, itemStyle: { color: '#f56c6c' } },
                { value: 40, itemStyle: { color: '#e6a23c' } },
                { value: 60, itemStyle: { color: '#409eff' } },
                { value: 50, itemStyle: { color: '#67c23a' } }
              ],
              itemStyle: {
                borderRadius: [6, 6, 0, 0]
              },
              label: {
                show: true,
                position: 'top',
                color: '#606266',
                fontSize: 12
              }
            }
          ]
        }
        scoreChart.setOption(option)
      }
    }

    const handleResize = () => {
      roleChart?.resize()
      scoreChart?.resize()
    }

    onMounted(() => {
      setCurrentDate()
      initRoleChart()
      initScoreChart()
      window.addEventListener('resize', handleResize)
    })

    onUnmounted(() => {
      window.removeEventListener('resize', handleResize)
      roleChart?.dispose()
      scoreChart?.dispose()
    })

    return {
      userCount,
      courseCount,
      scoreCount,
      warningCount,
      currentDate,
      roleChartRef,
      scoreChartRef,
      recentActivities,
      refreshData
    }
  }
}
</script>

<style scoped>
.admin-dashboard {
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
  gap: 20px;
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

/* 统计概览 */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.stat-card.primary .stat-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-card.success .stat-icon {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.stat-card.warning .stat-icon {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.stat-card.danger .stat-icon {
  background: linear-gradient(135deg, #f56c6c 0%, #c45656 100%);
}

.stat-icon-wrapper {
  flex-shrink: 0;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  line-height: 1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.stat-trend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
}

.stat-trend.up {
  color: #67c23a;
  background: rgba(103, 194, 58, 0.1);
}

.stat-trend.down {
  color: #f56c6c;
  background: rgba(245, 108, 108, 0.1);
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

/* 图表区域 */
.charts-section {
  margin-bottom: 24px;
}

.chart-card :deep(.el-card__body) {
  padding: 20px;
}

.chart-container {
  height: 320px;
}

.chart {
  width: 100%;
  height: 100%;
}

/* 活动列表 */
.activity-card :deep(.el-card__body) {
  padding: 0;
}

.activity-list {
  padding: 20px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
  margin-bottom: 8px;
}

.activity-item:hover {
  background: #f5f7fa;
}

.activity-item:last-child {
  margin-bottom: 0;
}

.activity-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  flex-shrink: 0;
}

.activity-icon.add {
  background: linear-gradient(135deg, #67c23a 0%, #529b2e 100%);
}

.activity-icon.edit {
  background: linear-gradient(135deg, #409eff 0%, #1677ff 100%);
}

.activity-icon.delete {
  background: linear-gradient(135deg, #f56c6c 0%, #c45656 100%);
}

.activity-icon.warning {
  background: linear-gradient(135deg, #e6a23c 0%, #d48a1d 100%);
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.activity-desc {
  font-size: 13px;
  color: #909399;
}

.activity-time {
  font-size: 13px;
  color: #c0c4cc;
  flex-shrink: 0;
}

/* 系统状态 */
.system-card :deep(.el-card__body) {
  padding: 24px;
}

.system-status {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.status-label {
  width: 100px;
  font-size: 14px;
  color: #606266;
  flex-shrink: 0;
}

.status-value {
  flex: 1;
}

/* 响应式 */
@media screen and (max-width: 1200px) {
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .admin-dashboard {
    padding: 16px;
  }

  .welcome-content {
    flex-direction: column;
    text-align: center;
  }

  .welcome-title {
    font-size: 22px;
  }

  .stats-overview {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 20px;
  }

  .activity-item {
    flex-wrap: wrap;
  }

  .activity-time {
    width: 100%;
    text-align: right;
    margin-top: 8px;
  }
}
</style>
