<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Download,
  Delete,
  Refresh,
  Search,
  Edit,
  User,
  Key,
  View,
  Lock
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  department: '',
  status: ''
})

const tableData = ref([
  { id: '1', employeeId: '2024001', name: '张管理员', department: '实验动物中心', phone: '13800138000', role: '系统管理员', trainingCertExpire: '2026-12-31', accessRooms: '全部房间', status: 'active' },
  { id: '2', employeeId: '2024002', name: '李饲养员', department: '实验动物中心', phone: '13800138001', role: '饲养员', trainingCertExpire: '2025-06-30', accessRooms: 'SPF小鼠房、大鼠房', status: 'active' },
  { id: '3', employeeId: '2024003', name: '王研究员', department: '神经科学研究所', phone: '13800138002', role: '科研人员', trainingCertExpire: '2025-12-31', accessRooms: 'SPF小鼠房', status: 'active' },
  { id: '4', employeeId: '2024004', name: '赵博士', department: '肿瘤研究所', phone: '13800138003', role: '科研人员', trainingCertExpire: '2026-03-15', accessRooms: '大鼠繁育房、兔饲养房', status: 'active' },
  { id: '5', employeeId: '2024005', name: '刘教授', department: '药理学教研室', phone: '13800138004', role: '伦理委员', trainingCertExpire: '2026-08-20', accessRooms: '全部房间', status: 'active' },
  { id: '6', employeeId: '2024006', name: '陈技术员', department: '实验动物中心', phone: '13800138005', role: '饲养员', trainingCertExpire: '2025-01-10', accessRooms: '斑马鱼养殖房', status: 'active' },
  { id: '7', employeeId: '2024007', name: '孙会计', department: '财务处', phone: '13800138006', role: '财务人员', trainingCertExpire: '-', accessRooms: '-', status: 'active' },
  { id: '8', employeeId: '2024008', name: '周助理', department: '实验动物中心', phone: '13800138007', role: '动物中心管理员', trainingCertExpire: '2026-05-30', accessRooms: '全部房间', status: 'disabled' }
])

const dialogVisible = ref(false)
const dialogTitle = ref('新增人员')
const formData = reactive({
  employeeId: '',
  name: '',
  department: '',
  phone: '',
  email: '',
  role: '',
  trainingCertFile: '',
  trainingCertExpire: '',
  accessRooms: [] as string[]
})

const activeTab = ref('base')

const handleSearch = () => {
  ElMessage.info('搜索功能：' + searchForm.keyword)
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.department = ''
  searchForm.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增人员'
  activeTab.value = 'base'
  Object.assign(formData, {
    employeeId: '',
    name: '',
    department: '',
    phone: '',
    email: '',
    role: '',
    trainingCertFile: '',
    trainingCertExpire: '',
    accessRooms: []
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑人员'
  activeTab.value = 'base'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要禁用账号「${row.name}」吗？`, '提示', {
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
          <el-input
            v-model="searchForm.keyword"
            placeholder="搜索工号/姓名/部门"
            clearable
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="部门">
          <el-select v-model="searchForm.department" placeholder="请选择" clearable style="width: 180px">
            <el-option label="实验动物中心" value="实验动物中心" />
            <el-option label="神经科学研究所" value="神经科学研究所" />
            <el-option label="肿瘤研究所" value="肿瘤研究所" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 140px">
            <el-option label="正常" value="active" />
            <el-option label="已禁用" value="disabled" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增人员</el-button>
        <el-button :icon="Download">批量导出</el-button>
        <el-button :icon="Delete" type="danger" plain>批量禁用</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column type="selection" width="50" />
        <el-table-column prop="employeeId" label="工号" width="100" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="department" label="部门" width="150" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="role" label="角色" width="130">
          <template #default="{ row }">
            <el-tag size="small" type="primary" effect="light">{{ row.role }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="trainingCertExpire" label="培训证有效期" width="140" />
        <el-table-column prop="accessRooms" label="门禁权限" min-width="180" show-overflow-tooltip />
        <el-table-column prop="status" label="账号状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'" size="small" effect="light">
              {{ row.status === 'active' ? '正常' : '已禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="primary" size="small" link :icon="Key">分配门禁</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">
              {{ row.status === 'active' ? '禁用' : '启用' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="100"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基础信息" name="base">
          <el-form label-width="100px" style="padding: 10px 0">
            <el-form-item label="工号">
              <el-input v-model="formData.employeeId" placeholder="请输入工号" />
            </el-form-item>
            <el-form-item label="姓名" required>
              <el-input v-model="formData.name" placeholder="请输入姓名" />
            </el-form-item>
            <el-form-item label="部门" required>
              <el-select v-model="formData.department" placeholder="请选择部门" style="width: 100%">
                <el-option label="实验动物中心" value="实验动物中心" />
                <el-option label="神经科学研究所" value="神经科学研究所" />
                <el-option label="肿瘤研究所" value="肿瘤研究所" />
                <el-option label="药理学教研室" value="药理学教研室" />
                <el-option label="财务处" value="财务处" />
              </el-select>
            </el-form-item>
            <el-form-item label="手机号">
              <el-input v-model="formData.phone" placeholder="请输入手机号" />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="formData.email" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="培训证书">
              <el-upload class="upload-demo" action="#" :auto-upload="false">
                <el-button type="primary">上传证书</el-button>
                <template #tip>
                  <div class="el-upload__tip">支持PDF格式，不超过10MB</div>
                </template>
              </el-upload>
            </el-form-item>
            <el-form-item label="有效期至">
              <el-date-picker
                v-model="formData.trainingCertExpire"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="角色权限" name="role">
          <el-form label-width="100px" style="padding: 10px 0">
            <el-form-item label="角色" required>
              <el-select v-model="formData.role" placeholder="请选择角色" style="width: 100%">
                <el-option label="系统管理员" value="系统管理员" />
                <el-option label="动物中心管理员" value="动物中心管理员" />
                <el-option label="饲养员" value="饲养员" />
                <el-option label="科研人员" value="科研人员" />
                <el-option label="伦理委员" value="伦理委员" />
                <el-option label="财务人员" value="财务人员" />
              </el-select>
            </el-form-item>
            <el-form-item label="数据权限">
              <el-radio-group v-model="formData.role">
                <el-radio value="self">仅本人</el-radio>
                <el-radio value="department">本部门</el-radio>
                <el-radio value="all">全中心</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="菜单权限">
              <el-tree
                :data="[{ label: '全部菜单', children: [{ label: '工作台' }, { label: '系统管理' }, { label: '门禁管理' }, { label: '伦理管理' }, { label: '动物管理' }] }]"
                show-checkbox
                default-expand-all
                node-key="id"
              />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="门禁权限" name="access">
          <el-form label-width="100px" style="padding: 10px 0">
            <el-form-item label="授权房间">
              <el-checkbox-group v-model="formData.accessRooms">
                <el-checkbox label="SPF小鼠房" />
                <el-checkbox label="大鼠繁育房" />
                <el-checkbox label="兔饲养房" />
                <el-checkbox label="豚鼠房" />
                <el-checkbox label="斑马鱼养殖房" />
                <el-checkbox label="普通动物房" />
                <el-checkbox label="隔离观察室" />
              </el-checkbox-group>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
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
