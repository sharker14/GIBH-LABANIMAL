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
  room: '',
  direction: '',
  result: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', personName: '张管理员', roomName: 'SPF小鼠房', direction: 'in', passTime: '2024-06-20 08:30:15', result: 'success' },
  { id: '2', personName: '李饲养员', roomName: 'SPF小鼠房', direction: 'in', passTime: '2024-06-20 08:45:32', result: 'success' },
  { id: '3', personName: '王研究员', roomName: 'SPF小鼠房', direction: 'in', passTime: '2024-06-20 09:10:20', result: 'success' },
  { id: '4', personName: '赵博士', roomName: '大鼠繁育房', direction: 'in', passTime: '2024-06-20 09:25:48', result: 'success' },
  { id: '5', personName: '外来人员', roomName: 'SPF小鼠房', direction: 'in', passTime: '2024-06-20 10:05:33', result: 'failed' },
  { id: '6', personName: '李饲养员', roomName: '大鼠繁育房', direction: 'out', passTime: '2024-06-20 10:30:10', result: 'success' },
  { id: '7', personName: '刘教授', roomName: '兔饲养房', direction: 'in', passTime: '2024-06-20 11:00:25', result: 'success' },
  { id: '8', personName: '王研究员', roomName: 'SPF小鼠房', direction: 'out', passTime: '2024-06-20 11:45:50', result: 'success' },
  { id: '9', personName: '陈技术员', roomName: '斑马鱼养殖房', direction: 'in', passTime: '2024-06-20 13:20:08', result: 'success' },
  { id: '10', personName: '张管理员', roomName: 'SPF小鼠房', direction: 'out', passTime: '2024-06-20 17:30:00', result: 'success' }
])

const directionMap: Record<string, { label: string; type: string }> = {
  in: { label: '进入', type: 'success' },
  out: { label: '离开', type: 'info' }
}

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.direction = ''
  searchForm.result = ''
  searchForm.dateRange = []
}

const handleView = (row: any) => {
  ElMessage.info('查看详情')
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索人员姓名" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="进出方向">
          <el-select v-model="searchForm.direction" placeholder="全部" clearable style="width: 100px">
            <el-option label="进入" value="in" />
            <el-option label="离开" value="out" />
          </el-select>
        </el-form-item>
        <el-form-item label="结果">
          <el-select v-model="searchForm.result" placeholder="全部" clearable style="width: 100px">
            <el-option label="成功" value="success" />
            <el-option label="失败" value="failed" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            style="width: 320px"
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
      <div class="bar-right">
        <el-tag type="success" effect="light">今日通行 256</el-tag>
        <el-tag type="danger" effect="light">异常 3</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="personName" label="人员" width="120" />
        <el-table-column prop="roomName" label="房间" width="130" />
        <el-table-column label="进出方向" width="100">
          <template #default="{ row }">
            <el-tag :type="directionMap[row.direction]?.type" size="small" effect="light">
              {{ directionMap[row.direction]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="passTime" label="进出时间" width="170" />
        <el-table-column label="通行结果" width="100">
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
          :total="1258"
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
