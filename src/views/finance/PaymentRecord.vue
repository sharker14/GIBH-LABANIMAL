<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Ticket
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  department: '',
  payMethod: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', payNo: 'PAY20240615001', billNo: 'BL202406002', department: '代谢疾病研究所', payer: '李研究员', amount: 8920.00, payMethod: 'bank_transfer', payTime: '2024-06-15 10:30:00', status: 'success' },
  { id: '2', payNo: 'PAY20240615002', billNo: 'BL202406004', department: '呼吸疾病研究所', payer: '陈研究员', amount: 3200.00, payMethod: 'wechat', payTime: '2024-06-15 14:20:00', status: 'success' },
  { id: '3', payNo: 'PAY20240614001', billNo: 'BL202406003', department: '肿瘤研究所', payer: '赵教授', amount: 5000.00, payMethod: 'bank_transfer', payTime: '2024-06-14 09:15:00', status: 'success' },
  { id: '4', payNo: 'PAY20240612001', billNo: 'BL202406006', department: '发育生物学实验室', payer: '刘博士', amount: 7800.00, payMethod: 'alipay', payTime: '2024-06-12 16:45:00', status: 'success' },
  { id: '5', payNo: 'PAY20240528001', billNo: 'BL202405001', department: '神经科学研究所', payer: '王研究员', amount: 4850.00, payMethod: 'bank_transfer', payTime: '2024-05-28 11:00:00', status: 'success' },
  { id: '6', payNo: 'PAY20240620001', billNo: 'BL202406007', department: '药理学教研室', payer: '刘教授', amount: 4200.00, payMethod: 'wechat', payTime: '2024-06-20 08:30:00', status: 'pending' },
  { id: '7', payNo: 'PAY20240610001', billNo: 'BL202406005', department: '心理学系', payer: '周教授', amount: 6500.00, payMethod: 'bank_transfer', payTime: '2024-06-10 13:20:00', status: 'failed' },
  { id: '8', payNo: 'PAY20240520001', billNo: 'BL202405002', department: '免疫研究所', payer: '李教授', amount: 5600.00, payMethod: 'alipay', payTime: '2024-05-20 10:00:00', status: 'success' }
])

const payMethodMap: Record<string, string> = {
  bank_transfer: '银行转账',
  wechat: '微信支付',
  alipay: '支付宝',
  cash: '现金'
}

const statusMap: Record<string, { label: string; type: string }> = {
  pending: { label: '处理中', type: 'warning' },
  success: { label: '支付成功', type: 'success' },
  failed: { label: '支付失败', type: 'danger' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.department = ''
  searchForm.payMethod = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.payNo}`)
}

const handleReceipt = (row: any) => {
  ElMessage.success('正在生成收据')
}

const totalAmount = () => {
  return tableData.value
    .filter(item => item.status === 'success')
    .reduce((sum, item) => sum + item.amount, 0)
    .toFixed(2)
}
</script>

<template>
  <div class="list-page">
    <div class="stats-row">
      <div class="stat-card card">
        <div class="stat-label">缴费笔数</div>
        <div class="stat-value primary">6</div>
        <div class="stat-unit">笔</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">缴费金额</div>
        <div class="stat-value success">¥{{ totalAmount() }}</div>
        <div class="stat-unit">元</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">处理中</div>
        <div class="stat-value warning">1</div>
        <div class="stat-unit">笔</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">支付失败</div>
        <div class="stat-value danger">1</div>
        <div class="stat-unit">笔</div>
      </div>
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索缴费号/账单号/付款人" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="部门">
          <el-select v-model="searchForm.department" placeholder="全部部门" clearable style="width: 150px">
            <el-option label="神经科学研究所" value="神经科学研究所" />
            <el-option label="代谢疾病研究所" value="代谢疾病研究所" />
            <el-option label="肿瘤研究所" value="肿瘤研究所" />
          </el-select>
        </el-form-item>
        <el-form-item label="支付方式">
          <el-select v-model="searchForm.payMethod" placeholder="全部方式" clearable style="width: 120px">
            <el-option label="银行转账" value="bank_transfer" />
            <el-option label="微信支付" value="wechat" />
            <el-option label="支付宝" value="alipay" />
            <el-option label="现金" value="cash" />
          </el-select>
        </el-form-item>
        <el-form-item label="支付时间">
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
        <el-table-column prop="payNo" label="缴费号" width="160" />
        <el-table-column prop="billNo" label="关联账单" width="130" />
        <el-table-column prop="department" label="部门" width="150" />
        <el-table-column prop="payer" label="付款人" width="100" />
        <el-table-column prop="amount" label="支付金额(元)" width="140" align="right">
          <template #default="{ row }">
            <span style="font-weight: 600; color: #67c23a">¥{{ row.amount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="payMethod" label="支付方式" width="100">
          <template #default="{ row }">
            {{ payMethodMap[row.payMethod] || row.payMethod }}
          </template>
        </el-table-column>
        <el-table-column prop="payTime" label="支付时间" width="170" />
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
              v-if="row.status === 'success'"
              type="primary"
              size="small"
              link
              :icon="Ticket"
              @click="handleReceipt(row)"
            >
              收据
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="86"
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

        &.success {
          color: #67c23a;
        }

        &.warning {
          color: #e6a23c;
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
