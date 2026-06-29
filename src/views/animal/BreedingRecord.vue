<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Edit,
  Delete,
  Download,
  View,
  Male,
  Female
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  strain: '',
  room: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', pairNo: 'P202406001', strain: 'C57BL/6小鼠', roomName: 'SPF小鼠房', maleNo: 'M-2024-001', femaleNo: 'F-2024-001', mateDate: '2024-06-01', litterCount: 0, survivalCount: 0, status: 'mating', feeder: '李饲养员' },
  { id: '2', pairNo: 'P202405005', strain: 'C57BL/6小鼠', roomName: 'SPF小鼠房', maleNo: 'M-2024-002', femaleNo: 'F-2024-002', mateDate: '2024-05-15', litterCount: 8, survivalCount: 7, status: 'birthed', feeder: '李饲养员' },
  { id: '3', pairNo: 'P202405006', strain: 'BALB/c小鼠', roomName: 'SPF小鼠房', maleNo: 'M-2024-003', femaleNo: 'F-2024-003', mateDate: '2024-05-20', litterCount: 6, survivalCount: 6, status: 'birthed', feeder: '李饲养员' },
  { id: '4', pairNo: 'P202406002', strain: 'SD大鼠', roomName: '大鼠繁育房', maleNo: 'MR-2024-001', femaleNo: 'FR-2024-001', mateDate: '2024-06-05', litterCount: 0, survivalCount: 0, status: 'mating', feeder: '王饲养员' },
  { id: '5', pairNo: 'P202404008', strain: 'SD大鼠', roomName: '大鼠繁育房', maleNo: 'MR-2024-002', femaleNo: 'FR-2024-002', mateDate: '2024-04-10', litterCount: 12, survivalCount: 10, status: 'weaned', feeder: '王饲养员' },
  { id: '6', pairNo: 'P202405010', strain: 'SD大鼠', roomName: '大鼠繁育房', maleNo: 'MR-2024-003', femaleNo: 'FR-2024-003', mateDate: '2024-05-25', litterCount: 10, survivalCount: 9, status: 'suckling', feeder: '王饲养员' },
  { id: '7', pairNo: 'P202403003', strain: '新西兰兔', roomName: '兔饲养房', maleNo: 'RB-2024-001', femaleNo: 'RF-2024-001', mateDate: '2024-03-15', litterCount: 5, survivalCount: 5, status: 'weaned', feeder: '张饲养员' },
  { id: '8', pairNo: 'P202406003', strain: '新西兰兔', roomName: '兔饲养房', maleNo: 'RB-2024-002', femaleNo: 'RF-2024-002', mateDate: '2024-06-10', litterCount: 0, survivalCount: 0, status: 'mating', feeder: '张饲养员' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  mating: { label: '配种中', type: 'primary' },
  birthed: { label: '已产仔', type: 'success' },
  suckling: { label: '哺乳中', type: 'warning' },
  weaned: { label: '已断奶', type: 'info' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增繁育记录')
const formData = reactive({
  pairNo: '',
  strain: '',
  roomName: '',
  maleNo: '',
  femaleNo: '',
  mateDate: '',
  feeder: ''
})

const detailDialogVisible = ref(false)
const currentRecord = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.strain = ''
  searchForm.room = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增繁育记录'
  Object.assign(formData, {
    pairNo: '',
    strain: '',
    roomName: '',
    maleNo: '',
    femaleNo: '',
    mateDate: '',
    feeder: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑繁育记录'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: any) => {
  currentRecord.value = row
  detailDialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除繁育记录「${row.pairNo}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSubmit = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索配对编号/亲本编号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="品系">
          <el-select v-model="searchForm.strain" placeholder="全部品系" clearable style="width: 140px">
            <el-option label="C57BL/6小鼠" value="C57BL/6小鼠" />
            <el-option label="BALB/c小鼠" value="BALB/c小鼠" />
            <el-option label="SD大鼠" value="SD大鼠" />
            <el-option label="新西兰兔" value="新西兰兔" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 130px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
          </el-select>
        </el-form-item>
        <el-form-item label="配种日期">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增记录</el-button>
        <el-button :icon="Download">导出记录</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="pairNo" label="配对编号" width="130" />
        <el-table-column prop="strain" label="品系" width="130" />
        <el-table-column prop="roomName" label="房间" width="120" />
        <el-table-column label="亲本编号" width="200">
          <template #default="{ row }">
            <div class="parent-nos">
              <span class="parent-item"><el-icon color="#409eff"><Male /></el-icon> {{ row.maleNo }}</span>
              <span class="parent-item"><el-icon color="#f56c6c"><Female /></el-icon> {{ row.femaleNo }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="mateDate" label="配种日期" width="120" />
        <el-table-column prop="litterCount" label="产仔数" width="90" align="center" />
        <el-table-column prop="survivalCount" label="存活数" width="90" align="center" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="feeder" label="饲养员" width="100" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="68"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="配对编号" required>
          <el-input v-model="formData.pairNo" placeholder="自动生成或手动输入" />
        </el-form-item>
        <el-form-item label="品系" required>
          <el-select v-model="formData.strain" placeholder="请选择品系" style="width: 100%">
            <el-option label="C57BL/6小鼠" value="C57BL/6小鼠" />
            <el-option label="BALB/c小鼠" value="BALB/c小鼠" />
            <el-option label="SD大鼠" value="SD大鼠" />
            <el-option label="新西兰兔" value="新西兰兔" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间" required>
          <el-select v-model="formData.roomName" placeholder="请选择房间" style="width: 100%">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
          </el-select>
        </el-form-item>
        <el-form-item label="雄性编号" required>
          <el-input v-model="formData.maleNo" placeholder="请输入雄性动物编号" />
        </el-form-item>
        <el-form-item label="雌性编号" required>
          <el-input v-model="formData.femaleNo" placeholder="请输入雌性动物编号" />
        </el-form-item>
        <el-form-item label="配种日期" required>
          <el-date-picker v-model="formData.mateDate" type="date" placeholder="选择日期" style="width: 100%" />
        </el-form-item>
        <el-form-item label="饲养员">
          <el-input v-model="formData.feeder" placeholder="请输入饲养员" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="繁育详情" width="600px">
      <el-descriptions :column="2" border v-if="currentRecord">
        <el-descriptions-item label="配对编号">{{ currentRecord.pairNo }}</el-descriptions-item>
        <el-descriptions-item label="品系">{{ currentRecord.strain }}</el-descriptions-item>
        <el-descriptions-item label="房间">{{ currentRecord.roomName }}</el-descriptions-item>
        <el-descriptions-item label="饲养员">{{ currentRecord.feeder }}</el-descriptions-item>
        <el-descriptions-item label="雄性编号">{{ currentRecord.maleNo }}</el-descriptions-item>
        <el-descriptions-item label="雌性编号">{{ currentRecord.femaleNo }}</el-descriptions-item>
        <el-descriptions-item label="配种日期">{{ currentRecord.mateDate }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusMap[currentRecord.status]?.type" size="small">
            {{ statusMap[currentRecord.status]?.label }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="产仔数">{{ currentRecord.litterCount }} 只</el-descriptions-item>
        <el-descriptions-item label="存活数">{{ currentRecord.survivalCount }} 只</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .search-bar {
    padding: 16px 20px;
    margin-bottom: 16px;
  }

  .operation-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .bar-left {
      display: flex;
      gap: 10px;
    }
  }

  .table-container {
    padding: 16px 20px;

    .pagination {
      margin-top: 16px;
      display: flex;
      justify-content: flex-end;
    }
  }
}

.parent-nos {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;

  .parent-item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}
</style>
