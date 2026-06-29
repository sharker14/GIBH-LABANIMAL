<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Edit,
  Close
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  equipment: '',
  status: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', bookingNo: 'BK20240620001', equipmentName: '流式细胞仪', applicant: '王研究员', purpose: '细胞周期检测分析', startTime: '2024-06-20 09:00', endTime: '2024-06-20 11:00', applyTime: '2024-06-18 10:30:00', status: 'confirmed' },
  { id: '2', bookingNo: 'BK20240620002', equipmentName: '激光共聚焦显微镜', applicant: '陈博士', purpose: '免疫荧光观察拍照', startTime: '2024-06-20 10:00', endTime: '2024-06-20 12:00', applyTime: '2024-06-17 14:20:00', status: 'confirmed' },
  { id: '3', bookingNo: 'BK20240621001', equipmentName: '流式细胞仪', applicant: '赵教授', purpose: '蛋白表达水平分析', startTime: '2024-06-21 08:30', endTime: '2024-06-21 10:30', applyTime: '2024-06-19 09:00:00', status: 'pending' },
  { id: '4', bookingNo: 'BK20240620003', equipmentName: '高速离心机', applicant: '周博士', purpose: '样品离心分离', startTime: '2024-06-20 09:00', endTime: '2024-06-20 10:00', applyTime: '2024-06-19 16:00:00', status: 'confirmed' },
  { id: '5', bookingNo: 'BK20240619001', equipmentName: 'PCR仪', applicant: '吴硕士', purpose: '基因扩增实验', startTime: '2024-06-19 13:00', endTime: '2024-06-19 15:00', applyTime: '2024-06-17 11:30:00', status: 'completed' },
  { id: '6', bookingNo: 'BK20240618002', equipmentName: '荧光显微镜', applicant: '刘研究员', purpose: '荧光染色观察', startTime: '2024-06-18 14:00', endTime: '2024-06-18 16:00', applyTime: '2024-06-16 10:00:00', status: 'completed' },
  { id: '7', bookingNo: 'BK20240621002', equipmentName: '高速离心机', applicant: '孙研究员', purpose: '蛋白样品制备', startTime: '2024-06-21 14:00', endTime: '2024-06-21 15:30', applyTime: '2024-06-20 08:30:00', status: 'pending' },
  { id: '8', bookingNo: 'BK20240617001', equipmentName: '流式细胞仪', applicant: '李博士', purpose: '细胞凋亡检测', startTime: '2024-06-17 09:00', endTime: '2024-06-17 11:00', applyTime: '2024-06-15 15:00:00', status: 'cancelled' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  pending: { label: '待审核', type: 'warning' },
  confirmed: { label: '已确认', type: 'success' },
  completed: { label: '已完成', type: 'info' },
  cancelled: { label: '已取消', type: 'danger' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.equipment = ''
  searchForm.status = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.bookingNo}`)
}

const handleCancel = (row: any) => {
  ElMessageBox.confirm(`确定要取消预约「${row.bookingNo}」吗？`, '提示', {
    confirmButtonText: '确定取消',
    cancelButtonText: '返回',
    type: 'warning'
  }).then(() => {
    row.status = 'cancelled'
    ElMessage.success('预约已取消')
  }).catch(() => {})
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索预约号/申请人" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="仪器">
          <el-select v-model="searchForm.equipment" placeholder="全部仪器" clearable style="width: 160px">
            <el-option label="流式细胞仪" value="流式细胞仪" />
            <el-option label="激光共聚焦显微镜" value="激光共聚焦显微镜" />
            <el-option label="高速离心机" value="高速离心机" />
            <el-option label="PCR仪" value="PCR仪" />
            <el-option label="荧光显微镜" value="荧光显微镜" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="待审核" value="pending" />
            <el-option label="已确认" value="confirmed" />
            <el-option label="已完成" value="completed" />
            <el-option label="已取消" value="cancelled" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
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
        <el-button :icon="Download">导出记录</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="bookingNo" label="预约编号" width="140" />
        <el-table-column prop="equipmentName" label="仪器名称" width="160" />
        <el-table-column prop="applicant" label="申请人" width="100" />
        <el-table-column prop="purpose" label="使用目的" min-width="180" show-overflow-tooltip />
        <el-table-column label="预约时间" width="260">
          <template #default="{ row }">
            <div class="time-range">
              <div>{{ row.startTime }}</div>
              <div class="arrow">↓</div>
              <div>{{ row.endTime }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="applyTime" label="申请时间" width="170" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button
              v-if="row.status === 'pending' || row.status === 'confirmed'"
              type="danger"
              size="small"
              link
              :icon="Close"
              @click="handleCancel(row)"
            >
              取消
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

.time-range {
  font-size: 13px;
  line-height: 1.6;

  .arrow {
    color: #c0c4cc;
    font-size: 12px;
  }
}
</style>
