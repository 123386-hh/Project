<template>
  <div class="courses-container">
    <el-card class="courses-card">
      <template #header>
        <div class="card-header">
          <h2>课程管理</h2>
          <el-button type="primary" v-if="activeTab === '1'" @click="showAddCourseDialog">添加课程</el-button>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="课程列表">
          <el-table :data="courses" style="width: 100%">
            <el-table-column prop="name" label="课程名称" width="200"></el-table-column>
            <el-table-column prop="code" label="课程代码" width="120"></el-table-column>
            <el-table-column prop="credit" label="学分" width="80"></el-table-column>
            <el-table-column prop="class" label="授课班级" width="150"></el-table-column>
            <el-table-column prop="time" label="上课时间"></el-table-column>
            <el-table-column prop="location" label="上课地点" width="150"></el-table-column>
            <el-table-column label="操作">
              <template #default="scope">
                <el-button type="primary" size="small" @click="viewCourseDetail(scope.row.id)">查看详情</el-button>
                <el-button type="warning" size="small">修改</el-button>
                <el-button type="danger" size="small">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="添加课程">
          <el-form :model="courseForm" :rules="courseRules" ref="courseFormRef" label-width="120px">
            <el-form-item label="课程名称" prop="name">
              <el-input v-model="courseForm.name"></el-input>
            </el-form-item>
            <el-form-item label="课程代码" prop="code">
              <el-input v-model="courseForm.code"></el-input>
            </el-form-item>
            <el-form-item label="学分" prop="credit">
              <el-input v-model.number="courseForm.credit" type="number"></el-input>
            </el-form-item>
            <el-form-item label="授课班级" prop="class">
              <el-select v-model="courseForm.class" placeholder="选择班级">
                <el-option label="2025届01班" value="2025届01班"></el-option>
                <el-option label="2025届02班" value="2025届02班"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="上课时间" prop="time">
              <el-input v-model="courseForm.time"></el-input>
            </el-form-item>
            <el-form-item label="上课地点" prop="location">
              <el-input v-model="courseForm.location"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitCourse">提交</el-button>
              <el-button @click="resetCourse">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: '0',
      courseForm: {
        name: '',
        code: '',
        credit: '',
        class: '',
        time: '',
        location: ''
      },
      courseRules: {
        name: [
          { required: true, message: '请输入课程名称', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '请输入课程代码', trigger: 'blur' }
        ],
        credit: [
          { required: true, message: '请输入学分', trigger: 'blur' }
        ],
        class: [
          { required: true, message: '请选择授课班级', trigger: 'blur' }
        ],
        time: [
          { required: true, message: '请输入上课时间', trigger: 'blur' }
        ],
        location: [
          { required: true, message: '请输入上课地点', trigger: 'blur' }
        ]
      },
      courses: [
        {
          id: 1,
          name: '高等数学',
          code: 'MATH101',
          credit: 4,
          class: '2025届01班',
          time: '周一 1-2节, 周三 3-4节',
          location: '教学楼A101'
        },
        {
          id: 2,
          name: '大学英语',
          code: 'ENGL101',
          credit: 3,
          class: '2025届01班, 2025届02班',
          time: '周二 5-6节, 周四 7-8节',
          location: '教学楼B201'
        },
        {
          id: 3,
          name: '计算机基础',
          code: 'COMP101',
          credit: 4,
          class: '2025届02班',
          time: '周三 1-2节, 周五 3-4节',
          location: '实验楼C301'
        },
        {
          id: 4,
          name: '大学物理',
          code: 'PHYS101',
          credit: 4,
          class: '2025届01班',
          time: '周一 3-4节, 周四 1-2节',
          location: '实验楼D401'
        }
      ]
    }
  },
  methods: {
    viewCourseDetail(courseId) {
      this.$router.push(`/teacher/courses/detail/${courseId}`)
    },
    showAddCourseDialog() {
      this.courseForm = {
        name: '',
        code: '',
        credit: '',
        class: '',
        time: '',
        location: ''
      }
    },
    submitCourse() {
      this.$refs.courseFormRef.validate((valid) => {
        if (valid) {
          // 模拟添加课程
          this.courses.push({
            id: this.courses.length + 1,
            name: this.courseForm.name,
            code: this.courseForm.code,
            credit: this.courseForm.credit,
            class: this.courseForm.class,
            time: this.courseForm.time,
            location: this.courseForm.location
          })
          this.$message.success('课程添加成功')
          this.resetCourse()
        }
      })
    },
    resetCourse() {
      this.$refs.courseFormRef.resetFields()
    }
  }
}
</script>

<style scoped>
.courses-container {
  padding: 20px;
}

.courses-card {
  max-width: 1000px;
  margin: 0 auto;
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
</style>