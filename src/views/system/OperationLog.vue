<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download,
  View
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  module: '',
  result: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', username: 'admin', name: '张管理员', module: '用户管理', content: '新增用户：李饲养员', ip: '192.168.1.100', operateTime: '2024-06-20 10:30:25', result: 'success' },
  { id: '2', username: 'admin', name: '张管理员', module: '角色管理', content: '修改角色权限：饲养员', ip: '192.168.1.100', operateTime: '2024-06-20 11:15:42', result: 'success' },
  { id: '3', username: 'wangyh', name: '王研究员', module: '伦理管理', content: '提交伦理申请：LAEC-2024-008', ip: '192.168.1.105', operateTime: '2024-06-20 14:20:18', result: 'success' },
  { id: '4', username: 'lisy', name: '李饲养员', module: '动物管理', content: '新增繁育记录：配对P20240620', ip: '192.168.1.108', operateTime: '2024-06-20 15:45:33', result: 'success' },
  { id: '5', username: 'admin', name: '张管理员', module: '门禁管理', content: '添加门禁设备：DEV-ACC-005', ip: '192.168.1.100', operateTime: '2024-06-20 16:00:12', result: 'success' },
  { id: '6', username: 'zhaobsh', name: '赵博士', module: '仪器预约', content: '预约仪器：流式细胞仪', ip: '192.168.1.110', operateTime: '2024-06-20 16:30:55', result: 'failed' },
  { id: '7', username: 'admin', name: '张管理员', module: '系统设置', content: '修改系统参数：采集频率', ip: '192.168.1.100', operateTime: '2024-06-19 09:10:20', result: 'success' },
  { id: '8', username: 'lisy', name: '李饲养员', module: '巡检管理', content: '提交日常巡检记录', ip: '192.168.1.108', operateTime: '2024-06-19 17:25:48', result: 'success' }
])

const detailDialogVisible = ref(false)
const currentLog = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.module = ''
  searchForm.result = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  currentLog.value = row
  detailDialogVisible.value = true
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索用户名/姓名/操作内容" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="操作模块">
          <el-select v-model="searchForm.module" placeholder="全部模块" clearable style="width: 140px">
            <el-option label="用户管理" value="用户管理" />
            <el-option label="角色管理" value="角色管理" />
            <el-option label="伦理管理" value="伦理管理" />
            <el-option label="动物管理" value="动物管理" />
            <el-option label="门禁管理" value="门禁管理" />
            <el-option label="系统设置" value="系统设置" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作结果">
          <el-select v-model="searchForm.result" placeholder="全部结果" clearable style="width: 120px">
            <el-option label="成功" value="success" />
            <el-option label="失败" value="failed" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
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
        <el-button :icon="Download">导出日志</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="module" label="操作模块" width="120">
          <template #default="{ row }">
            <el-tag size="small" type="info" effect="light">{{ row.module }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="操作内容" min-width="220" show-overflow-tooltip />
        <el-table-column prop="ip" label="操作IP" width="140" />
        <el-table-column prop="operateTime" label="操作时间" width="170" />
        <el-table-column prop="result" label="操作结果" width="100">
          <template #default="{ row }">
            <el-tag :type="row.result === 'success' ? 'success' : 'danger'" size="small" effect="light">
              {{ row.result === 'success' ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="256"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="detailDialogVisible" title="日志详情" width="600px">
      <el-descriptions :column="2" border v-if="currentLog">
        <el-descriptions-item label="用户名">{{ currentLog.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ currentLog.name }}</el-descriptions-item>
        <el-descriptions-item label="操作模块">{{ currentLog.module }}</el-descriptions-item>
        <el-descriptions-item label="操作结果">
          <el-tag :type="currentLog.result === 'success' ? 'success' : 'danger'" size="small">
            {{ currentLog.result === 'success' ? '成功' : '失败' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="操作IP">{{ currentLog.ip }}</el-descriptions-item>
        <el-descriptions-item label="操作时间">{{ currentLog.operateTime }}</el-descriptions-item>
        <el-descriptions-item label="操作内容" :span="2">{{ currentLog.content }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button type="primary" @click="detailDialogVisible = false">关闭</el-button>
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
</style>
