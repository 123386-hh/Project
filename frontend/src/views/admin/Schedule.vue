<template>
  <div class="admin-schedule">
    <el-card shadow="hover" class="schedule-card">
      <template #header>
        <div class="card-header">
          <span>课程表管理</span>
          <div class="header-actions">
            <el-radio-group v-model="scheduleType" @change="handleScheduleTypeChange">
              <el-radio-button label="student">学生课程表</el-radio-button>
              <el-radio-button label="teacher">教师课程表</el-radio-button>
            </el-radio-group>
            <el-select v-model="selectedWeek" placeholder="选择周次" @change="loadSchedule">
              <el-option
                v-for="week in weeks"
                :key="week"
                :label="`第${week}周`"
                :value="week"
              />
            </el-select>
            <el-button type="primary" @click="handleAddSchedule">
              <el-icon><Plus /></el-icon>
              <span>添加排课</span>
            </el-button>
          </div>
        </div>
      </template>

      <!-- 教师选择器 -->
      <div class="teacher-selector" v-if="scheduleType === 'teacher'">
        <el-select v-model="selectedTeacher" placeholder="选择教师" @change="handleTeacherChange">
          <el-option
            v-for="teacher in teachers"
            :key="teacher.id"
            :label="teacher.name"
            :value="teacher.id"
          />
        </el-select>
      </div>

      <!-- 课程表展示 -->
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
                  <div class="course-info" v-if="scheduleType === 'student'">
                    {{ course.teacher }} | {{ course.location }}
                  </div>
                  <div class="course-info" v-else>
                    {{ course.classroom }} | {{ course.students }}人
                  </div>
                  <div class="course-actions">
                    <el-button type="primary" size="small" @click="handleEditCourse(dayIndex, timeIndex, course)">
                      <el-icon><Edit /></el-icon>
                    </el-button>
                    <el-button type="danger" size="small" @click="handleDeleteCourse(dayIndex, timeIndex)">
                      <el-icon><Delete /></el-icon>
                    </el-button>
                  </div>
                </div>
                <div v-if="!getCoursesForTimeSlot(dayIndex, timeIndex).length" class="empty-cell">
                  <el-button type="primary" size="small" @click="handleAddCourse(dayIndex, timeIndex)">
                    <el-icon><Plus /></el-icon>
                    添加
                  </el-button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </el-card>

    <!-- 添加/编辑课程对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="scheduleForm" :rules="rules" ref="scheduleFormRef">
        <el-form-item label="课程" prop="courseId">
          <el-select v-model="scheduleForm.courseId" placeholder="请选择课程">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.name"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="教室" prop="classroomId">
          <el-select v-model="scheduleForm.classroomId" placeholder="请选择教室">
            <el-option
              v-for="classroom in classrooms"
              :key="classroom.id"
              :label="classroom.name"
              :value="classroom.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="学生人数" prop="students">
          <el-input-number v-model="scheduleForm.students" :min="1" :max="100" />
        </el-form-item>
        <el-form-item label="星期" prop="dayIndex">
          <el-select v-model="scheduleForm.dayIndex" placeholder="请选择星期" disabled>
            <el-option
              v-for="day in days"
              :key="day.id"
              :label="day.name"
              :value="day.id - 1"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="时间段" prop="timeIndex">
          <el-select v-model="scheduleForm.timeIndex" placeholder="请选择时间段" disabled>
            <el-option
              v-for="timeSlot in timeSlots"
              :key="timeSlot.id"
              :label="timeSlot.display"
              :value="timeSlot.id - 1"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import {
  scheduleData,
  getStudentSchedule,
  getTeacherSchedule,
  formatScheduleForDisplay,
  updateSchedule,
  deleteSchedule,
  getCourseById,
  getClassroomById
} from '@/data/scheduleData.js'

