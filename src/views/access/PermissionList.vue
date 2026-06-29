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
  User,
  Key
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  room: '',
  status: ''
})

const tableData = ref([
  { id: '1', personName: '张管理员', rooms: ['SPF小鼠房', '大鼠繁育房', '兔饲养房', '豚鼠房', '斑马鱼养殖房', '普通动物房', '隔离观察室'], effectiveTime: '2024-01-01 00:00:00', expireTime: '2026-12-31 23:59:59', authorizer: '系统管理员', status: 'active' },
  { id: '2', personName: '李饲养员', rooms: ['SPF小鼠房', '大鼠繁育房'], effectiveTime: '2024-01-10 08:00:00', expireTime: '2025-06-30 18:00:00', authorizer: '张管理员', status: 'active' },
  { id: '3', personName: '王研究员', rooms: ['SPF小鼠房'], effectiveTime: '2024-02-01 09:00:00', expireTime: '2025-01-31 18:00:00', authorizer: '张管理员', status: 'active' },
  { id: '4', personName: '赵博士', rooms: ['大鼠繁育房', '兔饲养房'], effectiveTime: '2024-03-01 08:30:00', expireTime: '2024-12-31 18:00:00', authorizer: '张管理员', status: 'active' },
  { id: '5', personName: '刘教授', rooms: ['SPF小鼠房', '大鼠繁育房', '兔饲养房', '豚鼠房', '斑马鱼养殖房'], effectiveTime: '2024-01-15 00:00:00', expireTime: '2026-08-20 23:59:59', authorizer: '系统管理员', status: 'active' },
  { id: '6', personName: '陈技术员', rooms: ['斑马鱼养殖房'], effectiveTime: '2024-02-20 08:00:00', expireTime: '2025-01-20 18:00:00', authorizer: '张管理员', status: 'active' },
  { id: '7', personName: '孙会计', rooms: [], effectiveTime: '-', expireTime: '-', authorizer: '-', status: 'inactive' },
  { id: '8', personName: '周助理', rooms: ['SPF小鼠房', '大鼠繁育房'], effectiveTime: '2024-04-01 08:00:00', expireTime: '2024-10-01 18:00:00', authorizer: '张管理员', status: 'expired' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  active: { label: '有效', type: 'success' },
  inactive: { label: '未授权', type: 'info' },
  expired: { label: '已过期', type: 'warning' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('分配权限')
const formData = reactive({
  personName: '',
  rooms: [] as string[],
  effectiveTime: '',
  expireTime: ''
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
  dialogTitle.value = '分配权限'
  Object.assign(formData, {
    personName: '',
    rooms: [],
    effectiveTime: '',
    expireTime: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑权限'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要撤销「${row.personName}」的门禁权限吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('操作成功')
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
          <el-input v-model="searchForm.keyword" placeholder="搜索人员姓名" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="授权房间">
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
            <el-option label="有效" value="active" />
            <el-option label="未授权" value="inactive" />
            <el-option label="已过期" value="expired" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增授权</el-button>
        <el-button :icon="Download">导出列表</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="personName" label="人员姓名" width="120" />
        <el-table-column label="授权房间" min-width="300">
          <template #default="{ row }">
            <div class="room-tags" v-if="row.rooms && row.rooms.length > 0">
              <el-tag
                v-for="(room, index) in row.rooms.slice(0, 3)"
                :key="index"
                size="small"
                type="primary"
                effect="light"
                style="margin-right: 4px; margin-bottom: 4px"
              >
                {{ room }}
              </el-tag>
              <el-tag
                v-if="row.rooms.length > 3"
                size="small"
                type="info"
                effect="light"
              >
                +{{ row.rooms.length - 3 }}
              </el-tag>
            </div>
            <span v-else style="color: #c0c4cc">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="effectiveTime" label="生效时间" width="170" />
        <el-table-column prop="authorizer" label="授权人" width="120" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="Key" @click="handleEdit(row)">编辑权限</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">撤销</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="59"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="人员" required>
          <el-select v-model="formData.personName" placeholder="请选择人员" style="width: 100%" filterable>
            <el-option label="张管理员" value="张管理员" />
            <el-option label="李饲养员" value="李饲养员" />
            <el-option label="王研究员" value="王研究员" />
            <el-option label="赵博士" value="赵博士" />
            <el-option label="刘教授" value="刘教授" />
          </el-select>
        </el-form-item>
        <el-form-item label="授权房间" required>
          <el-checkbox-group v-model="formData.rooms">
            <el-checkbox label="SPF小鼠房" />
            <el-checkbox label="大鼠繁育房" />
            <el-checkbox label="兔饲养房" />
            <el-checkbox label="豚鼠房" />
            <el-checkbox label="斑马鱼养殖房" />
            <el-checkbox label="普通动物房" />
            <el-checkbox label="隔离观察室" />
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="生效时间" required>
          <el-date-picker
            v-model="formData.effectiveTime"
            type="datetime"
            placeholder="选择生效时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="失效时间" required>
          <el-date-picker
            v-model="formData.expireTime"
            type="datetime"
            placeholder="选择失效时间"
            style="width: 100%"
          />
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

.room-tags {
  display: flex;
  flex-wrap: wrap;
}
</style>
