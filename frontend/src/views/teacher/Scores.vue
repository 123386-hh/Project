<template>
  <div class="scores">
    <el-card class="score-card">
      <template #header>
        <div class="card-header">
          <span>成绩管理</span>
          <div class="selectors">
            <el-select v-model="selectedCourseId" placeholder="选择课程" @change="loadCourseScores" style="margin-right: 10px;">
              <el-option
                v-for="course in courses"
                :key="course.id"
                :label="course.courseName"
                :value="course.id"
              />
            </el-select>
            <el-select v-model="selectedClassId" placeholder="选择班级" @change="loadClassScores">
              <el-option
                v-for="classItem in classes"
                :key="classItem.id"
                :label="classItem.name"
                :value="classItem.id"
              />
            </el-select>
          </div>
        </div>
      </template>
      <el-table :data="courseScores" style="width: 100%">
        <el-table-column prop="student.name" label="学生姓名" width="120" />
        <el-table-column prop="student.username" label="学号" width="120" />
        <el-table-column prop="score" label="成绩" width="100">
          <template #default="{ row }">
            <el-input-number
              v-model="row.score"
              :min="0"
              :max="100"
              :step="0.5"
              @change="handleScoreChange(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="gpa" label="绩点" width="80" />
        <el-table-column prop="updatedAt" label="更新时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.updatedAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="showStudentDetail(row)">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="total-info" v-if="courseScores.length > 0">
        <div class="total-item">
          <span class="label">班级平均成绩：</span>
          <span class="value">{{ classAverageScore.toFixed(2) }}</span>
        </div>
        <div class="total-item">
          <span class="label">班级平均绩点：</span>
          <span class="value">{{ classAverageGpa.toFixed(2) }}</span>
        </div>
        <div class="total-item">
          <span class="label">优秀率：</span>
          <span class="value">{{ excellentRate.toFixed(2) }}%</span>
        </div>
        <div class="total-item">
          <span class="label">及格率：</span>
          <span class="value">{{ passRate.toFixed(2) }}%</span>
        </div>
      </div>
    </el-card>

    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>成绩分析</span>
        </div>
      </template>
      <div id="scoreChart" ref="scoreChart" style="width: 100%; height: 400px;"></div>
    </el-card>

    <!-- 学生成绩详情对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="学生成绩详情"
      width="600px"
    >
      <div class="student-detail">
        <el-descriptions :column="1" border>
          <el-descriptions-item label="学生姓名">{{ selectedStudent.student.name }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedStudent.student.username }}</el-descriptions-item>
          <el-descriptions-item label="课程名称">{{ getCourseName(selectedCourseId) }}</el-descriptions-item>
          <el-descriptions-item label="成绩">{{ selectedStudent.score }}</el-descriptions-item>
          <el-descriptions-item label="等级">{{ selectedStudent.grade }}</el-descriptions-item>
          <el-descriptions-item label="绩点">{{ selectedStudent.gpa }}</el-descriptions-item>
          <el-descriptions-item label="更新时间">{{ formatDate(selectedStudent.updatedAt) }}</el-descriptions-item>
          <el-descriptions-item label="评语">
            <el-input
              v-model="studentComment"
              type="textarea"
              rows="4"
              placeholder="请输入评语"
            ></el-input>
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveComment">保存评语</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import axios from 'axios'
import * as echarts from 'echarts'

