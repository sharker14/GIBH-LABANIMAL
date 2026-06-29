<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Download,
  View,
  Document
} from '@element-plus/icons-vue'

const activeTab = ref('all')

const tabs = [
  { label: '全部申请', value: 'all' },
  { label: '伦理申请', value: 'ethics' },
  { label: '笼缸申请', value: 'cage' },
  { label: '仪器预约', value: 'instrument' },
  { label: '门禁申请', value: 'access' }
]

const searchForm = reactive({
  keyword: '',
  status: '',
  applicant: ''
})

const tableData = ref([
  { id: '1', type: 'ethics', typeName: '伦理申请', title: '糖尿病小鼠模型建立与药物筛选研究', applicant: '王研究员', applyTime: '2024-06-20 10:30:00', status: 'pending', currentNode: '形式审查' },
  { id: '2', type: 'cage', typeName: '笼缸申请', title: 'SPF小鼠房笼缸申请-5笼', applicant: '李博士', applyTime: '2024-06-20 09:15:00', status: 'approving', currentNode: '中心主任审批' },
  { id: '3', type: 'instrument', typeName: '仪器预约', title: '流式细胞仪预约-6月25日', applicant: '赵博士', applyTime: '2024-06-19 16:00:00', status: 'approving', currentNode: '实验室管理员审核' },
  { id: '4', type: 'access', typeName: '门禁申请', title: 'SPF小鼠房门禁权限申请', applicant: '刘硕士', applyTime: '2024-06-19 14:30:00', status: 'approved', currentNode: '已完成' },
  { id: '5', type: 'ethics', typeName: '伦理申请', title: '神经退行性疾病转基因大鼠模型研究', applicant: '张教授', applyTime: '2024-06-19 11:20:00', status: 'approved', currentNode: '已完成' },
  { id: '6', type: 'cage', typeName: '笼缸申请', title: '大鼠繁育房笼缸申请-3笼', applicant: '陈研究员', applyTime: '2024-06-18 10:00:00', status: 'rejected', currentNode: '已驳回' },
  { id: '7', type: 'instrument', typeName: '仪器预约', title: '激光共聚焦显微镜预约', applicant: '周博士', applyTime: '2024-06-18 08:30:00', status: 'approved', currentNode: '已完成' },
  { id: '8', type: 'access', typeName: '门禁申请', title: '斑马鱼养殖房门禁权限申请', applicant: '吴技术员', applyTime: '2024-06-17 15:45:00', status: 'pending', currentNode: '待部门负责人审批' }
])

const typeColors: Record<string, string> = {
  ethics: '#e6a23c',
  cage: '#409eff',
  instrument: '#67c23a',
  access: '#909399'
}

const statusMap: Record<string, { label: string; type: string }> = {
  pending: { label: '待审批', type: 'warning' },
  approving: { label: '审批中', type: 'primary' },
  approved: { label: '已通过', type: 'success' },
  rejected: { label: '已驳回', type: 'danger' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.status = ''
  searchForm.applicant = ''
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.title}`)
}

const handleAdd = () => {
  ElMessage.info('新增申请')
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索标题/申请人" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="申请人">
          <el-input v-model="searchForm.applicant" placeholder="搜索申请人" clearable style="width: 140px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="待审批" value="pending" />
            <el-option label="审批中" value="approving" />
            <el-option label="已通过" value="approved" />
            <el-option label="已驳回" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="tab-bar card">
      <el-tabs v-model="activeTab">
        <el-tab-pane v-for="tab in tabs" :key="tab.value" :label="tab.label" :name="tab.value" />
      </el-tabs>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">发起申请</el-button>
        <el-button :icon="Download">导出列表</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column label="申请类型" width="100">
          <template #default="{ row }">
            <el-tag :color="typeColors[row.type]" effect="light" size="small" style="color: #fff">
              {{ row.typeName }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="申请标题" min-width="280" show-overflow-tooltip />
        <el-table-column prop="applicant" label="申请人" width="100" />
        <el-table-column prop="applyTime" label="申请时间" width="170" />
        <el-table-column prop="currentNode" label="当前节点" width="150" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="primary" size="small" link :icon="Document" v-if="row.status === 'pending'">
              撤回
            </el-button>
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
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .search-bar {
    padding: 16px 20px;
    margin-bottom: 16px;
  }

  .tab-bar {
    padding: 0 20px;
    margin-bottom: 16px;

    :deep(.el-tabs__header) {
      margin-bottom: 0;
    }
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
