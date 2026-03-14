// 统一的课程表数据存储
// 这个数据会被学生端、教师端和管理员端共享使用

const STORAGE_KEY = 'scheduleData'
const DATA_VERSION = '3' // 数据版本号，修改后递增以强制更新

// 生成单周课程表（每周不同）
function generateWeeklySchedule(weekNum) {
  // 基于周数生成不同的课程安排
  const patterns = [
    // 第1周 pattern
    {
      student: [
        [{ courseId: 1, classroomId: 'C201', students: 45 }, null, { courseId: 3, classroomId: 'C202', students: 45 }, { courseId: 4, classroomId: 'C101', students: 45 }],
        [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, { courseId: 8, classroomId: 'GYM', students: 45 }],
        [{ courseId: 5, classroomId: 'C201', students: 40 }, { courseId: 6, classroomId: 'C301', students: 45 }, { courseId: 7, classroomId: 'C202', students: 45 }, null],
        [null, null, { courseId: 1, classroomId: 'C201', students: 45 }, null],
        [{ courseId: 2, classroomId: 'C301', students: 45 }, null, null, { courseId: 3, classroomId: 'C202', students: 45 }]
      ],
      teachers: {
        'T001': [[{ courseId: 1, classroomId: 'C201', students: 45 }, null, null, { courseId: 5, classroomId: 'C201', students: 40 }], [null, { courseId: 1, classroomId: 'C201', students: 45 }, null, null], [null, null, { courseId: 5, classroomId: 'C201', students: 40 }, null], [{ courseId: 9, classroomId: 'C201', students: 38 }, null, null, null], [null, { courseId: 9, classroomId: 'C201', students: 38 }, null, null]],
        'T002': [[null, null, { courseId: 2, classroomId: 'C301', students: 45 }, null], [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, null], [null, null, null, null], [null, null, null, { courseId: 2, classroomId: 'C301', students: 45 }], [{ courseId: 2, classroomId: 'C301', students: 45 }, null, null, null]],
        'T003': [[null, null, null, { courseId: 3, classroomId: 'C202', students: 45 }], [null, null, null, null], [{ courseId: 3, classroomId: 'C202', students: 45 }, null, null, null], [null, { courseId: 3, classroomId: 'C202', students: 45 }, null, null], [null, null, { courseId: 3, classroomId: 'C202', students: 45 }, null]],
        'T004': [[null, { courseId: 4, classroomId: 'C101', students: 45 }, null, null], [null, null, { courseId: 4, classroomId: 'C101', students: 45 }, null], [null, null, null, null], [null, null, null, { courseId: 4, classroomId: 'C101', students: 45 }], [null, null, null, null]],
        'T005': [[null, null, null, null], [{ courseId: 6, classroomId: 'C301', students: 45 }, null, null, null], [null, null, null, null], [null, null, { courseId: 6, classroomId: 'C301', students: 45 }, null], [null, { courseId: 6, classroomId: 'C301', students: 45 }, null, null]],
        'T006': [[null, { courseId: 7, classroomId: 'C202', students: 45 }, null, null], [null, null, null, null], [null, null, null, { courseId: 7, classroomId: 'C202', students: 45 }], [null, null, null, null], [null, null, { courseId: 7, classroomId: 'C202', students: 45 }, null]],
        'T007': [[null, null, null, null], [null, null, { courseId: 8, classroomId: 'GYM', students: 45 }, null], [null, null, null, null], [{ courseId: 8, classroomId: 'GYM', students: 45 }, null, null, null], [null, null, null, null]]
      }
    },
    // 第2周 pattern
    {
      student: [
        [{ courseId: 2, classroomId: 'C301', students: 45 }, { courseId: 1, classroomId: 'C201', students: 45 }, null, null],
        [{ courseId: 3, classroomId: 'C202', students: 45 }, null, { courseId: 4, classroomId: 'C101', students: 45 }, null],
        [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, { courseId: 8, classroomId: 'GYM', students: 45 }],
        [{ courseId: 5, classroomId: 'C201', students: 40 }, null, { courseId: 6, classroomId: 'C301', students: 45 }, null],
        [null, null, { courseId: 7, classroomId: 'C202', students: 45 }, { courseId: 1, classroomId: 'C201', students: 45 }]
      ],
      teachers: {
        'T001': [[{ courseId: 1, classroomId: 'C201', students: 45 }, null, null, null], [null, null, null, { courseId: 1, classroomId: 'C201', students: 45 }], [null, null, null, null], [{ courseId: 5, classroomId: 'C201', students: 40 }, null, null, { courseId: 1, classroomId: 'C201', students: 45 }], [null, null, { courseId: 5, classroomId: 'C201', students: 40 }, null]],
        'T002': [[{ courseId: 2, classroomId: 'C301', students: 45 }, null, null, null], [null, null, null, null], [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, null], [null, null, null, null], [null, null, null, null]],
        'T003': [[null, null, null, null], [{ courseId: 3, classroomId: 'C202', students: 45 }, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, { courseId: 3, classroomId: 'C202', students: 45 }, null]],
        'T004': [[null, null, null, null], [null, null, { courseId: 4, classroomId: 'C101', students: 45 }, null], [null, null, null, null], [null, null, null, null], [null, null, null, { courseId: 4, classroomId: 'C101', students: 45 }]],
        'T005': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, { courseId: 6, classroomId: 'C301', students: 45 }, null], [null, null, null, null]],
        'T006': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, { courseId: 7, classroomId: 'C202', students: 45 }, null]],
        'T007': [[null, null, null, null], [null, null, null, null], [null, null, null, { courseId: 8, classroomId: 'GYM', students: 45 }], [null, null, null, null], [null, null, null, null]]
      }
    },
    // 第3周 pattern
    {
      student: [
        [null, { courseId: 3, classroomId: 'C202', students: 45 }, { courseId: 2, classroomId: 'C301', students: 45 }, null],
        [null, null, { courseId: 1, classroomId: 'C201', students: 45 }, { courseId: 5, classroomId: 'C201', students: 40 }],
        [{ courseId: 4, classroomId: 'C101', students: 45 }, null, null, { courseId: 6, classroomId: 'C301', students: 45 }],
        [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, { courseId: 8, classroomId: 'GYM', students: 45 }],
        [{ courseId: 7, classroomId: 'C202', students: 45 }, null, { courseId: 3, classroomId: 'C202', students: 45 }, null]
      ],
      teachers: {
        'T001': [[null, null, null, null], [null, null, { courseId: 1, classroomId: 'C201', students: 45 }, { courseId: 5, classroomId: 'C201', students: 40 }], [null, null, null, null], [null, null, null, null], [null, null, null, null]],
        'T002': [[null, null, { courseId: 2, classroomId: 'C301', students: 45 }, null], [null, null, null, null], [null, null, null, null], [null, { courseId: 2, classroomId: 'C301', students: 45 }, null, null], [null, null, null, null]],
        'T003': [[null, { courseId: 3, classroomId: 'C202', students: 45 }, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, { courseId: 3, classroomId: 'C202', students: 45 }, null]],
        'T004': [[null, null, null, null], [null, null, null, null], [{ courseId: 4, classroomId: 'C101', students: 45 }, null, null, null], [null, null, null, null], [null, null, null, null]],
        'T005': [[null, null, null, null], [null, null, null, null], [null, null, null, { courseId: 6, classroomId: 'C301', students: 45 }], [null, null, null, null], [null, null, null, null]],
        'T006': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, null], [{ courseId: 7, classroomId: 'C202', students: 45 }, null, null, null]],
        'T007': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, { courseId: 8, classroomId: 'GYM', students: 45 }], [null, null, null, null]]
      }
    },
    // 第4周 pattern
    {
      student: [
        [{ courseId: 5, classroomId: 'C201', students: 40 }, null, null, { courseId: 2, classroomId: 'C301', students: 45 }],
        [{ courseId: 6, classroomId: 'C301', students: 45 }, { courseId: 3, classroomId: 'C202', students: 45 }, null, null],
        [null, { courseId: 1, classroomId: 'C201', students: 45 }, { courseId: 4, classroomId: 'C101', students: 45 }, null],
        [{ courseId: 7, classroomId: 'C202', students: 45 }, null, null, { courseId: 2, classroomId: 'C301', students: 45 }],
        [null, { courseId: 8, classroomId: 'GYM', students: 45 }, null, { courseId: 1, classroomId: 'C201', students: 45 }]
      ],
      teachers: {
        'T001': [[{ courseId: 5, classroomId: 'C201', students: 40 }, null, null, null], [null, null, null, null], [null, { courseId: 1, classroomId: 'C201', students: 45 }, null, null], [null, null, null, null], [null, null, null, { courseId: 1, classroomId: 'C201', students: 45 }]],
        'T002': [[null, null, null, { courseId: 2, classroomId: 'C301', students: 45 }], [null, null, null, null], [null, null, null, null], [null, null, null, { courseId: 2, classroomId: 'C301', students: 45 }], [null, null, null, null]],
        'T003': [[null, null, null, null], [null, { courseId: 3, classroomId: 'C202', students: 45 }, null, null], [null, null, { courseId: 3, classroomId: 'C202', students: 45 }, null], [null, null, null, null], [null, null, null, null]],
        'T004': [[null, null, null, null], [null, null, null, null], [null, null, { courseId: 4, classroomId: 'C101', students: 45 }, null], [null, null, null, null], [null, null, null, null]],
        'T005': [[null, null, null, null], [{ courseId: 6, classroomId: 'C301', students: 45 }, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, null]],
        'T006': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [{ courseId: 7, classroomId: 'C202', students: 45 }, null, null, null], [null, null, null, null]],
        'T007': [[null, null, null, null], [null, null, null, null], [null, null, null, null], [null, null, null, null], [null, { courseId: 8, classroomId: 'GYM', students: 45 }, null, null]]
      }
    }
  ]
  
  const patternIndex = (weekNum - 1) % patterns.length
  return patterns[patternIndex]
}

