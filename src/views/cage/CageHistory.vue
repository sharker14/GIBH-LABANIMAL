<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View
} from '@element-plus/icons-vue'

const searchForm = reactive({
  cageNo: '',
  room: '',
  user: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', cageNo: 'SPF-A-001', roomName: 'SPF小鼠房A区', userName: '王研究员', projectName: '糖尿病小鼠模型建立与药物筛选研究', startTime: '2024-01-10', endTime: '2024-06-15', days: 157, totalCost: 1334.50, status: 'completed' },
  { id: '2', cageNo: 'SPF-A-001', roomName: 'SPF小鼠房A区', userName: '李研究员', projectName: '肿瘤免疫治疗研究', startTime: '2023-08-01', endTime: '2024-01-05', days: 158, totalCost: 1264.00, status: 'completed' },
  { id: '3', cageNo: 'SPF-A-002', roomName: 'SPF小鼠房A区', userName: '赵博士', projectName: '抗肿瘤药物筛选', startTime: '2024-01-15', endTime: '-', days: 157, totalCost: 1256.00, status: 'ongoing' },
  { id: '4', cageNo: 'RAT-B-005', roomName: '大鼠繁育房', userName: '张教授', projectName: '神经退行性疾病研究', startTime: '2024-02-01', endTime: '-', days: 147, totalCost: 2205.00, status: 'ongoing' },
  { id: '5', cageNo: 'RAT-B-005', roomName: '大鼠繁育房', userName: '刘研究员', projectName: '脑缺血再灌注损伤模型', startTime: '2023-06-15', endTime: '2024-01-20', days: 220, totalCost: 3300.00, status: 'completed' },
  { id: '6', cageNo: 'RAB-C-003', roomName: '兔饲养房', userName: '陈研究员', projectName: '皮肤刺激试验', startTime: '2024-02-10', endTime: '2024-05-20', days: 100, totalCost: 2500.00, status: 'completed' },
  { id: '7', cageNo: 'GP-D-002', roomName: '豚鼠房', userName: '王博士', projectName: '过敏性哮喘模型', startTime: '2024-01-20', endTime: '-', days: 158, totalCost: 2844.00, status: 'ongoing' },
  { id: '8', cageNo: 'ZEB-E-010', roomName: '斑马鱼养殖房', userName: '刘博士', projectName: '心血管发育基因功能研究', startTime: '2024-03-01', endTime: '-', days: 118, totalCost: 944.00, status: 'ongoing' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  ongoing: { label: '使用中', type: 'primary' },
  completed: { label: '已结束', type: 'success' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.cageNo = ''
  searchForm.room = ''
  searchForm.user = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.cageNo}`)
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="笼缸编号">
          <el-input v-model="searchForm.cageNo" placeholder="搜索笼缸编号" clearable style="width: 180px" />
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
        <el-form-item label="使用人">
          <el-input v-model="searchForm.user" placeholder="搜索使用人" clearable style="width: 140px" />
        </el-form-item>
        <el-form-item label="时间范围">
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
        <el-table-column prop="cageNo" label="笼缸编号" width="120" />
        <el-table-column prop="roomName" label="所属房间" width="140" />
        <el-table-column prop="userName" label="使用人" width="100" />
        <el-table-column prop="projectName" label="关联项目" min-width="220" show-overflow-tooltip />
        <el-table-column label="起止时间" width="240">
          <template #default="{ row }">
            <div class="time-range">
              <span>{{ row.startTime }}</span>
              <span class="arrow">→</span>
              <span :class="{ 'ongoing-text': row.status === 'ongoing' }">{{ row.endTime }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="days" label="使用天数" width="100" align="center" />
        <el-table-column prop="totalCost" label="累计费用(元)" width="130" align="right">
          <template #default="{ row }">
            <span style="color: #e6a23c; font-weight: 600">¥{{ row.totalCost.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="256"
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
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;

  .arrow {
    color: #c0c4cc;
  }

  .ongoing-text {
    color: #409eff;
    font-weight: 600;
  }
}
</style>
