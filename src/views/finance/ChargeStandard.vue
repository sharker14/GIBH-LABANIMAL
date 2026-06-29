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
  Setting,
  Money
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  category: '',
  status: ''
})

const tableData = ref([
  { id: '1', name: 'SPF小鼠饲养费', category: '动物饲养', unit: '元/笼/天', price: 8.50, description: '含饲料、垫料、人工', status: 'active', createTime: '2024-01-01' },
  { id: '2', name: 'SPF大鼠饲养费', category: '动物饲养', unit: '元/笼/天', price: 15.00, description: '含饲料、垫料、人工', status: 'active', createTime: '2024-01-01' },
  { id: '3', name: '清洁级兔饲养费', category: '动物饲养', unit: '元/只/天', price: 25.00, description: '含饲料、人工', status: 'active', createTime: '2024-01-01' },
  { id: '4', name: '豚鼠饲养费', category: '动物饲养', unit: '元/只/天', price: 18.00, description: '含饲料、垫料、人工', status: 'active', createTime: '2024-01-01' },
  { id: '5', name: '斑马鱼饲养费', category: '动物饲养', unit: '元/缸/天', price: 12.00, description: '含饲料、水质维护', status: 'active', createTime: '2024-01-01' },
  { id: '6', name: '流式细胞仪使用', category: '仪器使用', unit: '元/小时', price: 200.00, description: '含技术支持', status: 'active', createTime: '2024-01-05' },
  { id: '7', name: '激光共聚焦显微镜', category: '仪器使用', unit: '元/小时', price: 300.00, description: '含技术支持', status: 'active', createTime: '2024-01-05' },
  { id: '8', name: '伦理审查费', category: '服务费用', unit: '元/项', price: 500.00, description: '首次审查费用', status: 'active', createTime: '2024-01-10' }
])

const categories = ['动物饲养', '仪器使用', '服务费用', '其他费用']

const statusMap: Record<string, { label: string; type: string }> = {
  active: { label: '启用', type: 'success' },
  disabled: { label: '禁用', type: 'info' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增收费项目')
const formData = reactive({
  name: '',
  category: '',
  unit: '',
  price: 0,
  description: '',
  status: 'active'
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.category = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增收费项目'
  Object.assign(formData, {
    name: '',
    category: '',
    unit: '',
    price: 0,
    description: '',
    status: 'active'
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑收费项目'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除「${row.name}」吗？`, '提示', {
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
          <el-input v-model="searchForm.keyword" placeholder="搜索收费项目" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="费用类别">
          <el-select v-model="searchForm.category" placeholder="全部类别" clearable style="width: 130px">
            <el-option v-for="cat in categories" :key="cat" :label="cat" :value="cat" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增收费项目</el-button>
        <el-button :icon="Download">导出标准</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="name" label="收费项目" width="200" />
        <el-table-column prop="category" label="费用类别" width="120">
          <template #default="{ row }">
            <el-tag size="small" type="primary" effect="light">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="计量单位" width="120" align="center" />
        <el-table-column prop="price" label="收费标准" width="130" align="right">
          <template #default="{ row }">
            <span style="color: #e6a23c; font-weight: 600; font-size: 15px">¥{{ row.price.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="说明" min-width="200" show-overflow-tooltip />
        <el-table-column label="状态" width="90" align="center">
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
          :total="25"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="项目名称" required>
          <el-input v-model="formData.name" placeholder="请输入项目名称" />
        </el-form-item>
        <el-form-item label="费用类别" required>
          <el-select v-model="formData.category" placeholder="请选择类别" style="width: 100%">
            <el-option v-for="cat in categories" :key="cat" :label="cat" :value="cat" />
          </el-select>
        </el-form-item>
        <el-form-item label="计量单位" required>
          <el-input v-model="formData.unit" placeholder="如：元/天/笼" />
        </el-form-item>
        <el-form-item label="收费标准" required>
          <el-input-number v-model="formData.price" :min="0" :precision="2" :step="1" />
          <span style="margin-left: 8px; color: #909399">元</span>
        </el-form-item>
        <el-form-item label="说明">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入说明" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formData.status">
            <el-radio value="active">启用</el-radio>
            <el-radio value="disabled">禁用</el-radio>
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
</style>