// 默认数据
const defaultData = {
  courses: [
    { id: 1, name: '高等数学', teacher: '李明', teacherId: 'T001', credits: 4 },
    { id: 2, name: '大学英语', teacher: '王二', teacherId: 'T002', credits: 3 },
    { id: 3, name: '计算机基础', teacher: '张三', teacherId: 'T003', credits: 4 },
    { id: 4, name: '大学物理', teacher: '李四', teacherId: 'T004', credits: 4 },
    { id: 5, name: '线性代数', teacher: '李明', teacherId: 'T001', credits: 3 },
    { id: 6, name: '大学语文', teacher: '王五', teacherId: 'T005', credits: 2 },
    { id: 7, name: '思想道德修养', teacher: '赵六', teacherId: 'T006', credits: 2 },
    { id: 8, name: '体育', teacher: '孙七', teacherId: 'T007', credits: 1 },
    { id: 9, name: '概率论', teacher: '李明', teacherId: 'T001', credits: 3 }
  ],
  classrooms: [
    { id: 'C201', name: '教1-201', capacity: 50 },
    { id: 'C301', name: '教1-301', capacity: 50 },
    { id: 'C202', name: '教2-201', capacity: 60 },
    { id: 'C101', name: '教3-101', capacity: 80 },
    { id: 'GYM', name: '体育馆', capacity: 100 }
  ],
  timeSlots: [
    { id: 1, name: '第1-2节', startTime: '08:00', endTime: '09:40', display: '08:00-09:40' },
    { id: 2, name: '第3-4节', startTime: '10:00', endTime: '11:40', display: '10:00-11:40' },
    { id: 3, name: '第5-6节', startTime: '14:00', endTime: '15:40', display: '14:00-15:40' },
    { id: 4, name: '第7-8节', startTime: '16:00', endTime: '17:40', display: '16:00-17:40' }
  ],
  days: [
    { id: 1, name: '周一', english: 'Monday' },
    { id: 2, name: '周二', english: 'Tuesday' },
    { id: 3, name: '周三', english: 'Wednesday' },
    { id: 4, name: '周四', english: 'Thursday' },
    { id: 5, name: '周五', english: 'Friday' }
  ],
  studentSchedule: [
    // 周一 - 3节课
    [
      { courseId: 1, classroomId: 'C201', students: 45 },
      null,
      { courseId: 3, classroomId: 'C202', students: 45 },
      { courseId: 4, classroomId: 'C101', students: 45 }
    ],
    // 周二 - 2节课
    [
      null,
      { courseId: 2, classroomId: 'C301', students: 45 },
      null,
      { courseId: 8, classroomId: 'GYM', students: 45 }
    ],
    // 周三 - 4节课（满课）
    [
      { courseId: 5, classroomId: 'C201', students: 40 },
      { courseId: 6, classroomId: 'C301', students: 45 },
      { courseId: 7, classroomId: 'C202', students: 45 },
      null
    ],
    // 周四 - 1节课
    [
      null,
      null,
      { courseId: 1, classroomId: 'C201', students: 45 },
      null
    ],
    // 周五 - 2节课
    [
      { courseId: 2, classroomId: 'C301', students: 45 },
      null,
      null,
      { courseId: 3, classroomId: 'C202', students: 45 }
    ]
  ],
  teacherSchedules: {
    'T001': [
      // 周一
      [
        { courseId: 1, classroomId: 'C201', students: 45 },
        null,
        null,
        { courseId: 5, classroomId: 'C201', students: 40 }
      ],
      // 周二
      [
        null,
        { courseId: 1, classroomId: 'C201', students: 45 },
        null,
        null
      ],
      // 周三
      [
        null,
        null,
        { courseId: 5, classroomId: 'C201', students: 40 },
        null
      ],
      // 周四
      [
        { courseId: 9, classroomId: 'C201', students: 38 },
        null,
        null,
        null
      ],
      // 周五
      [
        null,
        { courseId: 9, classroomId: 'C201', students: 38 },
        null,
        null
      ]
    ],
    'T002': [
      // 周一
      [
        null,
        null,
        { courseId: 2, classroomId: 'C301', students: 45 },
        null
      ],
      // 周二
      [
        null,
        { courseId: 2, classroomId: 'C301', students: 45 },
        null,
        null
      ],
      // 周三 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周四
      [
        null,
        null,
        null,
        { courseId: 2, classroomId: 'C301', students: 45 }
      ],
      // 周五
      [
        { courseId: 2, classroomId: 'C301', students: 45 },
        null,
        null,
        null
      ]
    ],
    'T003': [
      // 周一
      [
        null,
        null,
        null,
        { courseId: 3, classroomId: 'C202', students: 45 }
      ],
      // 周二 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周三
      [
        { courseId: 3, classroomId: 'C202', students: 45 },
        null,
        null,
        null
      ],
      // 周四
      [
        null,
        { courseId: 3, classroomId: 'C202', students: 45 },
        null,
        null
      ],
      // 周五
      [
        null,
        null,
        { courseId: 3, classroomId: 'C202', students: 45 },
        null
      ]
    ],
    'T004': [
      // 周一
      [
        null,
        { courseId: 4, classroomId: 'C101', students: 45 },
        null,
        null
      ],
      // 周二
      [
        null,
        null,
        { courseId: 4, classroomId: 'C101', students: 45 },
        null
      ],
      // 周三 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周四
      [
        null,
        null,
        null,
        { courseId: 4, classroomId: 'C101', students: 45 }
      ],
      // 周五 - 没课
      [
        null,
        null,
        null,
        null
      ]
    ],
    'T005': [
      // 周一 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周二
      [
        { courseId: 6, classroomId: 'C301', students: 45 },
        null,
        null,
        null
      ],
      // 周三 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周四
      [
        null,
        null,
        { courseId: 6, classroomId: 'C301', students: 45 },
        null
      ],
      // 周五
      [
        null,
        { courseId: 6, classroomId: 'C301', students: 45 },
        null,
        null
      ]
    ],
    'T006': [
      // 周一
      [
        null,
        { courseId: 7, classroomId: 'C202', students: 45 },
        null,
        null
      ],
      // 周二 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周三
      [
        null,
        null,
        null,
        { courseId: 7, classroomId: 'C202', students: 45 }
      ],
      // 周四 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周五
      [
        null,
        null,
        { courseId: 7, classroomId: 'C202', students: 45 },
        null
      ]
    ],
    'T007': [
      // 周一 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周二
      [
        null,
        null,
        { courseId: 8, classroomId: 'GYM', students: 45 },
        null
      ],
      // 周三 - 没课
      [
        null,
        null,
        null,
        null
      ],
      // 周四
      [
        { courseId: 8, classroomId: 'GYM', students: 45 },
        null,
        null,
        null
      ],
      // 周五 - 没课
      [
        null,
        null,
        null,
        null
      ]
    ]
  }
}

