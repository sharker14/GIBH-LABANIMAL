<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View,
  Document,
  Folder
} from '@element-plus/icons-vue'

const searchForm = reactive({
  year: '2023',
  keyword: '',
  animalType: '',
  status: 'approved'
})

const tableData = ref([
  { id: 'A2023001', projectNo: 'LAEC-2023-001', projectName: '糖尿病小鼠模型建立与药物筛选研究', principal: '李研究员', department: '代谢疾病研究所', animalTypes: 'C57BL/6小鼠', validFrom: '2023-01-01', validTo: '2023-12-31', status: 'expired', archiveTime: '2024-01-10' },
  { id: 'A2023002', projectNo: 'LAEC-2023-002', projectName: '神经退行性疾病大鼠模型研究', principal: '王博士', department: '神经科学研究所', animalTypes: 'SD大鼠', validFrom: '2023-02-01', validTo: '2024-01-31', status: 'expired', archiveTime: '2024-02-15' },
  { id: 'A2023003', projectNo: 'LAEC-2023-003', projectName: '抗肿瘤药物兔体内药效评价', principal: '赵教授', department: '肿瘤研究所', animalTypes: '新西兰兔', validFrom: '2023-03-01', validTo: '2023-08-31', status: 'expired', archiveTime: '2023-09-10' },
  { id: 'A2023004', projectNo: 'LAEC-2023-004', projectName: '豚鼠过敏性哮喘模型建立', principal: '陈研究员', department: '呼吸疾病研究所', animalTypes: '豚鼠', validFrom: '2023-06-01', validTo: '2024-05-31', status: 'expired', archiveTime: '2024-06-05' },
  { id: 'A2023005', projectNo: 'LAEC-2023-005', projectName: '斑马鱼心血管发育研究', principal: '刘博士', department: '发育生物学实验室', animalTypes: '斑马鱼', validFrom: '2023-01-15', validTo: '2023-12-15', status: 'expired', archiveTime: '2024-01-05' },
  { id: 'A2023006', projectNo: 'LAEC-2023-006', projectName: '小鼠行为学测试研究', principal: '周教授', department: '心理学系', animalTypes: 'C57BL/6小鼠', validFrom: '2023-04-01', validTo: '2024-03-31', status: 'expired', archiveTime: '2024-04-10' },
  { id: 'A2023007', projectNo: 'LAEC-2023-007', projectName: '大鼠脑缺血再灌注损伤模型', principal: '张研究员', department: '神经科学研究所', animalTypes: 'Wistar大鼠', validFrom: '2023-05-01', validTo: '2024-04-30', status: 'expired', archiveTime: '2024-05-15' }
])

const years = ['2024', '2023', '2022', '2021', '2020']

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.year = '2023'
  searchForm.keyword = ''
  searchForm.animalType = ''
}

const handleView = (row: any) => {
  ElMessage.info(`查看档案：${row.projectNo}`)
}

const handleDownload = (row: any) => {
  ElMessage.success(`正在下载档案：${row.projectNo}`)
}
</script>

<template>
  <div class="list-page">
    <div class="archive-header card">
      <div class="header-left">
        <el-icon :size="24" color="#409eff"><Folder /></el-icon>
        <div class="title-info">
          <h3>伦理档案归档</h3>
          <p>已归档的伦理项目档案，只读查看</p>
        </div>
      </div>
      <div class="header-right">
        <el-select v-model="searchForm.year" style="width: 140px" size="large">
          <el-option v-for="year in years" :key="year" :label="year + '年度'" :value="year" />
        </el-select>
      </div>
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
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button :icon="Download">批量导出档案</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="info" effect="light">共 {{ tableData.length }} 份档案</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="projectNo" label="项目编号" width="160" />
        <el-table-column prop="projectName" label="项目名称" min-width="220" show-overflow-tooltip />
        <el-table-column prop="principal" label="负责人" width="100" />
        <el-table-column prop="department" label="所属部门" width="150" />
        <el-table-column prop="animalTypes" label="使用动物" width="150" />
        <el-table-column label="伦理有效期" width="200">
          <template #default="{ row }">
            {{ row.validFrom }} ~ {{ row.validTo }}
          </template>
        </el-table-column>
        <el-table-column prop="archiveTime" label="归档时间" width="120" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag type="info" size="small" effect="light">已归档</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">查看档案</el-button>
            <el-button type="primary" size="small" link :icon="Download" @click="handleDownload(row)">下载</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="45"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .archive-header {
    padding: 20px;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;

      .title-info {
        h3 {
          margin: 0 0 4px 0;
          font-size: 18px;
          color: #303133;
        }

        p {
          margin: 0;
          color: #909399;
          font-size: 13px;
        }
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
