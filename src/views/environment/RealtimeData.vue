<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import {
  Search,
  Refresh,
  Download,
  Warning,
  Odometer
} from '@element-plus/icons-vue'

const searchForm = reactive({
  room: '',
  date: ''
})

const tableData = ref([
  { id: '1', roomName: 'SPF小鼠房', deviceId: 'ENV-001', temperature: 22.5, humidity: 52, pressure: 25, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '2', roomName: 'SPF小鼠房', deviceId: 'ENV-002', temperature: 22.8, humidity: 55, pressure: 28, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '3', roomName: '大鼠繁育房', deviceId: 'ENV-003', temperature: 23.2, humidity: 48, pressure: 22, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '4', roomName: '大鼠繁育房', deviceId: 'ENV-004', temperature: 25.8, humidity: 62, pressure: 30, collectionTime: '2024-01-15 10:30:00', isNormal: false, alarmType: '温度偏高、湿度偏高' },
  { id: '5', roomName: '兔饲养房', deviceId: 'ENV-005', temperature: 20.5, humidity: 50, pressure: 18, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '6', roomName: '豚鼠房', deviceId: 'ENV-006', temperature: 21.0, humidity: 45, pressure: 20, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '7', roomName: '斑马鱼养殖房', deviceId: 'ENV-007', temperature: 28.5, humidity: 70, pressure: 15, collectionTime: '2024-01-15 10:30:00', isNormal: true },
  { id: '8', roomName: '斑马鱼养殖房', deviceId: 'ENV-008', temperature: 30.2, humidity: 75, pressure: 12, collectionTime: '2024-01-15 10:30:00', isNormal: false, alarmType: '水温偏高' }
])

const statsCards = ref([
  { label: '在线设备', value: '12/15', icon: '📡', color: '#10B981' },
  { label: '正常房间', value: '5/7', icon: '✅', color: '#3B82F6' },
  { label: '今日告警', value: '3', icon: '⚠️', color: '#EF4444' },
  { label: '待处理', value: '2', icon: '🔔', color: '#F59E0B' }
])

const refreshData = () => {
  // 模拟刷新
}

let timer: any = null

onMounted(() => {
  timer = setInterval(() => {
    // 模拟实时数据更新
  }, 30000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="env-page">
    <div class="stats-row">
      <div v-for="(stat, index) in statsCards" :key="index" class="stat-item card">
        <div class="stat-icon">{{ stat.icon }}</div>
        <div class="stat-info">
          <div class="stat-value" :style="{ color: stat.color }">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 150px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间">
          <el-date-picker v-model="searchForm.date" type="date" placeholder="选择日期" style="width: 150px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search">查询</el-button>
          <el-button :icon="Refresh" @click="refreshData">刷新</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <span class="title"><el-icon><Odometer /></el-icon> 实时温湿度数据</span>
      </div>
      <div class="bar-right">
        <el-button :icon="Download">导出数据</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%" :row-class-name="({ row }) => row.isNormal ? '' : 'alarm-row'">
        <el-table-column prop="roomName" label="房间" width="130" />
        <el-table-column prop="deviceId" label="设备编号" width="110" />
        <el-table-column label="温度(℃)" width="100" align="center">
          <template #default="{ row }">
            <span :class="{ 'alarm-text': !row.isNormal && row.alarmType?.includes('温度') }">
              {{ row.temperature.toFixed(1) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="湿度(%RH)" width="110" align="center">
          <template #default="{ row }">
            <span :class="{ 'alarm-text': !row.isNormal && row.alarmType?.includes('湿度') }">
              {{ row.humidity.toFixed(1) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="压差(Pa)" width="100" align="center">
          <template #default="{ row }">
            {{ row.pressure }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="row.isNormal ? 'success' : 'danger'" size="small" effect="light">
              {{ row.isNormal ? '正常' : '超标' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="alarmType" label="告警类型" width="180" v-if="false">
          <template #default="{ row }">
            <span v-if="!row.isNormal" class="alarm-text">
              <el-icon><Warning /></el-icon>
              {{ row.alarmType }}
            </span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="collectionTime" label="采集时间" width="170" />
      </el-table>

      <div class="pagination">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="120" :page-sizes="[10, 20, 50]" :page-size="10" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.env-page {
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 16px;
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px;

    .stat-icon {
      font-size: 32px;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.2;
    }

    .stat-label {
      font-size: 13px;
      color: #6b7280;
      margin-top: 4px;
    }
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

    .title {
      font-size: 15px;
      font-weight: 600;
      color: #1f2937;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #1E3A8A;
    }
  }

  .table-container {
    padding: 16px 20px;

    :deep(.alarm-row) {
      background-color: #fef2f2 !important;
    }

    .alarm-text {
      color: #ef4444;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }

    .pagination {
      margin-top: 16px;
      display: flex;
      justify-content: flex-end;
    }
  }
}
</style>
