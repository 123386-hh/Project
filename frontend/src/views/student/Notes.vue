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
          title: '高等数学第一章笔记',
          content: '极限的定义：设函数f(x)在点x0的某一去心邻域内有定义，如果存在常数A，对于任意给定的正数ε（无论它多么小），总存在正数δ，使得当x满足不等式0<|x-x0|<δ时，对应的函数值f(x)都满足不等式|f(x)-A|<ε，那么常数A就叫做函数f(x)当x→x0时的极限，记作lim(x→x0)f(x)=A。\n\n极限的性质：\n1. 唯一性：如果极限存在，那么它是唯一的。\n2. 局部有界性：如果lim(x→x0)f(x)=A，那么存在常数M>0和δ>0，使得当0<|x-x0|<δ时，有|f(x)|≤M。\n3. 局部保号性：如果lim(x→x0)f(x)=A，且A>0（或A<0），那么存在δ>0，使得当0<|x-x0|<δ时，有f(x)>0（或f(x)<0）。',
          createTime: '2026-03-01 10:00',
          course: '高等数学'
        },
        {
          id: 2,
          title: '大学英语单词',
          content: 'abandon: 放弃，抛弃\nability: 能力\nable: 能够的\nabnormal: 异常的，不正常的\nabout: 关于，大约\nabove: 在...上面\nabroad: 在国外\nabsence: 缺席，不在场\nabsolute: 绝对的\nabsorb: 吸收\nabstract: 抽象的\nabundant: 丰富的\nabuse: 滥用\nacademic: 学术的\nacademy: 学院\naccelerate: 加速\naccent: 口音\naccept: 接受\naccess: 接近，进入\naccident: 事故\naccompany: 陪伴\naccomplish: 完成\naccording: 根据\naccount: 账户，说明\naccurate: 准确的\naccuse: 指控\nachieve: 达到，实现',
          createTime: '2026-03-02 14:30',
          course: '大学英语'
        },
        {
          id: 3,
          title: '计算机基础 - 操作系统笔记',
          content: '操作系统的定义：操作系统是管理计算机硬件与软件资源的计算机程序，同时也是计算机系统的内核与基石。操作系统需要处理如管理与配置内存、决定系统资源供需的优先次序、控制输入设备与输出设备、操作网络与管理文件系统等基本事务。\n\n操作系统的主要功能：\n1. 进程管理：负责进程的创建、调度和终止\n2. 内存管理：管理系统的内存资源\n3. 文件系统：管理文件和目录\n4. 设备管理：管理各种输入输出设备\n5. 用户接口：提供用户与系统交互的界面',
          createTime: '2026-03-03 09:00',
          course: '计算机基础'
        },
        {
          id: 4,
          title: '大学物理 - 力学笔记',
          content: '牛顿运动定律：\n1. 牛顿第一定律（惯性定律）：任何物体都要保持匀速直线运动状态或静止状态，直到外力迫使它改变这种状态为止。\n2. 牛顿第二定律：物体的加速度与所受的合外力成正比，与物体的质量成反比，且方向与合外力方向相同。F=ma\n3. 牛顿第三定律：两个物体之间的作用力和反作用力总是大小相等，方向相反，作用在同一条直线上。\n\n动量守恒定律：系统在不受外力或所受合外力为零的情况下，系统的总动量保持不变。',
          createTime: '2026-03-04 11:30',
          course: '大学物理'
        },
        {
          id: 5,
          title: '高等数学第二章笔记',
          content: '导数的定义：设函数y=f(x)在点x0的某邻域内有定义，当自变量x在x0处取得增量Δx（点x0+Δx仍在该邻域内）时，相应地函数取得增量Δy=f(x0+Δx)-f(x0)；如果Δy与Δx之比当Δx→0时的极限存在，则称函数y=f(x)在点x0处可导，并称这个极限为函数y=f(x)在点x0处的导数，记作f\'(x0)。\n\n基本导数公式：\n1. (C)\'=0（C为常数）\n2. (x^n)\'=n*x^(n-1)\n3. (sinx)\'=cosx\n4. (cosx)\'=-sinx\n5. (e^x)\'=e^x\n6. (lnx)\'=1/x',
          createTime: '2026-03-05 10:00',
          course: '高等数学'
        },
        {
          id: 6,
          title: '大学英语语法笔记',
          content: '英语时态：\n1. 一般现在时：表示经常性或习惯性的动作，或客观事实。\n   结构：主语+动词原形（第三人称单数加s/es）\n   例句：I study English every day.\n\n2. 一般过去时：表示过去发生的动作或存在的状态。\n   结构：主语+动词过去式\n   例句：I studied English yesterday.\n\n3. 一般将来时：表示将来要发生的动作或存在的状态。\n   结构：will+动词原形 或 be going to+动词原形\n   例句：I will study English tomorrow.\n\n4. 现在进行时：表示现在正在进行的动作。\n   结构：am/is/are+动词-ing\n   例句：I am studying English now.',
          createTime: '2026-03-06 15:00',
          course: '大学英语'
        },
        {
          id: 7,
          title: '计算机基础 - 网络基础笔记',
          content: '计算机网络的定义：计算机网络是指将分散的计算机通过通信设备和传输介质连接起来，实现信息共享和资源共享的系统。\n\n网络拓扑结构：\n1. 星型拓扑：所有节点连接到一个中心节点\n2. 总线拓扑：所有节点连接到一条共享的传输介质\n3. 环型拓扑：节点连成一个闭合的环\n4. 树型拓扑：层次化的星型结构\n5. 网状拓扑：每个节点都与其他节点直接连接\n\nOSI七层模型：物理层、数据链路层、网络层、传输层、会话层、表示层、应用层',
          createTime: '2026-03-07 09:30',
          course: '计算机基础'
        },
        {
          id: 8,
          title: '大学物理 - 热学笔记',
          content: '热力学第一定律：能量守恒定律在热力学中的具体表现。系统从外界吸收的热量Q，一部分用于增加系统的内能ΔU，另一部分用于系统对外做功W。即Q=ΔU+W。\n\n热力学第二定律：\n1. 克劳修斯表述：热量不能自发地从低温物体传到高温物体。\n2. 开尔文表述：不可能从单一热源吸收热量，使之完全变为有用功而不产生其他影响。\n\n理想气体状态方程：PV=nRT，其中P是压强，V是体积，n是物质的量，R是气体常数，T是温度（热力学温度）。',
          createTime: '2026-03-08 11:00',
          course: '大学物理'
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