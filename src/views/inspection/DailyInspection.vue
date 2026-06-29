<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Download,
  View,
  Edit
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  room: '',
  feeder: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', roomName: 'SPF小鼠房A区', feeder: '李饲养员', inspectTime: '2024-06-20 08:30:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] },
  { id: '2', roomName: 'SPF小鼠房B区', feeder: '李饲养员', inspectTime: '2024-06-20 09:00:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] },
  { id: '3', roomName: '大鼠繁育房', feeder: '王饲养员', inspectTime: '2024-06-20 08:45:00', status: 'abnormal', abnormalDesc: 'RAT-B-005笼大鼠食欲减退，需观察', items: ['温度正常', '湿度偏高', '饮水正常', '饲料充足'] },
  { id: '4', roomName: '兔饲养房', feeder: '张饲养员', inspectTime: '2024-06-20 09:15:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] },
  { id: '5', roomName: '豚鼠房', feeder: '李饲养员', inspectTime: '2024-06-20 09:30:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] },
  { id: '6', roomName: '斑马鱼养殖房', feeder: '陈技术员', inspectTime: '2024-06-20 08:00:00', status: 'normal', abnormalDesc: '-', items: ['水温正常', '水质正常', '饲料充足'] },
  { id: '7', roomName: 'SPF小鼠房A区', feeder: '李饲养员', inspectTime: '2024-06-19 16:30:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] },
  { id: '8', roomName: '大鼠繁育房', feeder: '王饲养员', inspectTime: '2024-06-19 17:00:00', status: 'normal', abnormalDesc: '-', items: ['温度正常', '湿度正常', '饮水正常', '饲料充足'] }
])

const statusMap: Record<string, { label: string; type: string }> = {
  normal: { label: '正常', type: 'success' },
  abnormal: { label: '异常', type: 'warning' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增巡检记录')
const formData = reactive({
  roomName: '',
  feeder: '',
  temperature: '',
  humidity: '',
  items: [] as string[],
  abnormalDesc: ''
})

const detailDialogVisible = ref(false)
const currentRecord = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.feeder = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增巡检记录'
  Object.assign(formData, {
    roomName: '',
    feeder: '',
    temperature: '',
    humidity: '',
    items: [],
    abnormalDesc: ''
  })
  dialogVisible.value = true
}

const handleView = (row: any) => {
  currentRecord.value = row
  detailDialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑巡检记录'
  Object.assign(formData, row)
  dialogVisible.value = true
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
          <el-input v-model="searchForm.keyword" placeholder="搜索房间/饲养员" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
          </el-select>
        </el-form-item>
        <el-form-item label="饲养员">
          <el-select v-model="searchForm.feeder" placeholder="全部" clearable style="width: 120px">
            <el-option label="李饲养员" value="李饲养员" />
            <el-option label="王饲养员" value="王饲养员" />
            <el-option label="张饲养员" value="张饲养员" />
            <el-option label="陈技术员" value="陈技术员" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增记录</el-button>
        <el-button :icon="Download">导出记录</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="roomName" label="房间" width="140" />
        <el-table-column prop="feeder" label="饲养员" width="100" />
        <el-table-column prop="inspectTime" label="巡检时间" width="170" />
        <el-table-column label="巡检项目" min-width="200">
          <template #default="{ row }">
            <div class="inspect-items">
              <el-tag
                v-for="(item, index) in row.items"
                :key="index"
                size="small"
                type="success"
                effect="light"
                style="margin-right: 4px; margin-bottom: 4px"
              >
                {{ item }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="abnormalDesc" label="异常描述" min-width="200" show-overflow-tooltip>
          <template #default="{ row }">
            <span v-if="row.status === 'abnormal'" style="color: #e6a23c">{{ row.abnormalDesc }}</span>
            <span v-else style="color: #c0c4cc">-</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="186"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="550px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="房间" required>
          <el-select v-model="formData.roomName" placeholder="请选择房间" style="width: 100%">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
          </el-select>
        </el-form-item>
        <el-form-item label="饲养员" required>
          <el-input v-model="formData.feeder" placeholder="请输入饲养员" />
        </el-form-item>
        <el-form-item label="温度">
          <el-input v-model="formData.temperature" placeholder="请输入温度" />
        </el-form-item>
        <el-form-item label="湿度">
          <el-input v-model="formData.humidity" placeholder="请输入湿度" />
        </el-form-item>
        <el-form-item label="巡检项目">
          <el-checkbox-group v-model="formData.items">
            <el-checkbox label="温度正常" />
            <el-checkbox label="湿度正常" />
            <el-checkbox label="饮水正常" />
            <el-checkbox label="饲料充足" />
            <el-checkbox label="设备正常" />
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="异常描述">
          <el-input v-model="formData.abnormalDesc" type="textarea" :rows="3" placeholder="如有异常请描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailDialogVisible" title="巡检详情" width="550px">
      <el-descriptions :column="2" border v-if="currentRecord">
        <el-descriptions-item label="房间">{{ currentRecord.roomName }}</el-descriptions-item>
        <el-descriptions-item label="饲养员">{{ currentRecord.feeder }}</el-descriptions-item>
        <el-descriptions-item label="巡检时间" :span="2">{{ currentRecord.inspectTime }}</el-descriptions-item>
        <el-descriptions-item label="状态" :span="2">
          <el-tag :type="statusMap[currentRecord.status]?.type" size="small">
            {{ statusMap[currentRecord.status]?.label }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="巡检项目" :span="2">
          <el-tag
            v-for="(item, index) in currentRecord.items"
            :key="index"
            size="small"
            type="success"
            effect="light"
            style="margin-right: 4px; margin-bottom: 4px"
          >
            {{ item }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="异常描述" :span="2" v-if="currentRecord.status === 'abnormal'">
          {{ currentRecord.abnormalDesc }}
        </el-descriptions-item>
      </el-descriptions>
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

.inspect-items {
  display: flex;
  flex-wrap: wrap;
}
</style>
