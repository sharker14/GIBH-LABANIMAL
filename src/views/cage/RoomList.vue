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
  Setting
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  level: '',
  building: '',
  status: ''
})

const tableData = ref([
  { id: '1', roomName: 'SPF小鼠房A区', level: 'SPF级', building: '实验动物中心1号楼', floor: '3层', accessDevice: 'DEV-ACC-001', tempMin: 20, tempMax: 26, humidityMin: 40, humidityMax: 60, manager: '李饲养员', cageCount: 50, status: 'normal' },
  { id: '2', roomName: 'SPF小鼠房B区', level: 'SPF级', building: '实验动物中心1号楼', floor: '3层', accessDevice: 'DEV-ACC-002', tempMin: 20, tempMax: 26, humidityMin: 40, humidityMax: 60, manager: '李饲养员', cageCount: 48, status: 'normal' },
  { id: '3', roomName: '大鼠繁育房', level: 'SPF级', building: '实验动物中心1号楼', floor: '4层', accessDevice: 'DEV-ACC-003', tempMin: 20, tempMax: 26, humidityMin: 40, humidityMax: 60, manager: '王饲养员', cageCount: 30, status: 'normal' },
  { id: '4', roomName: '兔饲养房', level: '清洁级', building: '实验动物中心2号楼', floor: '2层', accessDevice: 'DEV-ACC-004', tempMin: 18, tempMax: 25, humidityMin: 45, humidityMax: 65, manager: '张饲养员', cageCount: 20, status: 'normal' },
  { id: '5', roomName: '豚鼠房', level: '清洁级', building: '实验动物中心2号楼', floor: '2层', accessDevice: 'DEV-ACC-005', tempMin: 18, tempMax: 25, humidityMin: 45, humidityMax: 65, manager: '李饲养员', cageCount: 15, status: 'maintenance' },
  { id: '6', roomName: '斑马鱼养殖房', level: '清洁级', building: '实验动物中心2号楼', floor: '1层', accessDevice: 'DEV-ACC-006', tempMin: 25, tempMax: 28, humidityMin: 50, humidityMax: 70, manager: '陈技术员', cageCount: 40, status: 'normal' },
  { id: '7', roomName: '普通动物房', level: '普通级', building: '实验动物中心3号楼', floor: '1层', accessDevice: 'DEV-ACC-007', tempMin: 16, tempMax: 28, humidityMin: 30, humidityMax: 70, manager: '王饲养员', cageCount: 25, status: 'normal' },
  { id: '8', roomName: '隔离观察室', level: 'SPF级', building: '实验动物中心1号楼', floor: '1层', accessDevice: 'DEV-ACC-008', tempMin: 20, tempMax: 26, humidityMin: 40, humidityMax: 60, manager: '李饲养员', cageCount: 10, status: 'normal' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  normal: { label: '正常', type: 'success' },
  maintenance: { label: '维护中', type: 'warning' },
  disabled: { label: '停用', type: 'info' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增房间')
const formData = reactive({
  roomName: '',
  level: '',
  building: '',
  floor: '',
  accessDevice: '',
  tempMin: 20,
  tempMax: 26,
  humidityMin: 40,
  humidityMax: 60,
  manager: '',
  status: 'normal'
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.level = ''
  searchForm.building = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增房间'
  Object.assign(formData, {
    roomName: '',
    level: '',
    building: '',
    floor: '',
    accessDevice: '',
    tempMin: 20,
    tempMax: 26,
    humidityMin: 40,
    humidityMax: 60,
    manager: '',
    status: 'normal'
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑房间'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除房间「${row.roomName}」吗？`, '提示', {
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
          <el-input v-model="searchForm.keyword" placeholder="搜索房间名称/负责人" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="环境等级">
          <el-select v-model="searchForm.level" placeholder="全部等级" clearable style="width: 120px">
            <el-option label="普通级" value="普通级" />
            <el-option label="清洁级" value="清洁级" />
            <el-option label="SPF级" value="SPF级" />
          </el-select>
        </el-form-item>
        <el-form-item label="楼宇">
          <el-select v-model="searchForm.building" placeholder="全部楼宇" clearable style="width: 160px">
            <el-option label="实验动物中心1号楼" value="实验动物中心1号楼" />
            <el-option label="实验动物中心2号楼" value="实验动物中心2号楼" />
            <el-option label="实验动物中心3号楼" value="实验动物中心3号楼" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="正常" value="normal" />
            <el-option label="维护中" value="maintenance" />
            <el-option label="停用" value="disabled" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增房间</el-button>
        <el-button :icon="Download">导出列表</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="roomName" label="房间名称" width="150" />
        <el-table-column prop="level" label="环境等级" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="primary" effect="light">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="位置" width="200">
          <template #default="{ row }">
            {{ row.building }} {{ row.floor }}
          </template>
        </el-table-column>
        <el-table-column prop="accessDevice" label="绑定门禁" width="130" />
        <el-table-column label="温湿度上下限" width="220">
          <template #default="{ row }">
            <div class="th-range">
              <span class="temp">温度: {{ row.tempMin }}~{{ row.tempMax }}℃</span>
              <span class="humidity">湿度: {{ row.humidityMin }}~{{ row.humidityMax }}%</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="cageCount" label="笼位数" width="90" align="center" />
        <el-table-column prop="manager" label="负责人" width="100" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View">详情</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="18"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" :close-on-click-modal="false">
      <el-form label-width="120px" style="padding: 10px 0">
        <el-form-item label="房间名称" required>
          <el-input v-model="formData.roomName" placeholder="请输入房间名称" />
        </el-form-item>
        <el-form-item label="环境等级" required>
          <el-select v-model="formData.level" placeholder="请选择" style="width: 100%">
            <el-option label="普通级" value="普通级" />
            <el-option label="清洁级" value="清洁级" />
            <el-option label="SPF级" value="SPF级" />
          </el-select>
        </el-form-item>
        <el-form-item label="所属楼宇">
          <el-select v-model="formData.building" placeholder="请选择" style="width: 100%">
            <el-option label="实验动物中心1号楼" value="实验动物中心1号楼" />
            <el-option label="实验动物中心2号楼" value="实验动物中心2号楼" />
            <el-option label="实验动物中心3号楼" value="实验动物中心3号楼" />
          </el-select>
        </el-form-item>
        <el-form-item label="楼层">
          <el-input v-model="formData.floor" placeholder="如：3层" />
        </el-form-item>
        <el-form-item label="绑定门禁">
          <el-select v-model="formData.accessDevice" placeholder="请选择门禁设备" style="width: 100%">
            <el-option label="DEV-ACC-001" value="DEV-ACC-001" />
            <el-option label="DEV-ACC-002" value="DEV-ACC-002" />
          </el-select>
        </el-form-item>
        <el-form-item label="温度范围">
          <el-input-number v-model="formData.tempMin" :min="0" :max="50" />
          <span style="margin: 0 8px">~</span>
          <el-input-number v-model="formData.tempMax" :min="0" :max="50" />
          <span style="margin-left: 8px">℃</span>
        </el-form-item>
        <el-form-item label="湿度范围">
          <el-input-number v-model="formData.humidityMin" :min="0" :max="100" />
          <span style="margin: 0 8px">~</span>
          <el-input-number v-model="formData.humidityMax" :min="0" :max="100" />
          <span style="margin-left: 8px">%</span>
        </el-form-item>
        <el-form-item label="负责人">
          <el-input v-model="formData.manager" placeholder="请输入负责人" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formData.status">
            <el-radio value="normal">正常</el-radio>
            <el-radio value="maintenance">维护中</el-radio>
            <el-radio value="disabled">停用</el-radio>
          </el-radio-group>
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

.th-range {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;

  .temp {
    color: #e6a23c;
  }

  .humidity {
    color: #409eff;
  }
}
</style>