// 从localStorage加载数据
function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const storedVersion = localStorage.getItem(STORAGE_KEY + '_version')
    if (stored && storedVersion === DATA_VERSION) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load schedule data from localStorage:', error)
  }
  return null
}

// 保存数据到localStorage
function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    localStorage.setItem(STORAGE_KEY + '_version', DATA_VERSION)
    // 触发自定义事件，通知其他组件
    const event = new CustomEvent('scheduleDataChanged')
    window.dispatchEvent(event)
  } catch (error) {
    console.error('Failed to save schedule data to localStorage:', error)
  }
}

// 初始化数据
let scheduleData = loadFromStorage()
if (!scheduleData) {
  scheduleData = { ...defaultData }
  saveToStorage(scheduleData)
}

// 导出的数据对象
const scheduleDataProxy = new Proxy(scheduleData, {
  set(target, property, value) {
    target[property] = value
    saveToStorage(target)
    return true
  }
})

// 导出代理对象，确保所有修改都会保存到localStorage
export { scheduleDataProxy as scheduleData }

// 辅助函数：获取课程详细信息
export function getCourseById(courseId) {
  return scheduleData.courses.find(c => c.id === courseId) || null
}

// 辅助函数：获取教室详细信息
export function getClassroomById(classroomId) {
  return scheduleData.classrooms.find(c => c.id === classroomId) || null
}

