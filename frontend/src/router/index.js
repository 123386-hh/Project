import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/student',
    name: 'Student',
    component: () => import('../views/student/Layout.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'StudentDashboard',
        component: () => import('../views/student/Dashboard.vue')
      },
      {
        path: 'scores',
        name: 'StudentScores',
        component: () => import('../views/student/Scores.vue')
      },
      {
        path: 'schedule',
        name: 'StudentSchedule',
        component: () => import('../views/student/Schedule.vue')
      },
      {
        path: 'schedule/week',
        name: 'StudentScheduleWeek',
        component: () => import('../views/student/Schedule.vue')
      },
      {
        path: 'schedule/semester',
        name: 'StudentScheduleSemester',
        component: () => import('../views/student/Schedule.vue')
      },
      {
        path: 'courses',
        name: 'StudentCourses',
        component: () => import('../views/student/Courses.vue')
      },
      {
        path: 'courses/list',
        name: 'StudentCoursesList',
        component: () => import('../views/student/Courses.vue')
      },
      {
        path: 'courses/teachers',
        name: 'StudentCoursesTeachers',
        component: () => import('../views/student/Courses.vue')
      },
      {
        path: 'courses/detail/:id',
        name: 'StudentCourseDetail',
        component: () => import('../views/student/CourseDetail.vue')
      },
      {
        path: 'notes',
        name: 'StudentNotes',
        component: () => import('../views/student/Notes.vue')
      },
      {
        path: 'inbox',
        name: 'StudentInbox',
        component: () => import('../views/student/Inbox.vue')
      },
      {
        path: 'profile',
        name: 'StudentProfile',
        component: () => import('../views/student/Profile.vue')
      }
    ]
  },
  {
    path: '/teacher',
    name: 'Teacher',
    component: () => import('../views/teacher/Layout.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'TeacherDashboard',
        component: () => import('../views/teacher/Dashboard.vue')
      },
      {
        path: 'courses',
        name: 'TeacherCourses',
        component: () => import('../views/teacher/Courses.vue')
      },
      {
        path: 'courses/list',
        name: 'TeacherCoursesList',
        component: () => import('../views/teacher/Courses.vue')
      },
      {
        path: 'courses/add',
        name: 'TeacherCoursesAdd',
        component: () => import('../views/teacher/Courses.vue')
      },
      {
        path: 'courses/detail/:id',
        name: 'TeacherCourseDetail',
        component: () => import('../views/teacher/CourseDetail.vue')
      },
      {
        path: 'schedule',
        name: 'TeacherSchedule',
        component: () => import('../views/teacher/Schedule.vue')
      },
      {
        path: 'schedule/week',
        name: 'TeacherScheduleWeek',
        component: () => import('../views/teacher/Schedule.vue')
      },
      {
        path: 'schedule/semester',
        name: 'TeacherScheduleSemester',
        component: () => import('../views/teacher/Schedule.vue')
      },
      {
        path: 'scores',
        name: 'TeacherScores',
        component: () => import('../views/teacher/Scores.vue')
      },
      {
        path: 'scores/input',
        name: 'TeacherScoresInput',
        component: () => import('../views/teacher/Scores.vue')
      },
      {
        path: 'scores/query',
        name: 'TeacherScoresQuery',
        component: () => import('../views/teacher/Scores.vue')
      },
      {
        path: 'notes',
        name: 'TeacherNotes',
        component: () => import('../views/teacher/Notes.vue')
      },
      {
        path: 'assignments',
        name: 'TeacherAssignments',
        component: () => import('../views/teacher/Assignments.vue')
      },
      {
        path: 'resources',
        name: 'TeacherResources',
        component: () => import('../views/teacher/Resources.vue')
      },
      {
        path: 'inbox',
        name: 'TeacherInbox',
        component: () => import('../views/teacher/Inbox.vue')
      },
      {
        path: 'profile',
        name: 'TeacherProfile',
        component: () => import('../views/teacher/Profile.vue')
      }
    ]
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/admin/Layout.vue'),
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('../views/admin/Dashboard.vue')
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('../views/admin/Users.vue')
      },
      {
        path: 'courses',
        name: 'AdminCourses',
        component: () => import('../views/admin/Courses.vue')
      },
      {
        path: 'schedule',
        name: 'AdminSchedule',
        component: () => import('../views/admin/Schedule.vue')
      },
      {
        path: 'scores',
        name: 'AdminScores',
        component: () => import('../views/admin/Scores.vue')
      },
      {
        path: 'notes',
        name: 'AdminNotes',
        component: () => import('../views/admin/Notes.vue')
      },
      {
        path: 'logs',
        name: 'AdminLogs',
        component: () => import('../views/admin/Logs.vue')
      },
      {
        path: 'inbox',
        name: 'AdminInbox',
        component: () => import('../views/admin/Inbox.vue')
      },
      {
        path: 'profile',
        name: 'AdminProfile',
        component: () => import('../views/admin/Profile.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userInfo = localStorage.getItem('userInfo')
  const isAuthenticated = !!userInfo

  // 不需要认证的路由
  if (to.path === '/login' || to.path === '/register') {
    next()
    return
  }

  // 需要认证的路由
  if (!isAuthenticated) {
    next('/login')
    return
  }

  // 检查角色权限
  try {
    const user = JSON.parse(userInfo)
    const role = user.role

    // 学生只能访问学生路由
    if (role === 'STUDENT' && !to.path.startsWith('/student')) {
      next('/student/dashboard')
      return
    }

    // 教师只能访问教师路由
    if (role === 'TEACHER' && !to.path.startsWith('/teacher') && !to.path.startsWith('/student')) {
      next('/teacher/dashboard')
      return
    }

    // 管理员可以访问所有路由
    next()
  } catch (e) {
    localStorage.removeItem('userInfo')
    next('/login')
  }
})

export default router
