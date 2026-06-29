<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Plus,
  Download,
  View,
  Edit,
  Box,
  Picture
} from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const searchForm = reactive({
  keyword: '',
  room: '',
  type: '',
  status: ''
})

const tableData = ref([
  { id: '1', cageNo: 'SPF-A-001', roomName: 'SPF小鼠房', type: 'IVC笼', status: 'occupied', animalCount: 5, capacity: 6, projectName: '糖尿病小鼠模型研究', occupyTime: '2024-01-10' },
  { id: '2', cageNo: 'SPF-A-002', roomName: 'SPF小鼠房', type: 'IVC笼', status: 'occupied', animalCount: 4, capacity: 6, projectName: '抗肿瘤药物筛选', occupyTime: '2024-01-15' },
  { id: '3', cageNo: 'SPF-A-003', roomName: 'SPF小鼠房', type: 'IVC笼', status: 'idle', animalCount: 0, capacity: 6, projectName: '-', occupyTime: '-' },
  { id: '4', cageNo: 'SPF-A-004', roomName: 'SPF小鼠房', type: 'IVC笼', status: 'disinfection', animalCount: 0, capacity: 6, projectName: '-', occupyTime: '-' },
  { id: '5', cageNo: 'RAT-B-005', roomName: '大鼠繁育房', type: '大鼠笼', status: 'occupied', animalCount: 3, capacity: 4, projectName: '神经退行性疾病研究', occupyTime: '2024-02-01' },
  { id: '6', cageNo: 'RAT-B-006', roomName: '大鼠繁育房', type: '大鼠笼', status: 'idle', animalCount: 0, capacity: 4, projectName: '-', occupyTime: '-' },
  { id: '7', cageNo: 'RAB-C-003', roomName: '兔饲养房', type: '兔笼', status: 'occupied', animalCount: 2, capacity: 2, projectName: '皮肤刺激试验', occupyTime: '2024-02-10' },
  { id: '8', cageNo: 'GP-D-002', roomName: '豚鼠房', type: '豚鼠笼', status: 'isolation', animalCount: 4, capacity: 5, projectName: '过敏性哮喘模型', occupyTime: '2024-01-20' },
  { id: '9', cageNo: 'ZEB-E-010', roomName: '斑马鱼养殖房', type: '斑马鱼缸', status: 'occupied', animalCount: 50, capacity: 80, projectName: '心血管发育研究', occupyTime: '2024-03-01' },
  { id: '10', cageNo: 'ZEB-E-011', roomName: '斑马鱼养殖房', type: '斑马鱼缸', status: 'idle', animalCount: 0, capacity: 80, projectName: '-', occupyTime: '-' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  idle: { label: '空闲', type: 'success' },
  occupied: { label: '占用', type: 'primary' },
  isolation: { label: '隔离', type: 'warning' },
  disinfection: { label: '待消毒', type: 'danger' }
}

const allocateDialogVisible = ref(false)
const allocateForm = reactive({
  cageId: '',
  projectId: '',
  animalIds: [],
  estimatedDays: 30,
  estimatedCost: 0
})

const handleAllocate = (row: any) => {
  allocateForm.cageId = row.id
  allocateDialogVisible.value = true
}

const handleRelease = (row: any) => {
  ElMessage.success('笼缸已释放')
}

const goVisual = () => {
  router.push('/cage/visual')
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索笼缸编号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="所属房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 130px">
            <el-option label="IVC笼" value="IVC笼" />
            <el-option label="大鼠笼" value="大鼠笼" />
            <el-option label="兔笼" value="兔笼" />
            <el-option label="豚鼠笼" value="豚鼠笼" />
            <el-option label="斑马鱼缸" value="斑马鱼缸" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="空闲" value="idle" />
            <el-option label="占用" value="occupied" />
            <el-option label="隔离" value="isolation" />
            <el-option label="待消毒" value="disinfection" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search">搜索</el-button>
          <el-button :icon="Refresh">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus">分配笼缸</el-button>
        <el-button type="success" :icon="Picture" @click="goVisual">可视化大屏</el-button>
        <el-button :icon="Download">导出列表</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="success" effect="light">空闲 35</el-tag>
        <el-tag type="primary" effect="light">占用 128</el-tag>
        <el-tag type="warning" effect="light">隔离 6</el-tag>
        <el-tag type="danger" effect="light">待消毒 12</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="cageNo" label="笼缸编号" width="120" />
        <el-table-column prop="roomName" label="所属房间" width="130" />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="容量" width="100" align="center">
          <template #default="{ row }">
            {{ row.animalCount }} / {{ row.capacity }}
          </template>
        </el-table-column>
        <el-table-column prop="projectName" label="绑定项目" min-width="180" show-overflow-tooltip />
        <el-table-column prop="occupyTime" label="占用起始时间" width="130" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View">详情</el-button>
            <el-button 
              v-if="row.status === 'idle'" 
              type="success" 
              size="small" 
              link 
              @click="handleAllocate(row)"
            >
              分配
            </el-button>
            <el-button 
              v-if="row.status === 'occupied'" 
              type="warning" 
              size="small" 
              link 
              @click="handleRelease(row)"
            >
              释放
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="181" :page-sizes="[10, 20, 50]" :page-size="10" />
      </div>
    </div>

    <el-dialog v-model="allocateDialogVisible" title="笼缸分配" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px">
        <el-form-item label="笼缸">
          <el-select v-model="allocateForm.cageId" placeholder="选择空闲笼缸" style="width: 100%">
            <el-option label="SPF-A-003 (空闲)" value="3" />
            <el-option label="SPF-A-004 (空闲)" value="4" />
          </el-select>
        </el-form-item>
        <el-form-item label="伦理项目">
          <el-select v-model="allocateForm.projectId" placeholder="选择关联项目" style="width: 100%">
            <el-option label="LAEC-2024-001 糖尿病小鼠模型" value="1" />
            <el-option label="LAEC-2024-002 神经退行性疾病" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="预计饲养天数">
          <el-input-number v-model="allocateForm.estimatedDays" :min="1" :max="365" />
        </el-form-item>
        <el-form-item label="预估费用">
          <span style="color: #1E3A8A; font-weight: 600; font-size: 16px">¥{{ (allocateForm.estimatedDays * 8).toFixed(2) }}</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="allocateDialogVisible = false">取消</el-button>
        <el-button type="primary">确认分配</el-button>
      </template>
    </el-dialog>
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
