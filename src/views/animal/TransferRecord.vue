<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Edit,
  Delete,
  Download,
  View,
  Switch
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  strain: '',
  fromRoom: '',
  toRoom: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', animalId: 'M-2024-0015', strain: 'C57BL/6小鼠', fromCage: 'SPF-A-001', toCage: 'SPF-B-010', fromRoom: 'SPF小鼠房A区', toRoom: 'SPF小鼠房B区', quantity: 5, operator: '李饲养员', transferTime: '2024-06-20 10:30:00', reason: '实验分组转移' },
  { id: '2', animalId: 'R-2024-0023', strain: 'SD大鼠', fromCage: 'RAT-B-005', toCage: 'RAT-A-008', fromRoom: '大鼠繁育房B区', toRoom: '大鼠繁育房A区', quantity: 3, operator: '王饲养员', transferTime: '2024-06-19 14:20:15', reason: '繁育计划调整' },
  { id: '3', animalId: 'M-2024-0018', strain: 'BALB/c小鼠', fromCage: 'SPF-A-005', toCage: 'SPF-A-012', fromRoom: 'SPF小鼠房A区', toRoom: 'SPF小鼠房A区', quantity: 4, operator: '李饲养员', transferTime: '2024-06-19 09:15:30', reason: '笼位调整' },
  { id: '4', animalId: 'RB-2024-0006', strain: '新西兰兔', fromCage: 'RAB-C-003', toCage: 'RAB-C-007', fromRoom: '兔饲养房', toRoom: '兔饲养房', quantity: 2, operator: '张饲养员', transferTime: '2024-06-18 16:00:00', reason: '实验需要' },
  { id: '5', animalId: 'Z-2024-0105', strain: '斑马鱼', fromCage: 'ZEB-E-010', toCage: 'ZEB-E-020', fromRoom: '斑马鱼养殖房', toRoom: '斑马鱼养殖房', quantity: 30, operator: '陈技术员', transferTime: '2024-06-18 11:30:45', reason: '分缸饲养' },
  { id: '6', animalId: 'GP-2024-0012', strain: 'Hartley豚鼠', fromCage: 'GP-D-002', toCage: 'GP-D-005', fromRoom: '豚鼠房', toRoom: '豚鼠房', quantity: 4, operator: '李饲养员', transferTime: '2024-06-17 10:45:20', reason: '隔离观察后转移' },
  { id: '7', animalId: 'M-2024-0025', strain: 'C57BL/6小鼠', fromCage: 'SPF-B-008', toCage: 'SPF-A-015', fromRoom: 'SPF小鼠房B区', toRoom: 'SPF小鼠房A区', quantity: 6, operator: '李饲养员', transferTime: '2024-06-16 13:20:10', reason: '项目调拨' },
  { id: '8', animalId: 'R-2024-0030', strain: 'Wistar大鼠', fromCage: 'RAT-B-010', toCage: 'RAT-C-003', fromRoom: '大鼠繁育房B区', toRoom: '大鼠繁育房C区', quantity: 5, operator: '王饲养员', transferTime: '2024-06-15 08:50:35', reason: '密度调整' }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增转移记录')
const formData = reactive({
  animalId: '',
  strain: '',
  fromCage: '',
  toCage: '',
  quantity: 1,
  reason: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.strain = ''
  searchForm.fromRoom = ''
  searchForm.toRoom = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增转移记录'
  Object.assign(formData, {
    animalId: '',
    strain: '',
    fromCage: '',
    toCage: '',
    quantity: 1,
    reason: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑转移记录'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.animalId}`)
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除转移记录「${row.animalId}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSubmit = () => {
  ElMessage.success('保存成功')
  dialogVisible.value = false
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索动物ID/笼缸号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="品系">
          <el-select v-model="searchForm.strain" placeholder="全部品系" clearable style="width: 140px">
            <el-option label="C57BL/6小鼠" value="C57BL/6小鼠" />
            <el-option label="BALB/c小鼠" value="BALB/c小鼠" />
            <el-option label="SD大鼠" value="SD大鼠" />
            <el-option label="新西兰兔" value="新西兰兔" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="原房间">
          <el-select v-model="searchForm.fromRoom" placeholder="全部房间" clearable style="width: 130px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
          </el-select>
        </el-form-item>
        <el-form-item label="转移时间">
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增转移</el-button>
        <el-button :icon="Download">导出记录</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="animalId" label="动物ID" width="130" />
        <el-table-column prop="strain" label="品系" width="130" />
        <el-table-column label="转移信息" min-width="280">
          <template #default="{ row }">
            <div class="transfer-info">
              <div class="from-info">
                <span class="room-name">{{ row.fromRoom }}</span>
                <span class="cage-no">{{ row.fromCage }}</span>
              </div>
              <div class="transfer-arrow">
                <el-icon color="#409eff"><Switch /></el-icon>
              </div>
              <div class="to-info">
                <span class="room-name">{{ row.toRoom }}</span>
                <span class="cage-no">{{ row.toCage }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="quantity" label="转移数量" width="100" align="center" />
        <el-table-column prop="operator" label="经办人" width="100" />
        <el-table-column prop="transferTime" label="转移时间" width="170" />
        <el-table-column prop="reason" label="转移原因" min-width="150" show-overflow-tooltip />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="89"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="动物ID" required>
          <el-input v-model="formData.animalId" placeholder="请输入动物ID" />
        </el-form-item>
        <el-form-item label="品系" required>
          <el-select v-model="formData.strain" placeholder="请选择品系" style="width: 100%">
            <el-option label="C57BL/6小鼠" value="C57BL/6小鼠" />
            <el-option label="BALB/c小鼠" value="BALB/c小鼠" />
            <el-option label="SD大鼠" value="SD大鼠" />
            <el-option label="新西兰兔" value="新西兰兔" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="原笼缸" required>
          <el-input v-model="formData.fromCage" placeholder="请输入原笼缸编号" />
        </el-form-item>
        <el-form-item label="目标笼缸" required>
          <el-input v-model="formData.toCage" placeholder="请输入目标笼缸编号" />
        </el-form-item>
        <el-form-item label="转移数量" required>
          <el-input-number v-model="formData.quantity" :min="1" />
        </el-form-item>
        <el-form-item label="转移原因">
          <el-input v-model="formData.reason" type="textarea" :rows="3" placeholder="请输入转移原因" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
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

.transfer-info {
  display: flex;
  align-items: center;
  gap: 12px;

  .from-info,
  .to-info {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .room-name {
      font-size: 12px;
      color: #909399;
    }

    .cage-no {
      font-weight: 600;
      color: #303133;
    }
  }

  .transfer-arrow {
    display: flex;
    align-items: center;
  }
}
</style>
