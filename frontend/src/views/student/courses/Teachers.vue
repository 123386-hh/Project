<template>
  <div class="teachers-list">
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>任课老师</span>
        </div>
      </template>
      <el-table :data="teachers" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="subject" label="教授课程" width="200" />
        <el-table-column prop="office" label="办公室" width="150" />
        <el-table-column prop="email" label="邮箱" width="200" />
        <el-table-column prop="phone" label="联系电话" width="150" />
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      teachers: [
        {
          id: 1,
          name: '李明',
          subject: '高等数学、线性代数',
          office: '教1-401',
          email: 'liming@example.com',
          phone: '13800138001'
        },
        {
          id: 2,
          name: '王二',
          subject: '大学英语、英语口语',
          office: '教2-301',
          email: 'wanger@example.com',
          phone: '13800138002'
        },
        {
          id: 3,
          name: '张三',
          subject: '计算机基础、编程入门',
          office: '教3-501',
          email: 'zhangsan@example.com',
          phone: '13800138003'
        },
        {
          id: 4,
          name: '李四',
          subject: '大学物理、物理实验',
          office: '教1-301',
          email: 'lisi@example.com',
          phone: '13800138004'
        }
      ]
    }
  }
}
</script>

<style scoped>
.teachers-list {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>