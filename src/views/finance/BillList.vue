<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Money,
  Document
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  department: '',
  status: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', billNo: 'BL202406001', department: '神经科学研究所', principal: '王研究员', period: '2024年6月', totalAmount: 5680.50, paidAmount: 0, status: 'unpaid', issueDate: '2024-06-01', dueDate: '2024-06-30' },
  { id: '2', billNo: 'BL202406002', department: '代谢疾病研究所', principal: '李研究员', period: '2024年6月', totalAmount: 8920.00, paidAmount: 8920.00, status: 'paid', issueDate: '2024-06-01', dueDate: '2024-06-30' },
  { id: '3', billNo: 'BL202406003', department: '肿瘤研究所', principal: '赵教授', period: '2024年6月', totalAmount: 12500.00, paidAmount: 5000.00, status: 'partial', issueDate: '2024-06-01', dueDate: '2024-06-30' },
  { id: '4', billNo: 'BL202406004', department: '呼吸疾病研究所', principal: '陈研究员', period: '2024年6月', totalAmount: 3200.00, paidAmount: 3200.00, status: 'paid', issueDate: '2024-06-01', dueDate: '2024-06-30' },
  { id: '5', billNo: 'BL202405001', department: '神经科学研究所', principal: '王研究员', period: '2024年5月', totalAmount: 4850.00, paidAmount: 4850.00, status: 'paid', issueDate: '2024-05-01', dueDate: '2024-05-31' },
  { id: '6', billNo: 'BL202406005', department: '心理学系', principal: '周教授', period: '2024年6月', totalAmount: 6500.00, paidAmount: 0, status: 'unpaid', issueDate: '2024-06-05', dueDate: '2024-07-05' },
  { id: '7', billNo: 'BL202406006', department: '发育生物学实验室', principal: '刘博士', period: '2024年6月', totalAmount: 7800.00, paidAmount: 7800.00, status: 'paid', issueDate: '2024-06-01', dueDate: '2024-06-30' },
  { id: '8', billNo: 'BL202406007', department: '药理学教研室', principal: '刘教授', period: '2024年6月', totalAmount: 4200.00, paidAmount: 0, status: 'overdue', issueDate: '2024-05-01', dueDate: '2024-05-31' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  unpaid: { label: '待支付', type: 'warning' },
  partial: { label: '部分支付', type: 'primary' },
  paid: { label: '已支付', type: 'success' },
  overdue: { label: '已逾期', type: 'danger' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.department = ''
  searchForm.status = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  ElMessage.info(`查看账单：${row.billNo}`)
}

const handlePay = (row: any) => {
  ElMessage.info(`去支付：${row.billNo}`)
}

const handleExport = () => {
  ElMessage.success('正在导出账单')
}

const totalUnpaid = () => {
  return tableData.value
    .filter(item => item.status === 'unpaid' || item.status === 'partial' || item.status === 'overdue')
    .reduce((sum, item) => sum + (item.totalAmount - item.paidAmount), 0)
    .toFixed(2)
}
</script>

<template>
  <div class="list-page">
    <div class="stats-row">
      <div class="stat-card card">
        <div class="stat-label">本月账单数</div>
        <div class="stat-value primary">7</div>
        <div class="stat-unit">份</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">待收金额</div>
        <div class="stat-value warning">¥{{ totalUnpaid() }}</div>
        <div class="stat-unit">元</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">已收金额</div>
        <div class="stat-value success">¥24,770.00</div>
        <div class="stat-unit">元</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">逾期账单</div>
        <div class="stat-value danger">1</div>
        <div class="stat-unit">份</div>
      </div>
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索账单号/部门/负责人" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="部门">
          <el-select v-model="searchForm.department" placeholder="全部部门" clearable style="width: 160px">
            <el-option label="神经科学研究所" value="神经科学研究所" />
            <el-option label="代谢疾病研究所" value="代谢疾病研究所" />
            <el-option label="肿瘤研究所" value="肿瘤研究所" />
            <el-option label="呼吸疾病研究所" value="呼吸疾病研究所" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="待支付" value="unpaid" />
            <el-option label="部分支付" value="partial" />
            <el-option label="已支付" value="paid" />
            <el-option label="已逾期" value="overdue" />
          </el-select>
        </el-form-item>
        <el-form-item label="账期">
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
        <el-button :icon="Download" @click="handleExport">批量导出</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="billNo" label="账单号" width="130" />
        <el-table-column prop="department" label="部门" width="150" />
        <el-table-column prop="principal" label="负责人" width="100" />
        <el-table-column prop="period" label="账期" width="110" />
        <el-table-column prop="totalAmount" label="总金额(元)" width="130" align="right">
          <template #default="{ row }">
            <span style="font-weight: 600">¥{{ row.totalAmount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="paidAmount" label="已付金额(元)" width="130" align="right">
          <template #default="{ row }">
            <span style="color: #67c23a">¥{{ row.paidAmount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="dueDate" label="到期日" width="110" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button
              v-if="row.status !== 'paid'"
              type="success"
              size="small"
              link
              :icon="Money"
              @click="handlePay(row)"
            >
              去支付
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="56"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 16px;

    .stat-card {
      padding: 20px;
      display: flex;
      align-items: baseline;
      gap: 8px;

      .stat-label {
        color: #909399;
        font-size: 13px;
        width: 80px;
      }

      .stat-value {
        font-size: 24px;
        font-weight: bold;
        flex: 1;

        &.primary {
          color: #409eff;
        }

        &.warning {
          color: #e6a23c;
        }

        &.success {
          color: #67c23a;
        }

        &.danger {
          color: #f56c6c;
        }
      }

      .stat-unit {
        color: #909399;
        font-size: 13px;
      }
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
