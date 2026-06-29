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
  paramType: '',
  status: ''
})

const tableData = ref([
  { id: '1', deviceNo: 'ENV-TH-001', roomName: 'SPF小鼠房A区', deviceType: '温湿度传感器', params: '温度、湿度', status: 'online', lastData: '23.5℃ / 52%', lastUpdate: '2024-06-20 16:30:00', installDate: '2024-01-10' },
  { id: '2', deviceNo: 'ENV-TH-002', roomName: 'SPF小鼠房B区', deviceType: '温湿度传感器', params: '温度、湿度', status: 'online', lastData: '22.8℃ / 55%', lastUpdate: '2024-06-20 16:30:00', installDate: '2024-01-12' },
  { id: '3', deviceNo: 'ENV-TH-003', roomName: '大鼠繁育房', deviceType: '温湿度传感器', params: '温度、湿度', status: 'online', lastData: '24.2℃ / 48%', lastUpdate: '2024-06-20 16:29:55', installDate: '2024-01-15' },
  { id: '4', deviceNo: 'ENV-AQ-001', roomName: 'SPF小鼠房A区', deviceType: '空气质量传感器', params: 'CO2、PM2.5', status: 'online', lastData: '650ppm / 12μg/m³', lastUpdate: '2024-06-20 16:30:00', installDate: '2024-01-20' },
  { id: '5', deviceNo: 'ENV-TH-004', roomName: '兔饲养房', deviceType: '温湿度传感器', params: '温度、湿度', status: 'offline', lastData: '21.5℃ / 60%', lastUpdate: '2024-06-20 14:20:00', installDate: '2024-02-01' },
  { id: '6', deviceNo: 'ENV-TH-005', roomName: '豚鼠房', deviceType: '温湿度传感器', params: '温度、湿度', status: 'fault', lastData: '-', lastUpdate: '-', installDate: '2024-02-10' },
  { id: '7', deviceNo: 'ENV-AQ-002', roomName: '大鼠繁育房', deviceType: '空气质量传感器', params: 'CO2、氨气', status: 'online', lastData: '800ppm / 3ppm', lastUpdate: '2024-06-20 16:29:50', installDate: '2024-02-15' },
  { id: '8', deviceNo: 'ENV-LT-001', roomName: '斑马鱼养殖房', deviceType: '光照传感器', params: '光照强度', status: 'online', lastData: '350lux', lastUpdate: '2024-06-20 16:30:05', installDate: '2024-03-01' }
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
  deviceType: '',
  params: '',
  ip: '',
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.paramType = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增设备'
  Object.assign(formData, {
    deviceNo: '',
    roomName: '',
    deviceType: '',
    params: '',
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
          <el-input v-model="searchForm.keyword" placeholder="搜索设备编号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="绑定房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="采集参数">
          <el-select v-model="searchForm.paramType" placeholder="全部参数" clearable style="width: 130px">
            <el-option label="温度" value="temperature" />
            <el-option label="湿度" value="humidity" />
            <el-option label="CO2" value="co2" />
            <el-option label="光照" value="light" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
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
        <el-table-column prop="deviceNo" label="设备编号" width="130" />
        <el-table-column prop="roomName" label="绑定房间" width="140" />
        <el-table-column prop="deviceType" label="设备类型" width="140" />
        <el-table-column prop="params" label="采集参数" width="140" />
        <el-table-column prop="lastData" label="最新数据" width="160" />
        <el-table-column label="在线状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="lastUpdate" label="最后更新" width="170" />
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
          :total="24"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="设备编号" required>
          <el-input v-model="formData.deviceNo" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="绑定房间" required>
          <el-select v-model="formData.roomName" placeholder="请选择房间" style="width: 100%">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
          </el-select>
        </el-form-item>
        <el-form-item label="设备类型" required>
          <el-select v-model="formData.deviceType" placeholder="请选择类型" style="width: 100%">
            <el-option label="温湿度传感器" value="温湿度传感器" />
            <el-option label="空气质量传感器" value="空气质量传感器" />
            <el-option label="光照传感器" value="光照传感器" />
          </el-select>
        </el-form-item>
        <el-form-item label="采集参数">
          <el-input v-model="formData.params" placeholder="如：温度、湿度" />
        </el-form-item>
        <el-form-item label="设备IP">
          <el-input v-model="formData.ip" placeholder="请输入设备IP" />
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
