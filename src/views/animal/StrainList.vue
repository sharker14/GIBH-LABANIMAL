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
  Switch
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  animalType: '',
  feedingLevel: '',
  status: ''
})

const tableData = ref([
  { id: '1', strainName: 'C57BL/6小鼠', animalType: '小鼠', feedingLevel: 'SPF级', dailyPrice: 8.50, status: 'active' },
  { id: '2', strainName: 'BALB/c小鼠', animalType: '小鼠', feedingLevel: 'SPF级', dailyPrice: 8.00, status: 'active' },
  { id: '3', strainName: 'ICR小鼠', animalType: '小鼠', feedingLevel: 'SPF级', dailyPrice: 6.50, status: 'active' },
  { id: '4', strainName: 'SD大鼠', animalType: '大鼠', feedingLevel: 'SPF级', dailyPrice: 15.00, status: 'active' },
  { id: '5', strainName: 'Wistar大鼠', animalType: '大鼠', feedingLevel: 'SPF级', dailyPrice: 14.50, status: 'active' },
  { id: '6', strainName: '新西兰兔', animalType: '兔', feedingLevel: '清洁级', dailyPrice: 25.00, status: 'active' },
  { id: '7', strainName: '日本大耳白兔', animalType: '兔', feedingLevel: '清洁级', dailyPrice: 23.00, status: 'disabled' },
  { id: '8', strainName: 'Hartley豚鼠', animalType: '豚鼠', feedingLevel: '清洁级', dailyPrice: 18.00, status: 'active' }
])

const animalTypes = ['小鼠', '大鼠', '兔', '豚鼠', '斑马鱼']
const feedingLevels = ['普通级', '清洁级', 'SPF级']

const dialogVisible = ref(false)
const dialogTitle = ref('新增品系')
const formData = reactive({
  strainName: '',
  animalType: '',
  feedingLevel: '',
  dailyPrice: 0,
  status: 'active',
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.animalType = ''
  searchForm.feedingLevel = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增品系'
  Object.assign(formData, {
    strainName: '',
    animalType: '',
    feedingLevel: '',
    dailyPrice: 0,
    status: 'active',
    remark: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑品系'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除品系「${row.strainName}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleToggleStatus = (row: any) => {
  row.status = row.status === 'active' ? 'disabled' : 'active'
  ElMessage.success(row.status === 'active' ? '已启用' : '已禁用')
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
          <el-input v-model="searchForm.keyword" placeholder="搜索品系名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="动物类型">
          <el-select v-model="searchForm.animalType" placeholder="全部类型" clearable style="width: 120px">
            <el-option v-for="type in animalTypes" :key="type" :label="type" :value="type" />
          </el-select>
        </el-form-item>
        <el-form-item label="饲养等级">
          <el-select v-model="searchForm.feedingLevel" placeholder="全部等级" clearable style="width: 120px">
            <el-option v-for="level in feedingLevels" :key="level" :label="level" :value="level" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="启用" value="active" />
            <el-option label="禁用" value="disabled" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增品系</el-button>
        <el-button :icon="Download">导出字典</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="strainName" label="品系名称" width="160" />
        <el-table-column prop="animalType" label="动物类型" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="primary" effect="light">{{ row.animalType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="feedingLevel" label="饲养等级" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="warning" effect="light">{{ row.feedingLevel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="dailyPrice" label="单日单价(元)" width="130" align="right">
          <template #default="{ row }">
            <span style="color: #e6a23c; font-weight: 600">¥{{ row.dailyPrice.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="启用状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              active-value="active"
              inactive-value="disabled"
              @change="handleToggleStatus(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="35"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="品系名称" required>
          <el-input v-model="formData.strainName" placeholder="请输入品系名称" />
        </el-form-item>
        <el-form-item label="动物类型" required>
          <el-select v-model="formData.animalType" placeholder="请选择动物类型" style="width: 100%">
            <el-option v-for="type in animalTypes" :key="type" :label="type" :value="type" />
          </el-select>
        </el-form-item>
        <el-form-item label="饲养等级" required>
          <el-select v-model="formData.feedingLevel" placeholder="请选择饲养等级" style="width: 100%">
            <el-option v-for="level in feedingLevels" :key="level" :label="level" :value="level" />
          </el-select>
        </el-form-item>
        <el-form-item label="单日单价" required>
          <el-input-number v-model="formData.dailyPrice" :min="0" :precision="2" :step="0.5" />
          <span style="margin-left: 8px; color: #909399">元/天</span>
        </el-form-item>
        <el-form-item label="启用状态">
          <el-radio-group v-model="formData.status">
            <el-radio value="active">启用</el-radio>
            <el-radio value="disabled">禁用</el-radio>
          </el-radio-group>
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
