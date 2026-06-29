<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Edit,
  Delete,
  Setting,
  View,
  Refresh
} from '@element-plus/icons-vue'

const flowList = ref([
  { id: '1', name: '伦理审批流程', type: 'ethics', typeName: '伦理申请', nodes: 4, status: 'active', createTime: '2024-01-01', description: '伦理申请审批流程，包含形式审查、初审、终审' },
  { id: '2', name: '笼缸申请流程', type: 'cage', typeName: '笼缸申请', nodes: 3, status: 'active', createTime: '2024-01-05', description: '笼缸使用申请审批流程' },
  { id: '3', name: '仪器预约流程', type: 'instrument', typeName: '仪器预约', nodes: 3, status: 'active', createTime: '2024-01-10', description: '大型仪器预约审批流程' },
  { id: '4', name: '门禁申请流程', type: 'access', typeName: '门禁申请', nodes: 3, status: 'active', createTime: '2024-01-15', description: '门禁权限申请审批流程' },
  { id: '5', name: '物资采购流程', type: 'purchase', typeName: '物资采购', nodes: 4, status: 'disabled', createTime: '2024-02-01', description: '实验物资采购审批流程（暂未启用）' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  active: { label: '启用', type: 'success' },
  disabled: { label: '禁用', type: 'info' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增流程')
const formData = reactive({
  name: '',
  type: '',
  description: '',
  nodes: [] as any[]
})

const flowDetailVisible = ref(false)
const currentFlow = ref<any>(null)

const flowNodes = ref([
  { id: 1, name: '申请人提交', type: 'start', assignee: '', assigneeType: 'applicant' },
  { id: 2, name: '形式审查', type: 'approve', assignee: '李助理', assigneeType: 'person' },
  { id: 3, name: '中心主任审批', type: 'approve', assignee: '张主任', assigneeType: 'person' },
  { id: 4, name: '备案', type: 'end', assignee: '', assigneeType: 'system' }
])

const handleAdd = () => {
  dialogTitle.value = '新增流程'
  Object.assign(formData, {
    name: '',
    type: '',
    description: '',
    nodes: []
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑流程'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除流程「${row.name}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleView = (row: any) => {
  currentFlow.value = row
  flowDetailVisible.value = true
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
    <div class="operation-bar-top">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增流程</el-button>
        <el-button :icon="Refresh">刷新</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="flowList" stripe style="width: 100%">
        <el-table-column prop="name" label="流程名称" width="180" />
        <el-table-column prop="typeName" label="适用类型" width="120">
          <template #default="{ row }">
            <el-tag size="small" type="primary" effect="light">{{ row.typeName }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="nodes" label="节点数" width="90" align="center" />
        <el-table-column prop="description" label="流程描述" min-width="250" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="120" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              active-value="active"
              inactive-value="disabled"
              @change="handleToggleStatus(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">查看</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="8"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="流程名称" required>
          <el-input v-model="formData.name" placeholder="请输入流程名称" />
        </el-form-item>
        <el-form-item label="适用类型" required>
          <el-select v-model="formData.type" placeholder="请选择" style="width: 100%">
            <el-option label="伦理申请" value="ethics" />
            <el-option label="笼缸申请" value="cage" />
            <el-option label="仪器预约" value="instrument" />
            <el-option label="门禁申请" value="access" />
          </el-select>
        </el-form-item>
        <el-form-item label="流程描述">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入流程描述" />
        </el-form-item>
        <el-form-item label="流程节点">
          <div class="nodes-list">
            <div v-for="(node, index) in flowNodes" :key="node.id" class="node-item">
              <span class="node-index">{{ index + 1 }}</span>
              <span class="node-name">{{ node.name }}</span>
              <el-tag size="small" :type="node.type === 'approve' ? 'primary' : 'info'">
                {{ node.type === 'start' ? '开始' : node.type === 'approve' ? '审批' : '结束' }}
              </el-tag>
              <span class="node-assignee">{{ node.assignee || '系统' }}</span>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="flowDetailVisible" title="流程详情" width="700px">
      <div class="flow-detail" v-if="currentFlow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="流程名称">{{ currentFlow.name }}</el-descriptions-item>
          <el-descriptions-item label="适用类型">{{ currentFlow.typeName }}</el-descriptions-item>
          <el-descriptions-item label="节点数">{{ currentFlow.nodes }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusMap[currentFlow.status]?.type" size="small">
              {{ statusMap[currentFlow.status]?.label }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="流程描述" :span="2">{{ currentFlow.description }}</el-descriptions-item>
        </el-descriptions>

        <div class="flow-chart">
          <h4>流程图</h4>
          <el-steps :active="4" finish-status="success" align-center>
            <el-step
              v-for="(node, index) in flowNodes"
              :key="node.id"
              :title="node.name"
              :description="node.assignee || '系统'"
            />
          </el-steps>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.list-page {
  .operation-bar-top {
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

.nodes-list {
  width: 100%;

  .node-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    background-color: var(--el-fill-color-light);
    border-radius: 4px;
    margin-bottom: 8px;

    .node-index {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background-color: var(--el-color-primary);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }

    .node-name {
      flex: 1;
      font-weight: 500;
    }

    .node-assignee {
      color: #909399;
      font-size: 13px;
    }
  }
}

.flow-detail {
  .flow-chart {
    margin-top: 20px;
    padding: 30px 20px;
    background-color: var(--el-fill-color-light);
    border-radius: 8px;

    h4 {
      margin: 0 0 20px 0;
      color: #303133;
    }
  }
}
</style>
