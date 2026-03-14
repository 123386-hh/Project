<template>
  <div class="schedule">
    <el-card class="schedule-card">
      <template #header>
        <div class="card-header">
          <span>课程表查询</span>
          <div class="week-selector">
            <el-select v-model="selectedWeek" placeholder="选择周次" @change="loadWeekSchedule">
              <el-option
                v-for="week in weeks"
                :key="week"
                :label="`第${week}周`"
                :value="week"
              />
            </el-select>
          </div>
        </div>
      </template>
      <div class="schedule-content">
        <table class="schedule-table">
          <thead>
            <tr>
              <th>时间</th>
              <th v-for="day in days" :key="day.id">{{ day.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(timeSlot, timeIndex) in timeSlots" :key="timeSlot.id">
              <td class="time-slot">{{ timeSlot.display }}</td>
              <td v-for="(day, dayIndex) in days" :key="day.id" class="course-cell">
                <div v-for="course in getCoursesForTimeSlot(dayIndex, timeIndex)" :key="course.id" :class="['course-item', getCourseTypeClass(course.name)]">
                  <div class="course-name">{{ course.name }}</div>
                  <div class="course-info">{{ course.classroom }} | {{ course.students }}人</div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </el-card>
  </div>
</template>

<script>
import { scheduleData, getTeacherSchedule, formatScheduleForDisplay } from '@/data/scheduleData.js'

export default {
  data() {
    return {
      selectedWeek: 1,
      weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      days: scheduleData.days,
      timeSlots: scheduleData.timeSlots,
      teacherId: 'T001', // 默认李明老师的ID
      userInfo: {},
      schedule: []
    }
  },
  mounted() {
    // 从localStorage获取当前登录的教师信息
    const userInfoStr = localStorage.getItem('userInfo')
    if (userInfoStr) {
      this.userInfo = JSON.parse(userInfoStr)
      // 根据教师姓名映射到对应的教师ID
      this.teacherId = this.getTeacherIdByName(this.userInfo.name)
    }
    this.loadSchedule()
    // 监听localStorage变化
    window.addEventListener('storage', this.handleStorageChange)
    // 监听自定义事件
    window.addEventListener('scheduleDataChanged', this.handleScheduleDataChanged)
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.handleStorageChange)
    window.removeEventListener('scheduleDataChanged', this.handleScheduleDataChanged)
  },
  methods: {
    handleStorageChange(event) {
      if (event.key === 'scheduleData') {
        this.loadSchedule()
      }
    },
    handleScheduleDataChanged() {
      this.loadSchedule()
    },
    // 根据教师姓名获取教师ID
    getTeacherIdByName(name) {
      const teacherMap = {
        '李明': 'T001',
        '王二': 'T002',
        '张三': 'T003',
        '李四': 'T004',
        '王五': 'T005',
        '赵六': 'T006',
        '孙七': 'T007'
      }
      return teacherMap[name] || 'T001'
    },
    loadSchedule() {
      // 从统一数据源加载教师课程表，传入当前选择的周次
      const rawSchedule = getTeacherSchedule(this.teacherId, this.selectedWeek)
      this.schedule = formatScheduleForDisplay(rawSchedule, true)
    },
    loadWeekSchedule() {
      // 根据选择的周次加载对应周的课程表
      this.loadSchedule()
    },
    getCoursesForTimeSlot(dayIndex, timeIndex) {
      if (!this.schedule[dayIndex]) return []
      const course = this.schedule[dayIndex][timeIndex]
      return course ? [course] : []
    },
    getCourseTypeClass(courseName) {
      const lowerName = courseName.toLowerCase()
      if (lowerName.includes('数学')) {
        return 'math'
      } else if (lowerName.includes('英语')) {
        return 'english'
      } else if (lowerName.includes('物理')) {
        return 'physics'
      } else if (lowerName.includes('计算机') || lowerName.includes('电脑')) {
        return 'computer'
      }
      return ''
    }
  }
}
</script>

<style scoped>
.schedule {
  width: 100%;
  min-height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-primary);
  padding: 10px 0;
}

