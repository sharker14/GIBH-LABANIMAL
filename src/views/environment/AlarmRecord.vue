<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Check,
  Warning
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  room: '',
  paramType: '',
  status: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', roomName: 'SPF小鼠房A区', param: '温度', value: '27.2℃', threshold: '26℃', level: 'high', alarmTime: '2024-06-20 14:20:18', status: 'pending', handler: '' },
  { id: '2', roomName: 'SPF小鼠房A区', param: '湿度', value: '65%', threshold: '60%', level: 'high', alarmTime: '2024-06-20 14:25:30', status: 'processing', handler: '李饲养员' },
  { id: '3', roomName: '大鼠繁育房', param: 'CO2浓度', value: '1500ppm', threshold: '1000ppm', level: 'medium', alarmTime: '2024-06-20 10:15:22', status: 'resolved', handler: '王饲养员' },
  { id: '4', roomName: '兔饲养房', param: '温度', value: '16.8℃', threshold: '18℃', level: 'low', alarmTime: '2024-06-19 23:45:10', status: 'resolved', handler: '张饲养员' },
  { id: '5', roomName: '斑马鱼养殖房', param: '水温', value: '30.5℃', threshold: '28℃', level: 'high', alarmTime: '2024-06-19 16:30:05', status: 'resolved', handler: '陈技术员' },
  { id: '6', roomName: '豚鼠房', param: '湿度', value: '35%', threshold: '45%', level: 'medium', alarmTime: '2024-06-19 11:20:33', status: 'resolved', handler: '李饲养员' },
  { id: '7', roomName: 'SPF小鼠房B区', param: '温度', value: '26.8℃', threshold: '26℃', level: 'medium', alarmTime: '2024-06-18 15:10:15', status: 'resolved', handler: '李饲养员' },
  { id: '8', roomName: '隔离观察室', param: '氨气浓度', value: '25ppm', threshold: '20ppm', level: 'high', alarmTime: '2024-06-18 09:05:42', status: 'pending', handler: '' }
])

const levelMap: Record<string, { label: string; type: string }> = {
  low: { label: '低度', type: 'info' },
  medium: { label: '中度', type: 'warning' },
  high: { label: '高度', type: 'danger' }
}

const statusMap: Record<string, { label: string; type: string }> = {
  pending: { label: '待处理', type: 'danger' },
  processing: { label: '处理中', type: 'warning' },
  resolved: { label: '已处理', type: 'success' }
}

const detailDialogVisible = ref(false)
const currentAlarm = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.paramType = ''
  searchForm.status = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  currentAlarm.value = row
  detailDialogVisible.value = true
}

const handleProcess = (row: any) => {
  row.status = 'processing'
  ElMessage.success('已开始处理')
}

const handleResolve = (row: any) => {
  ElMessageBox.prompt('请输入处理说明：', '确认处理完成', {
    confirmButtonText: '确认完成',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请描述处理情况...'
  }).then(() => {
    row.status = 'resolved'
    ElMessage.success('处理完成')
  }).catch(() => {})
}

const pendingCount = () => tableData.value.filter(item => item.status === 'pending').length
const processingCount = () => tableData.value.filter(item => item.status === 'processing').length
</script>

<template>
  <div class="list-page">
    <div class="warning-banner">
      <el-alert
        :title="`当前有 ${pendingCount()} 条待处理告警，${processingCount()} 条处理中告警，请及时处理！`"
        type="error"
        :closable="false"
        show-icon
      />
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索房间/参数" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="超标参数">
          <el-select v-model="searchForm.paramType" placeholder="全部参数" clearable style="width: 120px">
            <el-option label="温度" value="温度" />
            <el-option label="湿度" value="湿度" />
            <el-option label="CO2浓度" value="CO2浓度" />
            <el-option label="氨气浓度" value="氨气浓度" />
            <el-option label="水温" value="水温" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="待处理" value="pending" />
            <el-option label="处理中" value="processing" />
            <el-option label="已处理" value="resolved" />
          </el-select>
        </el-form-item>
        <el-form-item label="告警时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            style="width: 320px"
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
        <el-button :icon="Download">导出记录</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="danger" effect="dark">待处理 {{ pendingCount() }}</el-tag>
        <el-tag type="warning" effect="dark">处理中 {{ processingCount() }}</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="roomName" label="房间" width="140" />
        <el-table-column prop="param" label="超标参数" width="110" />
        <el-table-column label="当前值/阈值" width="150">
          <template #default="{ row }">
            <div class="param-value">
              <span class="current-value">{{ row.value }}</span>
              <span class="threshold">/ {{ row.threshold }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="告警级别" width="100">
          <template #default="{ row }">
            <el-tag :type="levelMap[row.level]?.type" size="small" effect="dark">
              {{ levelMap[row.level]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="alarmTime" label="告警时间" width="170" />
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
              开始处理
            </el-button>
            <el-button
              v-if="row.status === 'processing'"
              type="success"
              size="small"
              link
              :icon="Check"
              @click="handleResolve(row)"
            >
              处理完成
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="128"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="detailDialogVisible" title="告警详情" width="550px">
      <el-descriptions :column="2" border v-if="currentAlarm">
        <el-descriptions-item label="房间">{{ currentAlarm.roomName }}</el-descriptions-item>
        <el-descriptions-item label="超标参数">{{ currentAlarm.param }}</el-descriptions-item>
        <el-descriptions-item label="当前值">{{ currentAlarm.value }}</el-descriptions-item>
        <el-descriptions-item label="阈值">{{ currentAlarm.threshold }}</el-descriptions-item>
        <el-descriptions-item label="告警级别">
          <el-tag :type="levelMap[currentAlarm.level]?.type" size="small">
            {{ levelMap[currentAlarm.level]?.label }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="告警时间">{{ currentAlarm.alarmTime }}</el-descriptions-item>
        <el-descriptions-item label="处理状态" :span="2">
          <el-tag :type="statusMap[currentAlarm.status]?.type" size="small">
            {{ statusMap[currentAlarm.status]?.label }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="处理人" :span="2">
          {{ currentAlarm.handler || '-' }}
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button type="primary" @click="detailDialogVisible = false">关闭</el-button>
      </template>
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

.param-value {
  .current-value {
    color: #f56c6c;
    font-weight: 600;
  }

  .threshold {
    color: #909399;
    font-size: 12px;
    margin-left: 4px;
  }
}
</style>
