<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Warning,
  Bell
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  animalType: '',
  warningLevel: ''
})

const tableData = ref([
  { id: '1', projectNo: 'LAEC-2024-003', projectName: '抗肿瘤药物兔体内药效评价', principal: '赵教授', department: '肿瘤研究所', animalTypes: '新西兰兔', validTo: '2024-07-15', daysLeft: 25, warningLevel: 'high' },
  { id: '2', projectNo: 'LAEC-2024-004', projectName: '豚鼠过敏性哮喘模型建立', principal: '陈研究员', department: '呼吸疾病研究所', animalTypes: '豚鼠', validTo: '2024-07-31', daysLeft: 41, warningLevel: 'medium' },
  { id: '3', projectNo: 'LAEC-2023-015', projectName: '小鼠肿瘤免疫治疗研究', principal: '李教授', department: '免疫研究所', animalTypes: 'BALB/c小鼠', validTo: '2024-06-30', daysLeft: 10, warningLevel: 'high' },
  { id: '4', projectNo: 'LAEC-2024-005', projectName: '斑马鱼心血管发育基因功能研究', principal: '刘博士', department: '发育生物学实验室', animalTypes: '斑马鱼', validTo: '2025-01-14', daysLeft: 208, warningLevel: 'low' },
  { id: '5', projectNo: 'LAEC-2023-020', projectName: '大鼠脑缺血再灌注损伤模型', principal: '王研究员', department: '神经科学研究所', animalTypes: 'SD大鼠', validTo: '2024-07-10', daysLeft: 20, warningLevel: 'high' },
  { id: '6', projectNo: 'LAEC-2024-007', projectName: '兔皮肤刺激试验研究', principal: '张博士', department: '药理教研室', animalTypes: '新西兰兔', validTo: '2024-08-20', daysLeft: 61, warningLevel: 'low' }
])

const warningLevelMap: Record<string, { label: string; type: string }> = {
  high: { label: '紧急', type: 'danger' },
  medium: { label: '预警', type: 'warning' },
  low: { label: '提示', type: 'info' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.animalType = ''
  searchForm.warningLevel = ''
}

const handleExtend = (row: any) => {
  ElMessage.info(`申请延期：${row.projectNo}`)
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.projectNo}`)
}

const urgentCount = () => tableData.value.filter(item => item.warningLevel === 'high').length
const warningCount = () => tableData.value.filter(item => item.warningLevel === 'medium').length
</script>

<template>
  <div class="list-page">
    <div class="warning-banner">
      <el-alert
        :title="`当前有 ${urgentCount()} 个项目即将在30天内到期，${warningCount()} 个项目将在60天内到期，请及时处理！`"
        type="warning"
        :closable="false"
        show-icon
      />
    </div>

    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索项目编号/名称/负责人" clearable style="width: 260px" />
        </el-form-item>
        <el-form-item label="动物类型">
          <el-select v-model="searchForm.animalType" placeholder="全部类型" clearable style="width: 140px">
            <el-option label="小鼠" value="小鼠" />
            <el-option label="大鼠" value="大鼠" />
            <el-option label="兔" value="兔" />
            <el-option label="豚鼠" value="豚鼠" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="预警级别">
          <el-select v-model="searchForm.warningLevel" placeholder="全部级别" clearable style="width: 120px">
            <el-option label="紧急(30天内)" value="high" />
            <el-option label="预警(60天内)" value="medium" />
            <el-option label="提示(90天内)" value="low" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button :icon="Download">导出列表</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="danger" effect="dark">紧急 {{ urgentCount() }}</el-tag>
        <el-tag type="warning" effect="dark">预警 {{ warningCount() }}</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%" :row-class-name="tableRowClassName">
        <el-table-column prop="projectNo" label="项目编号" width="160">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">项目编号</span>
          </template>
        </el-table-column>
        <el-table-column prop="projectName" label="项目名称" min-width="220" show-overflow-tooltip>
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">项目名称</span>
          </template>
        </el-table-column>
        <el-table-column prop="principal" label="负责人" width="100">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">负责人</span>
          </template>
        </el-table-column>
        <el-table-column prop="department" label="所属部门" width="150">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">所属部门</span>
          </template>
        </el-table-column>
        <el-table-column prop="animalTypes" label="使用动物" width="150">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">使用动物</span>
          </template>
        </el-table-column>
        <el-table-column prop="validTo" label="到期日期" width="120">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">到期日期</span>
          </template>
        </el-table-column>
        <el-table-column label="剩余天数" width="120" align="center">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">剩余天数</span>
          </template>
          <template #default="{ row }">
            <el-tag :type="row.daysLeft <= 30 ? 'danger' : row.daysLeft <= 60 ? 'warning' : 'info'" effect="dark" size="large">
              {{ row.daysLeft }} 天
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="预警级别" width="100">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">预警级别</span>
          </template>
          <template #default="{ row }">
            <el-tag :type="warningLevelMap[row.warningLevel]?.type" size="small" effect="light">
              {{ warningLevelMap[row.warningLevel]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #header>
            <span style="color: #f56c6c; font-weight: 600">操作</span>
          </template>
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">查看</el-button>
            <el-button type="warning" size="small" link :icon="Bell" @click="handleExtend(row)">申请延期</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="12"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  methods: {
    tableRowClassName({ row }: { row: any }) {
      if (row.warningLevel === 'high') {
        return 'warning-row-high'
      } else if (row.warningLevel === 'medium') {
        return 'warning-row-medium'
      }
      return ''
    }
  }
}
</script>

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

:deep(.warning-row-high) {
  --el-table-tr-bg-color: #fef0f0 !important;
}

:deep(.warning-row-medium) {
  --el-table-tr-bg-color: #fdf6ec !important;
}
</style>