.week-selector {
  display: flex;
  align-items: center;
}

.schedule-content {
  margin-top: 20px;
  overflow-x: auto;
}

.schedule-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background-color: var(--bg-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.schedule-table th,
.schedule-table td {
  padding: 18px 12px;
  text-align: center;
  border: 1px solid var(--border-color);
  position: relative;
}

.schedule-table th {
  background: linear-gradient(135deg, var(--bg-card-header) 0%, var(--bg-secondary) 100%);
  color: var(--text-primary);
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.time-slot {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%);
  font-weight: 600;
  color: white;
  font-size: 13px;
  min-width: 100px;
}

.course-cell {
  min-height: 120px;
  vertical-align: top;
  background-color: var(--bg-secondary);
}

.course-item {
  background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
  color: white;
  padding: 12px;
  border-radius: 8px;
  margin: 8px;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.course-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.6s ease;
}

.course-item:hover::before {
  left: 100%;
}

.course-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.4);
  background: linear-gradient(135deg, #66b1ff 0%, #409eff 100%);
}

.course-name {
  font-weight: 600;
  margin-bottom: 6px;
  font-size: 14px;
  line-height: 1.4;
}

.course-info {
  font-size: 12px;
  opacity: 0.9;
  line-height: 1.3;
}

/* 不同类型课程的颜色 */
.course-item.math {
  background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
}

.course-item.math:hover {
  background: linear-gradient(135deg, #85ce61 0%, #67c23a 100%);
  box-shadow: 0 4px 16px rgba(103, 194, 58, 0.4);
}

.course-item.english {
  background: linear-gradient(135deg, #e6a23c 0%, #ebb563 100%);
}

.course-item.english:hover {
  background: linear-gradient(135deg, #ebb563 0%, #e6a23c 100%);
  box-shadow: 0 4px 16px rgba(230, 162, 60, 0.4);
}

.course-item.physics {
  background: linear-gradient(135deg, #f56c6c 0%, #f78989 100%);
}

.course-item.physics:hover {
  background: linear-gradient(135deg, #f78989 0%, #f56c6c 100%);
  box-shadow: 0 4px 16px rgba(245, 108, 108, 0.4);
}

.course-item.computer {
  background: linear-gradient(135deg, #909399 0%, #a6a9ad 100%);
}

.course-item.computer:hover {
  background: linear-gradient(135deg, #a6a9ad 0%, #909399 100%);
  box-shadow: 0 4px 16px rgba(144, 147, 153, 0.4);
}

/* 响应式调整 */
@media screen and (max-width: 1200px) {
  .schedule-table th,
  .schedule-table td {
    padding: 14px 8px;
  }
  
  .course-item {
    padding: 10px;
    margin: 6px;
  }
  
  .course-name {
    font-size: 13px;
  }
  
  .course-info {
    font-size: 11px;
  }
  
  .time-slot {
    font-size: 12px;
  }
}

@media screen and (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .schedule-table {
    font-size: 13px;
  }
  
  .schedule-table th,
  .schedule-table td {
    padding: 10px 6px;
  }
  
  .time-slot {
    font-size: 11px;
    min-width: 80px;
  }
  
  .course-cell {
    min-height: 100px;
  }
  
  .course-item {
    padding: 8px;
    margin: 4px;
  }
  
  .course-name {
    font-size: 12px;
  }
  
  .course-info {
    font-size: 10px;
  }
}

/* 滚动条样式 */
.schedule-content::-webkit-scrollbar {
  height: 8px;
}

.schedule-content::-webkit-scrollbar-track {
  background: var(--bg-secondary);
  border-radius: 4px;
}

.schedule-content::-webkit-scrollbar-thumb {
  background: var(--primary-color);
  border-radius: 4px;
}

.schedule-content::-webkit-scrollbar-thumb:hover {
  background: var(--primary-hover);
}
</style>
