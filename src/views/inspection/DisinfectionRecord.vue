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
  type: '',
  dateRange: [] as string[]
})

const tableData = ref([
  { id: '1', roomName: 'SPF小鼠房A区', type: '日常消毒', method: '喷雾消毒', disinfectant: '过氧乙酸', concentration: '0.5%', area: '50㎡', operator: '李饲养员', operateTime: '2024-06-20 07:30:00', duration: '30分钟', remark: '常规消毒' },
  { id: '2', roomName: 'SPF小鼠房B区', type: '日常消毒', method: '喷雾消毒', disinfectant: '过氧乙酸', concentration: '0.5%', area: '48㎡', operator: '李饲养员', operateTime: '2024-06-20 08:00:00', duration: '28分钟', remark: '常规消毒' },
  { id: '3', roomName: '大鼠繁育房', type: '日常消毒', method: '喷雾消毒', disinfectant: '84消毒液', concentration: '1:100', area: '60㎡', operator: '王饲养员', operateTime: '2024-06-20 07:00:00', duration: '35分钟', remark: '常规消毒' },
  { id: '4', roomName: '兔饲养房', type: '日常消毒', method: '擦拭消毒', disinfectant: '新洁尔灭', concentration: '0.1%', area: '40㎡', operator: '张饲养员', operateTime: '2024-06-20 08:30:00', duration: '40分钟', remark: '常规消毒' },
  { id: '5', roomName: '豚鼠房', type: '终末消毒', method: '熏蒸消毒', disinfectant: '福尔马林', concentration: '30ml/m³', area: '30㎡', operator: '李饲养员', operateTime: '2024-06-19 18:00:00', duration: '12小时', remark: '空笼消毒' },
  { id: '6', roomName: '斑马鱼养殖房', type: '日常消毒', method: '水体消毒', disinfectant: '海水素', concentration: '0.3%', area: '-', operator: '陈技术员', operateTime: '2024-06-20 06:00:00', duration: '60分钟', remark: '水质消毒' },
  { id: '7', roomName: '隔离观察室', type: '强化消毒', method: '喷雾+紫外线', disinfectant: '过氧乙酸+UV', concentration: '0.5%+30W', area: '20㎡', operator: '李饲养员', operateTime: '2024-06-19 16:00:00', duration: '60分钟', remark: '强化消毒处理' },
  { id: '8', roomName: '普通动物房', type: '日常消毒', method: '喷雾消毒', disinfectant: '84消毒液', concentration: '1:100', area: '55㎡', operator: '王饲养员', operateTime: '2024-06-19 07:30:00', duration: '32分钟', remark: '常规消毒' }
])

const typeMap: Record<string, { label: string; type: string }> = {
  daily: { label: '日常消毒', type: 'primary' },
  terminal: { label: '终末消毒', type: 'success' },
  strengthen: { label: '强化消毒', type: 'warning' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增消毒记录')
const formData = reactive({
  roomName: '',
  type: '',
  method: '',
  disinfectant: '',
  concentration: '',
  area: '',
  operator: '',
  duration: '',
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.room = ''
  searchForm.type = ''
  searchForm.dateRange = []
}

const handleAdd = () => {
  dialogTitle.value = '新增消毒记录'
  Object.assign(formData, {
    roomName: '',
    type: '',
    method: '',
    disinfectant: '',
    concentration: '',
    area: '',
    operator: '',
    duration: '',
    remark: ''
  })
  dialogVisible.value = true
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.roomName}`)
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑消毒记录'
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
          <el-input v-model="searchForm.keyword" placeholder="搜索房间/操作人员" clearable style="width: 200px" />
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
        <el-form-item label="消毒类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="日常消毒" value="日常消毒" />
            <el-option label="终末消毒" value="终末消毒" />
            <el-option label="强化消毒" value="强化消毒" />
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
        <el-table-column prop="type" label="消毒类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === '日常消毒' ? 'primary' : row.type === '终末消毒' ? 'success' : 'warning'" size="small" effect="light">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="method" label="消毒方式" width="110" />
        <el-table-column prop="disinfectant" label="消毒剂" width="110" />
        <el-table-column prop="concentration" label="浓度" width="100" />
        <el-table-column prop="area" label="面积" width="80" align="center" />
        <el-table-column prop="operator" label="操作人员" width="100" />
        <el-table-column prop="operateTime" label="操作时间" width="170" />
        <el-table-column prop="duration" label="持续时间" width="100" />
        <el-table-column prop="remark" label="备注" min-width="120" show-overflow-tooltip />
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
          :total="256"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="房间" required>
          <el-select v-model="formData.roomName" placeholder="请选择房间" style="width: 100%">
            <el-option label="SPF小鼠房A区" value="SPF小鼠房A区" />
            <el-option label="SPF小鼠房B区" value="SPF小鼠房B区" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
          </el-select>
        </el-form-item>
        <el-form-item label="消毒类型" required>
          <el-select v-model="formData.type" placeholder="请选择" style="width: 100%">
            <el-option label="日常消毒" value="日常消毒" />
            <el-option label="终末消毒" value="终末消毒" />
            <el-option label="强化消毒" value="强化消毒" />
          </el-select>
        </el-form-item>
        <el-form-item label="消毒方式">
          <el-input v-model="formData.method" placeholder="请输入消毒方式" />
        </el-form-item>
        <el-form-item label="消毒剂">
          <el-input v-model="formData.disinfectant" placeholder="请输入消毒剂" />
        </el-form-item>
        <el-form-item label="浓度">
          <el-input v-model="formData.concentration" placeholder="请输入浓度" />
        </el-form-item>
        <el-form-item label="消毒面积">
          <el-input v-model="formData.area" placeholder="请输入面积" />
        </el-form-item>
        <el-form-item label="操作人员">
          <el-input v-model="formData.operator" placeholder="请输入操作人员" />
        </el-form-item>
        <el-form-item label="持续时间">
          <el-input v-model="formData.duration" placeholder="请输入持续时间" />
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