// 辅助函数：获取教师课程表（支持多周）
export function getTeacherSchedule(teacherId, weekNum = 1) {
  const weeklyData = generateWeeklySchedule(weekNum)
  return weeklyData.teachers[teacherId] || []
}

// 辅助函数：获取学生完整课程表（支持多周）
export function getStudentSchedule(weekNum = 1) {
  const weeklyData = generateWeeklySchedule(weekNum)
  return weeklyData.student
}

// 辅助函数：将课程表数据转换为显示格式
export function formatScheduleForDisplay(schedule, isTeacher = false) {
  return schedule.map((daySchedule, dayIndex) => {
    return daySchedule.map((courseSlot, timeIndex) => {
      if (!courseSlot) return null
      
      const course = getCourseById(courseSlot.courseId)
      const classroom = getClassroomById(courseSlot.classroomId)
      const timeSlot = scheduleData.timeSlots[timeIndex]
      const day = scheduleData.days[dayIndex]
      
      if (!course || !classroom) return null
      
      if (isTeacher) {
        return {
          id: `${dayIndex}-${timeIndex}`,
          name: course.name,
          classroom: classroom.name,
          students: courseSlot.students,
          day: day.name,
          time: timeSlot.display,
          courseId: course.id
        }
      } else {
        return {
          id: `${dayIndex}-${timeIndex}`,
          name: course.name,
          teacher: course.teacher,
          location: classroom.name,
          day: day.name,
          time: timeSlot.display,
          courseId: course.id
        }
      }
    })
  })
}

