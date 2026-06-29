<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Download,
  View,
  Edit
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  animalType: '',
  healthStatus: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', animalId: 'M-2024-0015', strain: 'C57BL/6小鼠', cageNo: 'SPF-A-001', sex: '雄性', age: '12周', weight: '25.6g', healthStatus: 'healthy', observer: '李饲养员', observeTime: '2024-06-20 08:30:00', remark: '状态良好' },
  { id: '2', animalId: 'M-2024-0016', strain: 'C57BL/6小鼠', cageNo: 'SPF-A-001', sex: '雄性', age: '12周', weight: '26.1g', healthStatus: 'healthy', observer: '李饲养员', observeTime: '2024-06-20 08:30:00', remark: '状态良好' },
  { id: '3', animalId: 'R-2024-0023', strain: 'SD大鼠', cageNo: 'RAT-B-005', sex: '雌性', age: '16周', weight: '220.5g', healthStatus: 'abnormal', observer: '王饲养员', observeTime: '2024-06-20 09:00:00', remark: '食欲减退，精神萎靡' },
  { id: '4', animalId: 'R-2024-0024', strain: 'SD大鼠', cageNo: 'RAT-B-005', sex: '雄性', age: '16周', weight: '285.3g', healthStatus: 'healthy', observer: '王饲养员', observeTime: '2024-06-20 09:00:00', remark: '状态良好' },
  { id: '5', animalId: 'RB-2024-0006', strain: '新西兰兔', cageNo: 'RAB-C-003', sex: '雌性', age: '24周', weight: '3.2kg', healthStatus: 'healthy', observer: '张饲养员', observeTime: '2024-06-20 09:30:00', remark: '状态良好' },
  { id: '6', animalId: 'GP-2024-0012', strain: 'Hartley豚鼠', cageNo: 'GP-D-002', sex: '雄性', age: '10周', weight: '350.0g', healthStatus: 'recovering', observer: '李饲养员', observeTime: '2024-06-20 10:00:00', remark: '呼吸症状好转，继续观察' },
  { id: '7', animalId: 'M-2024-0025', strain: 'BALB/c小鼠', cageNo: 'SPF-A-005', sex: '雌性', age: '8周', weight: '18.2g', healthStatus: 'healthy', observer: '李饲养员', observeTime: '2024-06-19 16:30:00', remark: '状态良好' },
  { id: '8', animalId: 'Z-2024-0105', strain: '斑马鱼', cageNo: 'ZEB-E-010', sex: '-', age: '6月', weight: '-', healthStatus: 'healthy', observer: '陈技术员', observeTime: '2024-06-19 14:00:00', remark: '游动正常，摄食良好' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  healthy: { label: '健康', type: 'success' },
  abnormal: { label: '异常', type: 'danger' },
  recovering: { label: '恢复中', type: 'warning' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增健康记录')
const formData = reactive({
  animalId: '',
  strain: '',
  healthStatus: '',
  weight: '',
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.animalType = ''
  searchForm.healthStatus = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增健康记录'
  Object.assign(formData, {
    animalId: '',
    strain: '',
    healthStatus: '',
    weight: '',
    remark: ''
  })
  dialogVisible.value = true
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.animalId}`)
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑健康记录'
  Object.assign(formData, row)
  dialogVisible.value = true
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
          <el-input v-model="searchForm.keyword" placeholder="搜索动物ID/笼缸号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="动物类型">
          <el-select v-model="searchForm.animalType" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="小鼠" value="小鼠" />
            <el-option label="大鼠" value="大鼠" />
            <el-option label="兔" value="兔" />
            <el-option label="豚鼠" value="豚鼠" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="健康状态">
          <el-select v-model="searchForm.healthStatus" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="健康" value="healthy" />
            <el-option label="异常" value="abnormal" />
            <el-option label="恢复中" value="recovering" />
          </el-select>
        </el-form-item>
        <el-form-item label="观察日期">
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
        <el-table-column prop="animalId" label="动物ID" width="130" />
        <el-table-column prop="strain" label="品系" width="130" />
        <el-table-column prop="cageNo" label="笼缸号" width="110" />
        <el-table-column prop="sex" label="性别" width="70" align="center" />
        <el-table-column prop="age" label="周龄/月龄" width="100" align="center" />
        <el-table-column prop="weight" label="体重" width="100" align="center" />
        <el-table-column label="健康状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.healthStatus]?.type" size="small" effect="light">
              {{ statusMap[row.healthStatus]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="observer" label="观察人" width="90" />
        <el-table-column prop="observeTime" label="观察时间" width="170" />
        <el-table-column prop="remark" label="备注" min-width="150" show-overflow-tooltip />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="320"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="动物ID" required>
          <el-input v-model="formData.animalId" placeholder="请输入动物ID" />
        </el-form-item>
        <el-form-item label="品系">
          <el-input v-model="formData.strain" placeholder="请输入品系" />
        </el-form-item>
        <el-form-item label="健康状态" required>
          <el-select v-model="formData.healthStatus" placeholder="请选择" style="width: 100%">
            <el-option label="健康" value="healthy" />
            <el-option label="异常" value="abnormal" />
            <el-option label="恢复中" value="recovering" />
          </el-select>
        </el-form-item>
        <el-form-item label="体重">
          <el-input v-model="formData.weight" placeholder="请输入体重" />
        </el-form-item>
        <el-form-item label="观察记录">
          <el-input v-model="formData.remark" type="textarea" :rows="4" placeholder="请输入观察记录" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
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
</style>
