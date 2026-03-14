<template>
  <div class="courses-list">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>课程列表</span>
        </div>
      </template>
      <el-table :data="courses" style="width: 100%">
        <el-table-column prop="courseName" label="课程名称" width="200" />
        <el-table-column prop="courseCode" label="课程代码" width="120" />
        <el-table-column prop="credits" label="学分" width="80" />
        <el-table-column prop="teacher" label="任课老师" width="120" />
        <el-table-column prop="classTime" label="上课时间" width="150" />
        <el-table-column prop="location" label="上课地点" width="150" />
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      courses: [
        {
          id: 1,
          courseName: '高等数学',
          courseCode: 'MATH101',
          credits: 4,
          teacher: '李明',
          classTime: '周一 1-2节',
          location: '教1-301'
        },
        {
          id: 2,
          courseName: '大学英语',
          courseCode: 'ENGL101',
          credits: 3,
          teacher: '王二',
          classTime: '周二 3-4节',
          location: '教2-201'
        },
        {
          id: 3,
          courseName: '计算机基础',
          courseCode: 'CS101',
          credits: 4,
          teacher: '张三',
          classTime: '周三 5-6节',
          location: '教3-401'
        },
        {
          id: 4,
          courseName: '大学物理',
          courseCode: 'PHYS101',
          credits: 4,
          teacher: '李四',
          classTime: '周四 1-2节',
          location: '教1-201'
        },
        {
          id: 5,
          courseName: '线性代数',
          courseCode: 'MATH201',
          credits: 3,
          teacher: '李明',
          classTime: '周五 3-4节',
          location: '教1-301'
        }
      ]
    }
  }
}
</script>

<style scoped>
.courses-list {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>