export default {
  data() {
    return {
      courses: [
        {
          id: 1,
          courseName: '高等数学',
          courseCode: 'MATH101',
          credits: 4
        },
        {
          id: 2,
          courseName: '大学英语',
          courseCode: 'ENGL101',
          credits: 3
        },
        {
          id: 3,
          courseName: '计算机基础',
          courseCode: 'CS101',
          credits: 4
        },
        {
          id: 4,
          courseName: '大学物理',
          courseCode: 'PHYS101',
          credits: 4
        }
      ],
      classes: [
        {
          id: 1,
          name: '2025届01班'
        },
        {
          id: 2,
          name: '2025届02班'
        }
      ],
      selectedCourseId: 1,
      selectedClassId: 1,
      allScores: [
        // 2025届01班成绩
        {
          id: 1,
          student: {
            id: 1,
            name: '赵六',
            username: '20250101'
          },
          classId: 1,
          score: 85,
          grade: 'A',
          gpa: 3.5,
          updatedAt: new Date().toISOString()
        },
        {
          id: 2,
          student: {
            id: 2,
            name: '钱七',
            username: '20250102'
          },
          classId: 1,
          score: 78,
          grade: 'B+',
          gpa: 3.0,
          updatedAt: new Date().toISOString()
        },
        {
          id: 3,
          student: {
            id: 3,
            name: '孙八',
            username: '20250103'
          },
          classId: 1,
          score: 92,
          grade: 'A+',
          gpa: 4.0,
          updatedAt: new Date().toISOString()
        },
        // 2025届02班成绩
        {
          id: 4,
          student: {
            id: 4,
            name: '周九',
            username: '20250201'
          },
          classId: 2,
          score: 65,
          grade: 'C',
          gpa: 2.0,
          updatedAt: new Date().toISOString()
        },
        {
          id: 5,
          student: {
            id: 5,
            name: '吴十',
            username: '20250202'
          },
          classId: 2,
          score: 88,
          grade: 'A',
          gpa: 3.5,
          updatedAt: new Date().toISOString()
        },
        {
          id: 6,
          student: {
            id: 6,
            name: '郑一',
            username: '20250203'
          },
          classId: 2,
          score: 75,
          grade: 'B',
          gpa: 2.5,
          updatedAt: new Date().toISOString()
        }
      ],
      courseScores: [],
      chart: null,
      dialogVisible: false,
      selectedStudent: {},
      studentComment: ''
    }
  },
  computed: {
    classAverageScore() {
      if (this.courseScores.length === 0) return 0
      const totalScore = this.courseScores.reduce((sum, score) => sum + score.score, 0)
      return totalScore / this.courseScores.length
    },
    classAverageGpa() {
      if (this.courseScores.length === 0) return 0
      const totalGpa = this.courseScores.reduce((sum, score) => sum + score.gpa, 0)
      return totalGpa / this.courseScores.length
    },
    excellentRate() {
      if (this.courseScores.length === 0) return 0
      const excellentCount = this.courseScores.filter(score => score.score >= 90).length
      return (excellentCount / this.courseScores.length) * 100
    },
    passRate() {
      if (this.courseScores.length === 0) return 0
      const passCount = this.courseScores.filter(score => score.score >= 60).length
      return (passCount / this.courseScores.length) * 100
    }
  },
  mounted() {
    this.loadCourses()
    this.loadClassScores()
    // 从URL参数中获取课程ID
    const courseId = this.$route.query.courseId
    if (courseId) {
      this.selectedCourseId = courseId
      this.loadCourseScores()
    }
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.dispose()
    }
  },
  methods: {
    loadCourses() {
      // 使用本地模拟数据
    },
    loadCourseScores() {
      if (!this.selectedCourseId) return
      // 这里可以根据选择的课程ID过滤成绩数据
      this.loadClassScores()
    },
    loadClassScores() {
      if (!this.selectedClassId) return
      // 根据选择的班级ID过滤成绩数据
      this.courseScores = this.allScores.filter(score => score.classId === parseInt(this.selectedClassId))
      this.initChart()
    },
    handleScoreChange(row) {
      // 根据分数计算等级和绩点
      if (row.score >= 90) {
        row.grade = 'A+'
        row.gpa = 4.0
      } else if (row.score >= 85) {
        row.grade = 'A'
        row.gpa = 3.5
      } else if (row.score >= 80) {
        row.grade = 'A-'
        row.gpa = 3.0
      } else if (row.score >= 75) {
        row.grade = 'B+'
        row.gpa = 2.5
      } else if (row.score >= 70) {
        row.grade = 'B'
        row.gpa = 2.0
      } else if (row.score >= 65) {
        row.grade = 'C'
        row.gpa = 1.5
      } else if (row.score >= 60) {
        row.grade = 'D'
        row.gpa = 1.0
      } else {
        row.grade = 'F'
        row.gpa = 0
      }
      row.updatedAt = new Date().toISOString()
      this.$message.success('成绩更新成功')
      this.initChart() // 更新图表
    },
    initChart() {
      if (!this.courseScores.length) return

      const chartDom = this.$refs.scoreChart
      this.chart = echarts.init(chartDom)

      const studentNames = this.courseScores.map(score => score.student.name)
      const scoreValues = this.courseScores.map(score => score.score)

      // 检查当前是否为深色模式
      const isDarkMode = document.documentElement.classList.contains('dark')
      const textColor = isDarkMode ? '#ffffff' : '#303133'

      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          formatter: function(params) {
            return params[0].name + '<br/>' + params[0].marker + params[0].seriesName + ': ' + params[0].value
          }
        },
        legend: {
          data: ['学生成绩'],
          textStyle: {
            color: textColor
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: studentNames,
          axisLabel: {
            rotate: 45,
            color: textColor
          },
          axisLine: {
            lineStyle: {
              color: textColor
            }
          }
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100,
          axisLabel: {
            color: textColor
          },
          axisLine: {
            lineStyle: {
              color: textColor
            }
          },
          splitLine: {
            lineStyle: {
              color: isDarkMode ? '#333333' : '#ebeef5'
            }
          }
        },
        series: [
          {
            name: '学生成绩',
            type: 'bar',
            data: scoreValues,
            itemStyle: {
              color: function(params) {
                const score = scoreValues[params.dataIndex]
                if (score >= 90) return '#67c23a'
                if (score >= 80) return '#409eff'
                if (score >= 70) return '#e6a23c'
                if (score >= 60) return '#f56c6c'
                return '#909399'
              }
            },
            label: {
              show: true,
              position: 'top',
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 'bold'
            },
            emphasis: {
              itemStyle: {
                color: function(params) {
                  const score = scoreValues[params.dataIndex]
                  if (score >= 90) return '#85ce61'
                  if (score >= 80) return '#66b1ff'
                  if (score >= 70) return '#ebb563'
                  if (score >= 60) return '#f78989'
                  return '#a6a9ad'
                }
              },
              focus: 'series',
              blurScope: 'coordinateSystem'
            }
          }
        ]
      }

      this.chart.setOption(option)

      window.addEventListener('resize', () => {
        this.chart.resize()
      })
    },
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleString()
    },
    showStudentDetail(row) {
      this.selectedStudent = row
      this.studentComment = row.comment || ''
      this.dialogVisible = true
    },
    saveComment() {
      this.selectedStudent.comment = this.studentComment
      this.$message.success('评语保存成功')
      this.dialogVisible = false
    },
    getCourseName(courseId) {
      const course = this.courses.find(c => c.id === parseInt(courseId))
      return course ? course.courseName : ''
    }
  }
}
</script>

<style scoped>
.scores {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-primary);
  transition: var(--transition);
}

.selectors {
  display: flex;
  align-items: center;
}

.total-info {
  display: flex;
  justify-content: flex-end;
  gap: 30px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
  transition: var(--transition);
}

.total-item {
  display: flex;
  align-items: center;
}

.label {
  font-weight: bold;
  margin-right: 10px;
  color: var(--text-secondary);
  transition: var(--transition);
}

.value {
  color: var(--text-primary);
  font-size: 16px;
  transition: var(--transition);
}

/* 响应式调整 */
@media screen and (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .selectors {
    width: 100%;
    justify-content: space-between;
  }
  
  .selectors .el-select {
    flex: 1;
  }
  
  .total-info {
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }
}
</style>
