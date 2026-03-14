<template>
  <div class="scores">
    <el-card class="score-card">
      <template #header>
        <div class="card-header">
          <span>成绩查询</span>
        </div>
      </template>
      <el-table :data="scores" style="width: 100%">
        <el-table-column prop="course.courseName" label="课程名称" width="200" />
        <el-table-column prop="course.courseCode" label="课程代码" width="120" />
        <el-table-column prop="course.credits" label="学分" width="80" />
        <el-table-column prop="course.teacher" label="任课教师" width="120" />
        <el-table-column prop="score" label="成绩" width="100">
          <template #default="{ row }">
            <span :class="{ 'score-warning': row.score < 60 }">{{ row.score }}</span>
            <el-tooltip v-if="row.score < 60" content="不合格" placement="top">
              <el-icon class="fail-warning-icon"><Warning /></el-icon>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="classAverage" label="班级平均" width="80" />
        <el-table-column prop="gradeAverage" label="年级平均" width="80" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="gpa" label="绩点" width="80" />
      </el-table>
      <div class="total-info" v-if="scores.length > 0">
        <div class="total-item">
          <span class="label">总学分：</span>
          <span class="value">{{ totalCredits }}</span>
        </div>
        <div class="total-item">
          <span class="label">平均成绩：</span>
          <span class="value">{{ averageScore.toFixed(2) }}</span>
        </div>
        <div class="total-item">
          <span class="label">平均绩点：</span>
          <span class="value">{{ gpa.toFixed(2) }}</span>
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

    <el-card class="analysis-card">
      <template #header>
        <div class="card-header">
          <span>成绩内容分析</span>
        </div>
      </template>
      <div class="analysis-content">
        <el-row :gutter="20">
          <el-col :span="8">
            <div class="analysis-item">
              <h4>成绩分布</h4>
              <ul>
                <li>优秀（90分以上）：{{ excellentCount }}门</li>
                <li>良好（80-89分）：{{ goodCount }}门</li>
                <li>中等（70-79分）：{{ averageCount }}门</li>
                <li>及格（60-69分）：{{ passCount }}门</li>
                <li>不及格（60分以下）：{{ failCount }}门</li>
              </ul>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="analysis-item">
              <h4>课程表现</h4>
              <ul>
                <li>最高分课程：{{ highestCourse }}</li>
                <li>最低分课程：{{ lowestCourse }}</li>
                <li>平均分最高课程：{{ highestAverageCourse }}</li>
                <li>平均分最低课程：{{ lowestAverageCourse }}</li>
              </ul>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="analysis-item">
              <h4>与班级对比</h4>
              <ul>
                <li>高于班级平均分：{{ aboveClassAverageCount }}门</li>
                <li>低于班级平均分：{{ belowClassAverageCount }}门</li>
                <li>班级排名：{{ classRank }}/{{ classTotal }}</li>
                <li>年级排名：{{ gradeRank }}/{{ gradeTotal }}</li>
              </ul>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>

    <el-card class="advice-card" v-if="failedCourses.length > 0">
      <template #header>
        <div class="card-header">
          <span>学习建议</span>
        </div>
      </template>
      <div class="advice-content">
        <div v-for="course in failedCourses" :key="course.id" class="advice-item">
          <h4 class="course-name">{{ course.course.courseName }} ({{ course.score }}分)</h4>
          <div class="advice-details">
            <h5>复习建议：</h5>
            <ul>
              <li v-for="(item, index) in course.advice.studyTips" :key="index">{{ item }}</li>
            </ul>
            <h5>推荐资料：</h5>
            <ul>
              <li v-for="(item, index) in course.advice.resources" :key="index">{{ item }}</li>
            </ul>
            <h5 v-if="course.score < 60">补考提醒：</h5>
            <p v-if="course.score < 60" class="makeup-exam-info">{{ course.advice.makeupExamInfo }}</p>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'
import * as echarts from 'echarts'
import { Warning } from '@element-plus/icons-vue'