export default {
  name: 'AdminSchedule',
  components: {
    Plus,
    Edit,
    Delete
  },
  setup() {
    const scheduleType = ref('student')
    const selectedTeacher = ref('T001')
    const dialogVisible = ref(false)
    const dialogTitle = ref('添加课程')
    const isEdit = ref(false)
    const scheduleFormRef = ref(null)
    
    const scheduleForm = reactive({
      courseId: null,
      classroomId: null,
      students: 45,
      dayIndex: 0,
      timeIndex: 0
    })

    const rules = {
      courseId: [{ required: true, message: '请选择课程', trigger: 'change' }],
      classroomId: [{ required: true, message: '请选择教室', trigger: 'change' }],
      students: [{ required: true, message: '请输入学生人数', trigger: 'blur' }]
    }

    const days = scheduleData.days
    const timeSlots = scheduleData.timeSlots
    const courses = scheduleData.courses
    const classrooms = scheduleData.classrooms
    const teachers = [
      { id: 'T001', name: '李明' },
      { id: 'T002', name: '王二' },
      { id: 'T003', name: '张三' },
      { id: 'T004', name: '李四' },
      { id: 'T005', name: '王五' },
      { id: 'T006', name: '赵六' },
      { id: 'T007', name: '孙七' }
    ]
    const weeks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
    const selectedWeek = ref(1)

    const currentSchedule = ref([])

    const loadSchedule = () => {
      let rawSchedule
      if (scheduleType.value === 'student') {
        rawSchedule = getStudentSchedule(selectedWeek.value)
        currentSchedule.value = formatScheduleForDisplay(rawSchedule, false)
      } else {
        rawSchedule = getTeacherSchedule(selectedTeacher.value, selectedWeek.value)
        currentSchedule.value = formatScheduleForDisplay(rawSchedule, true)
      }
    }

    const handleScheduleTypeChange = () => {
      loadSchedule()
    }

    const handleTeacherChange = () => {
      loadSchedule()
    }

    const getCoursesForTimeSlot = (dayIndex, timeIndex) => {
      if (!currentSchedule.value[dayIndex]) return []
      const course = currentSchedule.value[dayIndex][timeIndex]
      return course ? [course] : []
    }

    const handleAddCourse = (dayIndex, timeIndex) => {
      isEdit.value = false
      dialogTitle.value = '添加课程'
      Object.assign(scheduleForm, {
        courseId: null,
        classroomId: null,
        students: 45,
        dayIndex: dayIndex,
        timeIndex: timeIndex
      })
      dialogVisible.value = true
    }

    const handleEditCourse = (dayIndex, timeIndex, course) => {
      isEdit.value = true
      dialogTitle.value = '编辑课程'
      
      // 查找原始数据
      let rawSchedule
      if (scheduleType.value === 'student') {
        rawSchedule = getStudentSchedule(selectedWeek.value)
      } else {
        rawSchedule = getTeacherSchedule(selectedTeacher.value, selectedWeek.value)
      }
      
      const rawCourse = rawSchedule[dayIndex][timeIndex]
      
      Object.assign(scheduleForm, {
        courseId: rawCourse.courseId,
        classroomId: rawCourse.classroomId,
        students: rawCourse.students,
        dayIndex: dayIndex,
        timeIndex: timeIndex
      })
      dialogVisible.value = true
    }

    const handleDeleteCourse = (dayIndex, timeIndex) => {
      ElMessageBox.confirm('确定要删除这个课程安排吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const identifier = scheduleType.value === 'teacher' ? selectedTeacher.value : null
        const success = deleteSchedule(scheduleType.value, identifier, dayIndex, timeIndex)
        if (success) {
          ElMessage.success('删除成功')
          loadSchedule()
        } else {
          ElMessage.error('删除失败')
        }
      }).catch(() => {
        // 取消删除
      })
    }

    const handleSubmit = () => {
      scheduleFormRef.value.validate((valid) => {
        if (valid) {
          const courseData = {
            courseId: scheduleForm.courseId,
            classroomId: scheduleForm.classroomId,
            students: scheduleForm.students
          }
          
          const identifier = scheduleType.value === 'teacher' ? selectedTeacher.value : null
          const success = updateSchedule(
            scheduleType.value,
            identifier,
            scheduleForm.dayIndex,
            scheduleForm.timeIndex,
            courseData
          )
          
          if (success) {
            ElMessage.success(isEdit.value ? '编辑成功' : '添加成功')
            dialogVisible.value = false
            loadSchedule()
          } else {
            ElMessage.error('操作失败')
          }
        }
      })
    }

    const handleAddSchedule = () => {
      // 默认添加到第一个空位
      handleAddCourse(0, 0)
    }

    onMounted(() => {
      loadSchedule()
    })

    return {
      scheduleType,
      selectedTeacher,
      dialogVisible,
      dialogTitle,
      scheduleForm,
      scheduleFormRef,
      rules,
      days,
      timeSlots,
      courses,
      classrooms,
      teachers,
      weeks,
      selectedWeek,
      handleScheduleTypeChange,
      handleTeacherChange,
      getCoursesForTimeSlot,
      handleAddCourse,
      handleEditCourse,
      handleDeleteCourse,
      handleSubmit,
      handleAddSchedule
    }
  }
}
</script>

<style scoped>
.admin-schedule {
  padding: 20px 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  gap: 15px;
  align-items: center;
}

.teacher-selector {
  margin: 20px 0;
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
}

.schedule-table th,
.schedule-table td {
  padding: 15px;
  text-align: center;
  border: 1px solid var(--border-color);
}

.schedule-table th {
  background-color: var(--bg-card-header);
  color: var(--text-primary);
  font-weight: bold;
}

.time-slot {
  background-color: var(--bg-card-header);
  font-weight: bold;
  color: var(--text-primary);
}

.course-cell {
  min-height: 100px;
  vertical-align: top;
}

.course-item {
  background-color: var(--primary-color);
  color: white;
  padding: 8px;
  border-radius: 4px;
  margin-bottom: 8px;
}

.course-name {
  font-weight: bold;
  margin-bottom: 4px;
}

.course-info {
  font-size: 12px;
  opacity: 0.9;
  margin-bottom: 8px;
}

.course-actions {
  display: flex;
  gap: 5px;
  justify-content: center;
}

.empty-cell {
  padding: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* 响应式调整 */
@media screen and (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .header-actions {
    flex-direction: column;
    width: 100%;
  }
  
  .schedule-table th,
  .schedule-table td {
    padding: 8px;
  }
}
</style>
