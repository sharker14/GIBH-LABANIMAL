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
  room: '',
  status: ''
})

const tableData = ref([
  { id: '1', deviceNo: 'DEV-ACC-001', roomName: 'SPF小鼠房', model: '海康威视DS-K1T671M', status: 'online', frequency: '10s', lastHeartbeat: '2024-06-20 16:30:00', installDate: '2024-01-10' },
  { id: '2', deviceNo: 'DEV-ACC-002', roomName: '大鼠繁育房', model: '海康威视DS-K1T671M', status: 'online', frequency: '10s', lastHeartbeat: '2024-06-20 16:30:05', installDate: '2024-01-12' },
  { id: '3', deviceNo: 'DEV-ACC-003', roomName: '兔饲养房', model: '中控智慧F20', status: 'online', frequency: '30s', lastHeartbeat: '2024-06-20 16:29:40', installDate: '2024-01-15' },
  { id: '4', deviceNo: 'DEV-ACC-004', roomName: '豚鼠房', model: '中控智慧F20', status: 'offline', frequency: '30s', lastHeartbeat: '2024-06-20 14:20:15', installDate: '2024-01-20' },
  { id: '5', deviceNo: 'DEV-ACC-005', roomName: '斑马鱼养殖房', model: '海康威视DS-K1T671M', status: 'online', frequency: '10s', lastHeartbeat: '2024-06-20 16:30:10', installDate: '2024-02-01' },
  { id: '6', deviceNo: 'DEV-ACC-006', roomName: '普通动物房', model: '得力DL-ACS501', status: 'online', frequency: '60s', lastHeartbeat: '2024-06-20 16:29:20', installDate: '2024-02-10' },
  { id: '7', deviceNo: 'DEV-ACC-007', roomName: '隔离观察室', model: '海康威视DS-K1T671M', status: 'online', frequency: '10s', lastHeartbeat: '2024-06-20 16:30:02', installDate: '2024-02-15' },
  { id: '8', deviceNo: 'DEV-ACC-008', roomName: 'SPF大鼠房', model: '海康威视DS-K1T671M', status: 'fault', frequency: '10s', lastHeartbeat: '2024-06-19 08:15:30', installDate: '2024-03-01' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  online: { label: '在线', type: 'success' },
  offline: { label: '离线', type: 'info' },
  fault: { label: '故障', type: 'danger' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增设备')
const formData = reactive({
  deviceNo: '',
  roomName: '',
  model: '',
  frequency: '',
  ip: '',
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增设备'
  Object.assign(formData, {
    deviceNo: '',
    roomName: '',
    model: '',
    frequency: '10s',
    ip: '',
    remark: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑设备'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除设备「${row.deviceNo}」吗？`, '提示', {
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
          <el-input v-model="searchForm.keyword" placeholder="搜索设备编号/型号" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="绑定房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="在线" value="online" />
            <el-option label="离线" value="offline" />
            <el-option label="故障" value="fault" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增设备</el-button>
        <el-button :icon="Download">导出列表</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="success" effect="light">在线 6</el-tag>
        <el-tag type="info" effect="light">离线 1</el-tag>
        <el-tag type="danger" effect="light">故障 1</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="deviceNo" label="设备编号" width="140" />
        <el-table-column prop="roomName" label="绑定房间" width="130" />
        <el-table-column prop="model" label="设备型号" width="180" />
        <el-table-column label="在线状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="frequency" label="采集频率" width="100" align="center" />
        <el-table-column prop="lastHeartbeat" label="最后心跳" width="170" />
        <el-table-column prop="installDate" label="安装日期" width="120" />
        <el-table-column label="操作" width="200" fixed="right">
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
          :total="28"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="设备编号" required>
          <el-input v-model="formData.deviceNo" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="绑定房间" required>
          <el-select v-model="formData.roomName" placeholder="请选择房间" style="width: 100%">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="设备型号">
          <el-input v-model="formData.model" placeholder="请输入设备型号" />
        </el-form-item>
        <el-form-item label="采集频率">
          <el-select v-model="formData.frequency" placeholder="请选择" style="width: 100%">
            <el-option label="10秒" value="10s" />
            <el-option label="30秒" value="30s" />
            <el-option label="60秒" value="60s" />
          </el-select>
        </el-form-item>
        <el-form-item label="设备IP">
          <el-input v-model="formData.ip" placeholder="请输入设备IP地址" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="3" placeholder="请输入备注" />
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