export default {
  components: {
    Warning
  },
  data() {
    return {
      scores: [
        {
          id: 1,
          course: {
            courseName: '高等数学',
            courseCode: 'MATH101',
            credits: 4,
            teacher: '李明'
          },
          score: 85,
          classAverage: 75,
          gradeAverage: 70,
          grade: 'A',
          gpa: 3.5
        },
        {
          id: 2,
          course: {
            courseName: '大学英语',
            courseCode: 'ENGL101',
            credits: 3,
            teacher: '王二'
          },
          score: 78,
          classAverage: 72,
          gradeAverage: 68,
          grade: 'B+',
          gpa: 3.0
        },
        {
          id: 3,
          course: {
            courseName: '计算机基础',
            courseCode: 'CS101',
            credits: 4,
            teacher: '张三'
          },
          score: 92,
          classAverage: 80,
          gradeAverage: 75,
          grade: 'A+',
          gpa: 4.0
        },
        {
          id: 4,
          course: {
            courseName: '大学物理',
            courseCode: 'PHYS101',
            credits: 4,
            teacher: '李四'
          },
          score: 58,
          classAverage: 68,
          gradeAverage: 65,
          grade: 'D',
          gpa: 1.0
        },
        {
          id: 5,
          course: {
            courseName: '线性代数',
            courseCode: 'MATH201',
            credits: 3,
            teacher: '李明'
          },
          score: 88,
          classAverage: 76,
          gradeAverage: 72,
          grade: 'A',
          gpa: 3.5
        },
        {
          id: 6,
          course: {
            courseName: '大学语文',
            courseCode: 'CHN101',
            credits: 2,
            teacher: '王五'
          },
          score: 90,
          classAverage: 78,
          gradeAverage: 74,
          grade: 'A+',
          gpa: 4.0
        },
        {
          id: 7,
          course: {
            courseName: '思想道德修养',
            courseCode: 'POL101',
            credits: 2,
            teacher: '赵六'
          },
          score: 82,
          classAverage: 75,
          gradeAverage: 70,
          grade: 'B+',
          gpa: 3.0
        }
      ],
      chart: null
    }
  },
  computed: {
    totalCredits() {
      return this.scores.reduce((sum, score) => sum + score.course.credits, 0)
    },
    averageScore() {
      if (this.scores.length === 0) return 0
      const totalScore = this.scores.reduce((sum, score) => sum + score.score, 0)
      return totalScore / this.scores.length
    },
    gpa() {
      if (this.scores.length === 0) return 0
      const totalCredits = this.totalCredits
      const weightedSum = this.scores.reduce((sum, score) => sum + (score.gpa * score.course.credits), 0)
      return totalCredits > 0 ? weightedSum / totalCredits : 0
    },
    excellentCount() {
      return this.scores.filter(score => score.score >= 90).length
    },
    goodCount() {
      return this.scores.filter(score => score.score >= 80 && score.score < 90).length
    },
    averageCount() {
      return this.scores.filter(score => score.score >= 70 && score.score < 80).length
    },
    passCount() {
      return this.scores.filter(score => score.score >= 60 && score.score < 70).length
    },
    failCount() {
      return this.scores.filter(score => score.score < 60).length
    },
    highestCourse() {
      if (this.scores.length === 0) return '无'
      const highest = this.scores.reduce((max, score) => score.score > max.score ? score : max, this.scores[0])
      return highest.course.courseName
    },
    lowestCourse() {
      if (this.scores.length === 0) return '无'
      const lowest = this.scores.reduce((min, score) => score.score < min.score ? score : min, this.scores[0])
      return lowest.course.courseName
    },
    highestAverageCourse() {
      if (this.scores.length === 0) return '无'
      const highest = this.scores.reduce((max, score) => score.classAverage > max.classAverage ? score : max, this.scores[0])
      return highest.course.courseName
    },
    lowestAverageCourse() {
      if (this.scores.length === 0) return '无'
      const lowest = this.scores.reduce((min, score) => score.classAverage < min.classAverage ? score : min, this.scores[0])
      return lowest.course.courseName
    },
    aboveClassAverageCount() {
      return this.scores.filter(score => score.score > score.classAverage).length
    },
    belowClassAverageCount() {
      return this.scores.filter(score => score.score < score.classAverage).length
    },
    classRank() {
      // 模拟班级排名
      return Math.floor(Math.random() * 10) + 1
    },
    classTotal() {
      // 模拟班级总人数
      return 45
    },
    gradeRank() {
      // 模拟年级排名
      return Math.floor(Math.random() * 100) + 1
    },
    gradeTotal() {
      // 模拟年级总人数
      return 300
    },
    failedCourses() {
      return this.scores.filter(score => score.score < 60).map(course => {
        let advice = {
          studyTips: [],
          resources: [],
          makeupExamInfo: ''
        }

        // 根据课程名称生成不同的学习建议
        switch(course.course.courseName) {
          case '大学物理':
            advice = {
              studyTips: [
                '重点复习牛顿运动定律和动量守恒定律',
                '多做力学计算题，加强解题能力',
                '关注热力学部分的基本概念和公式',
                '建议每周至少花6小时复习物理',
                '参加学校组织的物理辅导课'
              ],
              resources: [
                '《大学物理》教材（张三主编）',
                '物理学习题集（李四编著）',
                'MOOC平台上的大学物理课程',
                '物理实验视频教程',
                '历年补考真题集'
              ],
              makeupExamInfo: '补考时间：2026年3月20日 14:00-16:00，地点：教学楼301教室。请提前15分钟到达考场，携带学生证和身份证。补考合格后成绩登记为60分。'
            }
            break
          default:
            advice = {
              studyTips: [
                '认真复习课程的基本概念和知识点',
                '多做练习题，巩固所学内容',
                '向老师和同学请教不懂的问题',
                '制定合理的复习计划',
                '保持良好的学习态度和作息时间'
              ],
              resources: [
                '课程教材',
                '课堂笔记',
                '同学的复习资料',
                '网络学习资源',
                '历年考试真题'
              ],
              makeupExamInfo: '具体补考时间和地点将由教务处另行通知，请关注学校通知。'
            }
        }

        return {
          ...course,
          advice
        }
      })
    }
  },
  mounted() {
    this.initChart()
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.dispose()
    }
  },
  methods: {
    initChart() {
      if (!this.scores.length) return

      const chartDom = this.$refs.scoreChart
      this.chart = echarts.init(chartDom)

      const courseNames = this.scores.map(score => score.course.courseName)
      const scoreValues = this.scores.map(score => score.score)
      const classAverages = this.scores.map(score => score.classAverage)
      const gradeAverages = this.scores.map(score => score.gradeAverage)

      const textColor = '#000000' // 统一设置为黑色

      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          formatter: function(params) {
            let result = params[0].name + '<br/>'
            params.forEach(item => {
              result += item.marker + item.seriesName + ': ' + item.value + '<br/>'
            })
            return result
          }
        },
        legend: {
          data: ['个人成绩', '班级平均分', '年级平均分'],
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
          data: courseNames,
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
              color: '#ebeef5'
            }
          }
        },
        series: [
          {
            name: '个人成绩',
            type: 'bar',
            data: scoreValues,
            itemStyle: {
              color: '#409eff',
              borderRadius: [5, 5, 0, 0]
            },
            label: {
              show: true,
              position: 'top',
              color: textColor,
              fontSize: 12,
              fontWeight: 'bold'
            },
            emphasis: {
              itemStyle: {
                color: '#66b1ff'
              },
              focus: 'series',
              blurScope: 'coordinateSystem',
              scale: true
            }
          },
          {
            name: '班级平均分',
            type: 'line',
            data: classAverages,
            itemStyle: {
              color: '#67c23a'
            },
            lineStyle: {
              type: 'dashed'
            },
            symbol: 'circle',
            symbolSize: 8,
            label: {
              show: true,
              position: 'top',
              color: textColor,
              fontSize: 12,
              fontWeight: 'bold'
            },
            emphasis: {
              focus: 'series',
              blurScope: 'coordinateSystem'
            }
          },
          {
            name: '年级平均分',
            type: 'line',
            data: gradeAverages,
            itemStyle: {
              color: '#e6a23c'
            },
            lineStyle: {
              type: 'dashed'
            },
            symbol: 'circle',
            symbolSize: 8,
            label: {
              show: true,
              position: 'top',
              color: textColor,
              fontSize: 12,
              fontWeight: 'bold'
            },
            emphasis: {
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
  color: #000000;
}

.score-warning {
  color: #f56c6c;
  font-weight: bold;
}

.fail-warning-icon {
  color: #f56c6c;
  margin-left: 5px;
  font-size: 16px;
  cursor: pointer;
}

.total-info {
  display: flex;
  justify-content: flex-end;
  gap: 30px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.total-item {
  display: flex;
  align-items: center;
}

.label {
  font-weight: bold;
  margin-right: 10px;
  color: #606266;
}

.value {
  color: #000000;
  font-size: 16px;
}

.analysis-content {
  margin-top: 20px;
}

.analysis-item {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 8px;
}

.analysis-item h4 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #409eff;
  font-size: 16px;
}

.analysis-item ul {
  margin: 0;
  padding-left: 20px;
}

.analysis-item li {
  margin-bottom: 8px;
  color: #606266;
}

.advice-card {
  margin-top: 20px;
}

.advice-content {
  margin-top: 20px;
}

.advice-item {
  background-color: #f5f7fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  border-left: 4px solid #f56c6c;
}

.course-name {
  margin-top: 0;
  margin-bottom: 15px;
  color: #f56c6c;
  font-size: 18px;
}

.advice-details h5 {
  margin-top: 15px;
  margin-bottom: 10px;
  color: #409eff;
  font-size: 14px;
}

.advice-details ul {
  margin: 0;
  padding-left: 20px;
}

.advice-details li {
  margin-bottom: 8px;
  color: #606266;
  line-height: 1.4;
}

.makeup-exam-info {
  color: #f56c6c;
  font-weight: bold;
  margin-top: 10px;
  padding: 10px;
  background-color: #fef0f0;
  border-radius: 4px;
}

/* 响应式调整 */
@media screen and (max-width: 768px) {
  .total-info {
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }
  
  .analysis-content .el-row {
    flex-direction: column;
  }
  
  .analysis-content .el-col {
    width: 100%;
    margin-bottom: 20px;
  }
  
  .advice-item {
    padding: 15px;
  }
}
</style>
