<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Download,
  View,
  Check,
  Warning
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  animalType: '',
  status: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', cageNo: 'RAT-B-005', animalType: '大鼠', animalCount: 3, abnormalDesc: '大鼠食欲减退，精神萎靡，已持续2天', reporter: '王饲养员', reportTime: '2024-06-20 09:15:00', status: 'pending', handler: '' },
  { id: '2', cageNo: 'SPF-A-012', animalType: '小鼠', animalCount: 5, abnormalDesc: '小鼠出现脱毛现象，皮肤有轻微红肿', reporter: '李饲养员', reportTime: '2024-06-19 16:30:00', status: 'processing', handler: '刘兽医' },
  { id: '3', cageNo: 'RAB-C-005', animalType: '兔', animalCount: 2, abnormalDesc: '兔子粪便异常，疑似消化系统问题', reporter: '张饲养员', reportTime: '2024-06-19 10:45:00', status: 'resolved', handler: '刘兽医' },
  { id: '4', cageNo: 'GP-D-003', animalType: '豚鼠', animalCount: 4, abnormalDesc: '豚鼠呼吸急促，偶有打喷嚏', reporter: '李饲养员', reportTime: '2024-06-18 14:20:00', status: 'resolved', handler: '王兽医' },
  { id: '5', cageNo: 'SPF-B-008', animalType: '小鼠', animalCount: 6, abnormalDesc: '小鼠体重下降明显，活动减少', reporter: '赵博士', reportTime: '2024-06-18 11:00:00', status: 'pending', handler: '' },
  { id: '6', cageNo: 'ZEB-E-015', animalType: '斑马鱼', animalCount: 30, abnormalDesc: '部分斑马鱼游动异常，体色变暗', reporter: '陈技术员', reportTime: '2024-06-17 09:30:00', status: 'resolved', handler: '陈技术员' },
  { id: '7', cageNo: 'RAT-A-003', animalType: '大鼠', animalCount: 2, abnormalDesc: '大鼠眼部有分泌物，眼睑轻度肿胀', reporter: '王饲养员', reportTime: '2024-06-16 15:45:00', status: 'resolved', handler: '刘兽医' },
  { id: '8', cageNo: 'SPF-A-020', animalType: '小鼠', animalCount: 4, abnormalDesc: '小鼠出现打斗伤，尾部有破损', reporter: '李饲养员', reportTime: '2024-06-15 16:00:00', status: 'resolved', handler: '李饲养员' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  pending: { label: '待处理', type: 'danger' },
  processing: { label: '处理中', type: 'warning' },
  resolved: { label: '已处理', type: 'success' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增异常上报')
const formData = reactive({
  cageNo: '',
  animalType: '',
  animalCount: 1,
  abnormalDesc: '',
  images: [] as string[]
})

const detailDialogVisible = ref(false)
const currentRecord = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.animalType = ''
  searchForm.status = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增异常上报'
  Object.assign(formData, {
    cageNo: '',
    animalType: '',
    animalCount: 1,
    abnormalDesc: '',
    images: []
  })
  dialogVisible.value = true
}

const handleView = (row: any) => {
  currentRecord.value = row
  detailDialogVisible.value = true
}

const handleProcess = (row: any) => {
  row.status = 'processing'
  row.handler = '当前用户'
  ElMessage.success('已开始处理')
}

const handleResolve = (row: any) => {
  ElMessageBox.prompt('请输入处理结果：', '确认处理完成', {
    confirmButtonText: '确认完成',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请描述处理结果...'
  }).then(() => {
    row.status = 'resolved'
    ElMessage.success('处理完成')
  }).catch(() => {})
}

const handleSubmit = () => {
  ElMessage.success('上报成功')
  dialogVisible.value = false
}

const pendingCount = () => tableData.value.filter(item => item.status === 'pending').length
</script>

<template>
  <div class="list-page">
    <div class="warning-banner">
      <el-alert
        :title="`当前有 ${pendingCount()} 条异常待处理，请及时处理！`"
        type="warning"
        :closable="false"
        show-icon
      />
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索笼缸号/描述" clearable style="width: 200px" />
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
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="待处理" value="pending" />
            <el-option label="处理中" value="processing" />
            <el-option label="已处理" value="resolved" />
          </el-select>
        </el-form-item>
        <el-form-item label="上报时间">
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">异常上报</el-button>
        <el-button :icon="Download">导出记录</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="danger" effect="dark">待处理 {{ pendingCount() }}</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="cageNo" label="笼缸编号" width="120" />
        <el-table-column prop="animalType" label="动物类型" width="100" />
        <el-table-column prop="animalCount" label="涉及数量" width="100" align="center" />
        <el-table-column prop="abnormalDesc" label="异常描述" min-width="240" show-overflow-tooltip />
        <el-table-column prop="reporter" label="上报人" width="100" />
        <el-table-column prop="reportTime" label="上报时间" width="170" />
        <el-table-column label="处理状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="handler" label="处理人" width="100">
          <template #default="{ row }">
            {{ row.handler || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button
              v-if="row.status === 'pending'"
              type="warning"
              size="small"
              link
              @click="handleProcess(row)"
            >
              处理
            </el-button>
            <el-button
              v-if="row.status === 'processing'"
              type="success"
              size="small"
              link
              :icon="Check"
              @click="handleResolve(row)"
            >
              完成
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="95"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="笼缸编号" required>
          <el-input v-model="formData.cageNo" placeholder="请输入笼缸编号" />
        </el-form-item>
        <el-form-item label="动物类型" required>
          <el-select v-model="formData.animalType" placeholder="请选择" style="width: 100%">
            <el-option label="小鼠" value="小鼠" />
            <el-option label="大鼠" value="大鼠" />
            <el-option label="兔" value="兔" />
            <el-option label="豚鼠" value="豚鼠" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="涉及数量">
          <el-input-number v-model="formData.animalCount" :min="1" />
        </el-form-item>
        <el-form-item label="异常描述" required>
          <el-input v-model="formData.abnormalDesc" type="textarea" :rows="4" placeholder="请详细描述异常情况" />
        </el-form-item>
        <el-form-item label="上传图片">
          <el-upload action="#" :auto-upload="false" multiple list-type="picture-card">
            <el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交上报</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="异常详情" width="600px">
      <el-descriptions :column="2" border v-if="currentRecord">
        <el-descriptions-item label="笼缸编号">{{ currentRecord.cageNo }}</el-descriptions-item>
        <el-descriptions-item label="动物类型">{{ currentRecord.animalType }}</el-descriptions-item>
        <el-descriptions-item label="涉及数量">{{ currentRecord.animalCount }} 只</el-descriptions-item>
        <el-descriptions-item label="上报人">{{ currentRecord.reporter }}</el-descriptions-item>
        <el-descriptions-item label="上报时间" :span="2">{{ currentRecord.reportTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusMap[currentRecord.status]?.type" size="small">
            {{ statusMap[currentRecord.status]?.label }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="处理人">{{ currentRecord.handler || '-' }}</el-descriptions-item>
        <el-descriptions-item label="异常描述" :span="2">{{ currentRecord.abnormalDesc }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .warning-banner {
    margin-bottom: 16px;
  }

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

    .bar-right {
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
