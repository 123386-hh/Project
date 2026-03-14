<template>
  <div class="notes-container">
    <el-card class="notes-card">
      <template #header>
        <div class="card-header">
          <h2>我的笔记</h2>
          <el-button type="primary" @click="showAddNoteDialog">新建笔记</el-button>
        </div>
      </template>
      <el-table :data="notes" style="width: 100%">
        <el-table-column prop="title" label="笔记标题" width="200"></el-table-column>
        <el-table-column prop="content" label="笔记内容" show-overflow-tooltip></el-table-column>
        <el-table-column prop="createTime" label="创建时间"></el-table-column>
        <el-table-column prop="course" label="相关课程"></el-table-column>
        <el-table-column label="操作">
          <template #default="scope">
            <el-button type="primary" size="small" @click="editNote(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="deleteNote(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 新建/编辑笔记对话框 -->
    <el-dialog
      :title="isEdit ? '编辑笔记' : '新建笔记'"
      v-model="noteDialogVisible"
      width="600px"
    >
      <el-form :model="noteForm" :rules="noteRules" ref="noteFormRef">
        <el-form-item label="笔记标题" prop="title">
          <el-input v-model="noteForm.title"></el-input>
        </el-form-item>
        <el-form-item label="相关课程" prop="course">
          <el-select v-model="noteForm.course" placeholder="选择课程">
            <el-option label="高等数学" value="高等数学"></el-option>
            <el-option label="大学英语" value="大学英语"></el-option>
            <el-option label="计算机基础" value="计算机基础"></el-option>
            <el-option label="大学物理" value="大学物理"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="笔记内容" prop="content">
          <el-input
            v-model="noteForm.content"
            type="textarea"
            rows="6"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="noteDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitNote">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      noteDialogVisible: false,
      isEdit: false,
      noteForm: {
        id: '',
        title: '',
        content: '',
        course: ''
      },
      noteRules: {
        title: [
          { required: true, message: '请输入笔记标题', trigger: 'blur' }
        ],
        content: [
          { required: true, message: '请输入笔记内容', trigger: 'blur' }
        ]
      },
      notes: [
        {
          id: 1,
          title: '高等数学教学计划',
          content: '第一章：极限与连续\n第二章：导数与微分\n第三章：微分中值定理与导数的应用\n第四章：不定积分\n第五章：定积分及其应用',
          createTime: '2026-03-01 09:00',
          course: '高等数学'
        },
        {
          id: 2,
          title: '线性代数教学重点',
          content: '1. 行列式的计算\n2. 矩阵的运算\n3. 线性方程组的解法\n4. 特征值与特征向量\n5. 二次型',
          createTime: '2026-03-02 10:00',
          course: '线性代数'
        },
        {
          id: 3,
          title: '概率论复习要点',
          content: '1. 概率的基本概念\n2. 条件概率与独立性\n3. 随机变量及其分布\n4. 数字特征\n5. 大数定律与中心极限定理',
          createTime: '2026-03-03 14:00',
          course: '概率论'
        },
        {
          id: 4,
          title: '高等数学期中试题分析',
          content: '本次期中考试重点考察了前三章的内容，学生在极限计算和导数应用方面掌握较好，但在微分中值定理的应用上存在问题。',
          createTime: '2026-03-04 11:00',
          course: '高等数学'
        },
        {
          id: 5,
          title: '线性代数教学方法改进',
          content: '针对学生反映的矩阵运算难度较大的问题，计划增加更多的实例练习，同时制作一些教学视频帮助学生理解。',
          createTime: '2026-03-05 09:30',
          course: '线性代数'
        },
        {
          id: 6,
          title: '概率论实验课安排',
          content: '本周开始安排概率论实验课，主要使用MATLAB进行概率分布的模拟和统计分析，帮助学生直观理解概率概念。',
          createTime: '2026-03-06 15:00',
          course: '概率论'
        },
        {
          id: 7,
          title: '高等数学习题课计划',
          content: '下周开始每周安排一次习题课，重点讲解学生作业中的常见问题，提高学生的解题能力。',
          createTime: '2026-03-07 10:00',
          course: '高等数学'
        },
        {
          id: 8,
          title: '线性代数期末复习计划',
          content: '1. 复习行列式和矩阵的基本运算\n2. 重点讲解线性方程组的解法\n3. 特征值与特征向量的应用\n4. 二次型的标准化',
          createTime: '2026-03-08 14:30',
          course: '线性代数'
        },
        {
          id: 9,
          title: '概率论考试重点',
          content: '本次期末考试重点考察随机变量及其分布、数字特征以及大数定律，建议学生重点复习这些内容。',
          createTime: '2026-03-09 11:00',
          course: '概率论'
        },
        {
          id: 10,
          title: '高等数学教学心得',
          content: '通过本学期的教学，发现学生对抽象概念的理解存在困难，需要更多的实例和可视化教学方法来帮助学生理解。',
          createTime: '2026-03-10 09:00',
          course: '高等数学'
        }
      ]
    }
  },
  methods: {
    showAddNoteDialog() {
      this.isEdit = false
      this.noteForm = {
        id: '',
        title: '',
        content: '',
        course: ''
      }
      this.noteDialogVisible = true
    },
    editNote(note) {
      this.isEdit = true
      this.noteForm = { ...note }
      this.noteDialogVisible = true
    },
    submitNote() {
      this.$refs.noteFormRef.validate((valid) => {
        if (valid) {
          if (this.isEdit) {
            // 编辑笔记
            const index = this.notes.findIndex(note => note.id === this.noteForm.id)
            if (index !== -1) {
              this.notes[index] = { ...this.noteForm }
              this.$message.success('笔记编辑成功')
            }
          } else {
            // 新建笔记
            this.notes.push({
              id: this.notes.length + 1,
              title: this.noteForm.title,
              content: this.noteForm.content,
              course: this.noteForm.course,
              createTime: new Date().toLocaleString()
            })
            this.$message.success('笔记创建成功')
          }
          this.noteDialogVisible = false
        }
      })
    },
    deleteNote(id) {
      this.$confirm('确定要删除这条笔记吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.notes = this.notes.filter(note => note.id !== id)
        this.$message.success('笔记删除成功')
      }).catch(() => {
        // 取消删除
      })
    }
  }
}
</script>

<style scoped>
.notes-container {
  padding: 20px;
}

.notes-card {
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