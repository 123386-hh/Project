<template>
  <div class="courses-container">
    <el-card class="courses-card">
      <template #header>
        <div class="card-header">
          <h2>课程选修</h2>
        </div>
      </template>
      
      <!-- 推荐课程 -->
      <div class="recommended-courses">
        <h3>推荐课程</h3>
        <el-table :data="recommendedCourses" style="width: 100%" stripe>
          <el-table-column prop="courseName" label="课程名称" width="200" />
          <el-table-column prop="courseCode" label="课程代码" width="120" />
          <el-table-column prop="credits" label="学分" width="80" />
          <el-table-column prop="teacher" label="任课教师" width="120" />
          <el-table-column prop="description" label="课程描述" show-overflow-tooltip />
          <el-table-column label="推荐理由" width="200" show-overflow-tooltip>
            <template #default="scope">
              <span>{{ scope.row.reason }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100">
            <template #default="scope">
              <el-button type="primary" size="small" @click="selectCourse(scope.row)">
                选修
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      
      <!-- 可选课程 -->
      <div class="available-courses" style="margin-top: 30px;">
        <h3>可选课程</h3>
        <el-input
          v-model="searchQuery"
          placeholder="搜索课程"
          style="width: 300px; margin-bottom: 20px;"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-table :data="filteredCourses" style="width: 100%" stripe>
          <el-table-column prop="courseName" label="课程名称" width="200" />
          <el-table-column prop="courseCode" label="课程代码" width="120" />
          <el-table-column prop="credits" label="学分" width="80" />
          <el-table-column prop="teacher" label="任课教师" width="120" />
          <el-table-column prop="description" label="课程描述" show-overflow-tooltip />
          <el-table-column label="操作" width="100">
            <template #default="scope">
              <el-button type="primary" size="small" @click="selectCourse(scope.row)">
                选修
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      
      <!-- 已选课程 -->
      <div class="selected-courses" style="margin-top: 30px;">
        <h3>已选课程</h3>
        <el-table :data="selectedCourses" style="width: 100%" stripe>
          <el-table-column prop="courseName" label="课程名称" width="200" />
          <el-table-column prop="courseCode" label="课程代码" width="120" />
          <el-table-column prop="credits" label="学分" width="80" />
          <el-table-column prop="teacher" label="任课教师" width="120" />
          <el-table-column label="操作" width="100">
            <template #default="scope">
              <el-button type="danger" size="small" @click="dropCourse(scope.row)">
                退选
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="total-credits" style="margin-top: 20px; text-align: right;">
          <span class="label">已选学分：</span>
          <span class="value">{{ totalCredits }} 学分</span>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { Search } from '@element-plus/icons-vue'

export default {
  components: {
    Search
  },
  data() {
    return {
      searchQuery: '',
      availableCourses: [
        {
          id: 1,
          courseName: '园林设计',
          courseCode: 'LAND101',
          credits: 3,
          teacher: '陈静',
          description: '学习园林设计的基本原理和实践技巧，包括景观规划、植物配置等',
          prerequisite: '无'
        },
        {
          id: 2,
          courseName: '电影鉴赏',
          courseCode: 'FILM101',
          credits: 2,
          teacher: '刘洋',
          description: '欣赏和分析经典电影作品，了解电影艺术的发展历程和表现手法',
          prerequisite: '无'
        },
        {
          id: 3,
          courseName: '摄影基础',
          courseCode: 'PHOT101',
          credits: 2,
          teacher: '王芳',
          description: '学习摄影的基本技术，包括构图、光线运用、后期处理等',
          prerequisite: '无'
        },
        {
          id: 4,
          courseName: '音乐欣赏',
          courseCode: 'MUS101',
          credits: 2,
          teacher: '张伟',
          description: '欣赏不同风格的音乐作品，了解音乐的基本理论和历史',
          prerequisite: '无'
        },
        {
          id: 5,
          courseName: '书法入门',
          courseCode: 'CAL101',
          credits: 2,
          teacher: '李华',
          description: '学习中国书法的基本技法，掌握楷书、行书的书写方法',
          prerequisite: '无'
        },
        {
          id: 6,
          courseName: '绘画基础',
          courseCode: 'ART101',
          credits: 3,
          teacher: '赵敏',
          description: '学习绘画的基本技巧，包括素描、色彩运用等',
          prerequisite: '无'
        },
        {
          id: 7,
          courseName: '心理学导论',
          courseCode: 'PSY101',
          credits: 3,
          teacher: '孙丽',
          description: '介绍心理学的基本概念和理论，了解人类行为和心理过程',
          prerequisite: '无'
        },
        {
          id: 8,
          courseName: '旅游地理',
          courseCode: 'GEO101',
          credits: 2,
          teacher: '周杰',
          description: '学习世界各地的地理知识和旅游资源，培养旅游规划能力',
          prerequisite: '无'
        }
      ],
      selectedCourses: [
        {
          id: 9,
          courseName: '体育与健康',
          courseCode: 'PE101',
          credits: 2,
          teacher: '吴强'
        },
        {
          id: 10,
          courseName: '创新创业',
          courseCode: 'INNO101',
          credits: 2,
          teacher: '郑明'
        }
      ],
      recommendedCourses: []
    }
  },
  computed: {
    filteredCourses() {
      if (!this.searchQuery) {
        return this.availableCourses
      }
      return this.availableCourses.filter(course => {
        return course.courseName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
               course.courseCode.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
               course.teacher.toLowerCase().includes(this.searchQuery.toLowerCase())
      })
    },
    totalCredits() {
      return this.selectedCourses.reduce((sum, course) => sum + course.credits, 0)
    }
  },
  mounted() {
    this.generateRecommendations()
  },
  methods: {
    generateRecommendations() {
      this.recommendedCourses = [
        {
          id: 1,
          courseName: '园林设计',
          courseCode: 'LAND101',
          credits: 3,
          teacher: '陈静',
          description: '学习园林设计的基本原理和实践技巧，包括景观规划、植物配置等',
          reason: '培养审美能力和空间设计思维，适合全面发展'
        },
        {
          id: 3,
          courseName: '摄影基础',
          courseCode: 'PHOT101',
          credits: 2,
          teacher: '王芳',
          description: '学习摄影的基本技术，包括构图、光线运用、后期处理等',
          reason: '提升艺术修养，记录生活美好瞬间'
        },
        {
          id: 6,
          courseName: '绘画基础',
          courseCode: 'ART101',
          credits: 3,
          teacher: '赵敏',
          description: '学习绘画的基本技巧，包括素描、色彩运用等',
          reason: '培养创造力和动手能力，适合艺术爱好者'
        }
      ]
    },
    selectCourse(course) {
      // 检查是否已选
      if (this.selectedCourses.some(c => c.id === course.id)) {
        this.$message.warning('您已经选修了该课程')
        return
      }
      
      // 检查学分是否超限
      if (this.totalCredits + course.credits > 25) {
        this.$message.warning('学分已达到上限，无法继续选修')
        return
      }
      
      // 添加到已选课程
      this.selectedCourses.push({
        id: course.id,
        courseName: course.courseName,
        courseCode: course.courseCode,
        credits: course.credits,
        teacher: course.teacher
      })
      
      // 从可选课程中移除
      this.availableCourses = this.availableCourses.filter(c => c.id !== course.id)
      
      // 从推荐课程中移除
      this.recommendedCourses = this.recommendedCourses.filter(c => c.id !== course.id)
      
      this.$message.success('课程选修成功')
    },
    dropCourse(course) {
      // 从已选课程中移除
      this.selectedCourses = this.selectedCourses.filter(c => c.id !== course.id)
      
      // 添加到可选课程
      const originalCourse = this.availableCourses.find(c => c.id === course.id) ||
                           this.recommendedCourses.find(c => c.id === course.id) ||
                           {
                             id: course.id,
                             courseName: course.courseName,
                             courseCode: course.courseCode,
                             credits: course.credits,
                             teacher: course.teacher,
                             description: ''
                           }
      
      this.availableCourses.push(originalCourse)
      
      // 重新生成推荐
      this.generateRecommendations()
      
      this.$message.success('课程退选成功')
    }
  }
}
</script>

<style scoped>
.courses-container {
  padding: 20px;
  width: 100%;
  min-height: calc(100vh - 120px);
}

.courses-card {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  min-height: 600px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  margin: 0;
  color: #409eff;
}

.recommended-courses,
.available-courses,
.selected-courses {
  margin-top: 20px;
}

.recommended-courses h3,
.available-courses h3,
.selected-courses h3 {
  margin-bottom: 15px;
  color: #303133;
  font-size: 16px;
}

.total-credits {
  font-size: 16px;
  font-weight: bold;
}

.label {
  color: #606266;
  margin-right: 10px;
}

.value {
  color: #409eff;
}
</style>