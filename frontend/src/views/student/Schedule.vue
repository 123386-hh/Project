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
                <div v-for="course in getCoursesForTimeSlot(dayIndex, timeIndex)" :key="course.id" class="course-item">
                  <div class="course-name">{{ course.name }}</div>
                  <div class="course-info">{{ course.teacher }} | {{ course.location }}</div>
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
import { scheduleData, getStudentSchedule, formatScheduleForDisplay } from '@/data/scheduleData.js'

export default {
  data() {
    return {
      selectedWeek: 1,
      weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      days: scheduleData.days,
      timeSlots: scheduleData.timeSlots,
      schedule: []
    }
  },
  mounted() {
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
    loadSchedule() {
      // 从统一数据源加载学生课程表，传入当前选择的周次
      const rawSchedule = getStudentSchedule(this.selectedWeek)
      this.schedule = formatScheduleForDisplay(rawSchedule, false)
    },
    loadWeekSchedule() {
      // 根据选择的周次加载对应周的课程表
      this.loadSchedule()
    },
    getCoursesForTimeSlot(dayIndex, timeIndex) {
      if (!this.schedule[dayIndex]) return []
      const course = this.schedule[dayIndex][timeIndex]
      return course ? [course] : []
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
  transition: var(--transition);
}

.week-selector {
  display: flex;
  align-items: center;
}

.schedule-content {
  margin-top: 20px;
}

.schedule-table {
  width: 100%;
  border-collapse: collapse;
  background-color: var(--bg-card);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: var(--transition);
}

.schedule-table th,
.schedule-table td {
  padding: 15px;
  text-align: center;
  border: 1px solid var(--border-color);
  transition: var(--transition);
}

.schedule-table th {
  background-color: var(--bg-card-header);
  color: var(--text-primary);
  font-weight: bold;
  transition: var(--transition);
}

.time-slot {
  background-color: var(--bg-card-header);
  font-weight: bold;
  color: var(--text-primary);
  transition: var(--transition);
}

.course-cell {
  min-height: 100px;
  vertical-align: top;
  transition: var(--transition);
}

.course-item {
  background-color: var(--primary-color);
  color: white;
  padding: 8px;
  border-radius: 4px;
  margin-bottom: 8px;
  transition: var(--transition);
}

.course-item:hover {
  background-color: var(--primary-hover);
  transition: var(--transition);
}

.course-name {
  font-weight: bold;
  margin-bottom: 4px;
  transition: var(--transition);
}

.course-info {
  font-size: 12px;
  opacity: 0.9;
  transition: var(--transition);
}

/* 响应式调整 */
@media screen and (max-width: 1200px) {
  .schedule-table th,
  .schedule-table td {
    padding: 10px;
  }
  
  .course-item {
    padding: 6px;
  }
  
  .course-name {
    font-size: 14px;
  }
  
  .course-info {
    font-size: 10px;
  }
}

@media screen and (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .schedule-table {
    font-size: 14px;
  }
  
  .schedule-table th,
  .schedule-table td {
    padding: 8px;
  }
  
  .time-slot {
    font-size: 12px;
  }
}
</style>