// 辅助函数：检查课程时间冲突
export function checkTimeConflict(schedule, dayIndex, timeIndex, excludeCourseId = null) {
  const daySchedule = schedule[dayIndex]
  if (!daySchedule) return false
  
  const slot = daySchedule[timeIndex]
  if (!slot) return false
  
  if (excludeCourseId && slot.courseId === excludeCourseId) return false
  
  return true
}

// 辅助函数：更新课程表
export function updateSchedule(scheduleType, identifier, dayIndex, timeIndex, courseData) {
  let targetSchedule
  
  if (scheduleType === 'student') {
    targetSchedule = scheduleData.studentSchedule
  } else if (scheduleType === 'teacher') {
    targetSchedule = scheduleData.teacherSchedules[identifier]
  }
  
  if (!targetSchedule) return false
  
  if (!targetSchedule[dayIndex]) {
    // 创建新数组以触发Proxy
    targetSchedule[dayIndex] = []
  }
  
  // 创建新数组以触发Proxy
  const newDaySchedule = [...targetSchedule[dayIndex]]
  newDaySchedule[timeIndex] = courseData
  targetSchedule[dayIndex] = newDaySchedule
  
  saveToStorage(scheduleData)
  return true
}

// 辅助函数：删除课程
export function deleteSchedule(scheduleType, identifier, dayIndex, timeIndex) {
  let targetSchedule
  
  if (scheduleType === 'student') {
    targetSchedule = scheduleData.studentSchedule
  } else if (scheduleType === 'teacher') {
    targetSchedule = scheduleData.teacherSchedules[identifier]
  }
  
  if (!targetSchedule || !targetSchedule[dayIndex]) return false
  
  // 创建新数组以触发Proxy
  const newDaySchedule = [...targetSchedule[dayIndex]]
  newDaySchedule[timeIndex] = null
  targetSchedule[dayIndex] = newDaySchedule
  
  saveToStorage(scheduleData)
  return true
}

// 辅助函数：重置课程表数据
export function resetScheduleData() {
  scheduleData.studentSchedule = JSON.parse(JSON.stringify(defaultData.studentSchedule))
  scheduleData.teacherSchedules = JSON.parse(JSON.stringify(defaultData.teacherSchedules))
  saveToStorage(scheduleData)
}
