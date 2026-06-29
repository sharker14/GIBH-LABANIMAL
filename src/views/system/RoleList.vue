<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Search,
  Refresh,
  Edit,
  Delete,
  Check,
  Close,
  Setting,
  User
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: ''
})

const roleList = ref([
  { id: '1', roleName: '系统管理员', roleCode: 'admin', description: '拥有系统所有权限', userCount: 2, status: 'active', createTime: '2024-01-01' },
  { id: '2', roleName: '动物中心管理员', roleCode: 'animal_admin', description: '负责动物中心日常管理', userCount: 5, status: 'active', createTime: '2024-01-05' },
  { id: '3', roleName: '饲养员', roleCode: 'feeder', description: '负责动物饲养和日常巡检', userCount: 12, status: 'active', createTime: '2024-01-10' },
  { id: '4', roleName: '科研人员', roleCode: 'researcher', description: '可申请伦理、预约仪器', userCount: 30, status: 'active', createTime: '2024-01-15' },
  { id: '5', roleName: '伦理委员', roleCode: 'ethics_member', description: '负责伦理项目审核', userCount: 7, status: 'active', createTime: '2024-01-20' },
  { id: '6', roleName: '财务人员', roleCode: 'finance', description: '负责收费和账单管理', userCount: 3, status: 'active', createTime: '2024-02-01' },
  { id: '7', roleName: '访客', roleCode: 'visitor', description: '仅可查看公开信息', userCount: 0, status: 'disabled', createTime: '2024-02-10' }
])

const currentRole = ref<any>(null)

const dialogVisible = ref(false)
const dialogTitle = ref('新增角色')
const formData = reactive({
  roleName: '',
  roleCode: '',
  description: '',
  status: 'active'
})

const menuTree = ref([
  {
    id: '1',
    label: '工作台',
    children: [
      { id: '1-1', label: '数据概览' },
      { id: '1-2', label: '待办事项' }
    ]
  },
  {
    id: '2',
    label: '系统管理',
    children: [
      { id: '2-1', label: '用户管理' },
      { id: '2-2', label: '角色管理' },
      { id: '2-3', label: '操作日志' },
      { id: '2-4', label: '消息中心' }
    ]
  },
  {
    id: '3',
    label: '门禁管理',
    children: [
      { id: '3-1', label: '设备管理' },
      { id: '3-2', label: '权限分配' },
      { id: '3-3', label: '进出记录' }
    ]
  },
  {
    id: '4',
    label: '伦理管理',
    children: [
      { id: '4-1', label: '伦理申请' },
      { id: '4-2', label: '伦理审核' },
      { id: '4-3', label: '到期预警' },
      { id: '4-4', label: '档案归档' }
    ]
  },
  {
    id: '5',
    label: '动物管理',
    children: [
      { id: '5-1', label: '动物台账' },
      { id: '5-2', label: '品系字典' },
      { id: '5-3', label: '繁育记录' },
      { id: '5-4', label: '转移记录' }
    ]
  }
])

const checkedKeys = ref<string[]>([])

const handleSearch = () => {
  ElMessage.info('搜索功能：' + searchForm.keyword)
}

const handleReset = () => {
  searchForm.keyword = ''
}

const handleSelectRole = (row: any) => {
  currentRole.value = row
  if (row.roleCode === 'admin') {
    checkedKeys.value = ['1', '1-1', '1-2', '2', '2-1', '2-2', '2-3', '2-4', '3', '3-1', '3-2', '3-3', '4', '4-1', '4-2', '4-3', '4-4', '5', '5-1', '5-2', '5-3', '5-4']
  } else if (row.roleCode === 'researcher') {
    checkedKeys.value = ['1', '1-1', '1-2', '4', '4-1']
  } else {
    checkedKeys.value = ['1', '1-1']
  }
}

const handleAdd = () => {
  dialogTitle.value = '新增角色'
  Object.assign(formData, {
    roleName: '',
    roleCode: '',
    description: '',
    status: 'active'
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑角色'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除角色「${row.roleName}」吗？`, '提示', {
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

const handleSavePermission = () => {
  ElMessage.success('权限保存成功')
}

onMounted(() => {
  if (roleList.value.length > 0) {
    handleSelectRole(roleList.value[0])
  }
})
</script>

<template>
  <div class="role-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索角色名称/编码" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增角色</el-button>
      </div>
    </div>

    <div class="content-container">
      <div class="left-panel card">
        <div class="panel-header">角色列表</div>
        <el-table :data="roleList" stripe style="width: 100%" highlight-current-row @row-click="handleSelectRole">
          <el-table-column prop="roleName" label="角色名称" width="140" />
          <el-table-column prop="userCount" label="用户数" width="70" align="center" />
          <el-table-column label="状态" width="70">
            <template #default="{ row }">
              <el-tag :type="row.status === 'active' ? 'success' : 'info'" size="small" effect="light">
                {{ row.status === 'active' ? '启用' : '禁用' }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="right-panel card">
        <div class="panel-header">
          <span>{{ currentRole ? currentRole.roleName + ' - 菜单权限' : '请选择角色' }}</span>
          <el-button v-if="currentRole" type="primary" size="small" :icon="Check" @click="handleSavePermission">保存权限</el-button>
        </div>
        <div class="permission-tree" v-if="currentRole">
          <el-tree
            :data="menuTree"
            show-checkbox
            default-expand-all
            node-key="id"
            v-model:checked-keys="checkedKeys"
          />
        </div>
        <el-empty v-else description="请选择左侧角色查看权限" />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="角色名称" required>
          <el-input v-model="formData.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色编码" required>
          <el-input v-model="formData.roleCode" placeholder="请输入角色编码" />
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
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
.role-page {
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

  .content-container {
    display: flex;
    gap: 16px;
    height: calc(100vh - 280px);
  }

  .left-panel {
    width: 320px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
  }

  .right-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .panel-header {
    padding: 12px 16px;
    font-weight: 600;
    font-size: 15px;
    border-bottom: 1px solid var(--el-border-color-lighter);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .permission-tree {
    padding: 16px;
    flex: 1;
    overflow-y: auto;
  }
}
</style>
