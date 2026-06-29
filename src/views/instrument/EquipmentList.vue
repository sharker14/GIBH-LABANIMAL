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
  View,
  Setting
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  category: '',
  status: '',
  location: ''
})

const tableData = ref([
  { id: '1', equipNo: 'INS-001', name: '流式细胞仪', category: '分析仪器', model: 'BD FACSCanto II', manufacturer: 'BD生物科学', location: '公共实验平台1号室', status: 'normal', purchaseDate: '2022-05-10', price: 850000, manager: '陈工程师' },
  { id: '2', equipNo: 'INS-002', name: '激光共聚焦显微镜', category: '显微成像', model: 'Zeiss LSM 980', manufacturer: '蔡司', location: '公共实验平台2号室', status: 'normal', purchaseDate: '2023-03-15', price: 1200000, manager: '王工程师' },
  { id: '3', equipNo: 'INS-003', name: '高速离心机', category: '分离设备', model: 'Eppendorf 5810R', manufacturer: '艾本德', location: '分子生物学实验室', status: 'maintenance', purchaseDate: '2021-08-20', price: 68000, manager: '李技术员' },
  { id: '4', equipNo: 'INS-004', name: 'PCR仪', category: '分子生物学', model: 'Bio-Rad T100', manufacturer: '伯乐', location: '分子生物学实验室', status: 'normal', purchaseDate: '2022-11-05', price: 45000, manager: '李技术员' },
  { id: '5', equipNo: 'INS-005', name: '超净工作台', category: '生物安全', model: 'Thermo 1300 Series A2', manufacturer: '赛默飞', location: '细胞培养室', status: 'normal', purchaseDate: '2023-01-10', price: 35000, manager: '张技术员' },
  { id: '6', equipNo: 'INS-006', name: '荧光显微镜', category: '显微成像', model: 'Olympus BX53', manufacturer: '奥林巴斯', location: '公共实验平台2号室', status: 'normal', purchaseDate: '2022-07-20', price: 180000, manager: '王工程师' },
  { id: '7', equipNo: 'INS-007', name: 'CO2培养箱', category: '培养设备', model: 'Thermo Heracell 150i', manufacturer: '赛默飞', location: '细胞培养室', status: 'normal', purchaseDate: '2023-04-12', price: 52000, manager: '张技术员' },
  { id: '8', equipNo: 'INS-008', name: '酶标仪', category: '分析仪器', model: 'BioTek Synergy H1', manufacturer: '伯腾', location: '公共实验平台1号室', status: 'fault', purchaseDate: '2021-12-01', price: 95000, manager: '陈工程师' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  normal: { label: '正常', type: 'success' },
  maintenance: { label: '维护中', type: 'warning' },
  fault: { label: '故障', type: 'danger' },
  scrap: { label: '已报废', type: 'info' }
}

const dialogVisible = ref(false)
const dialogTitle = ref('新增设备')
const formData = reactive({
  equipNo: '',
  name: '',
  category: '',
  model: '',
  manufacturer: '',
  location: '',
  manager: '',
  purchaseDate: '',
  price: 0,
  remark: ''
})

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.category = ''
  searchForm.status = ''
  searchForm.location = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增设备'
  Object.assign(formData, {
    equipNo: '',
    name: '',
    category: '',
    model: '',
    manufacturer: '',
    location: '',
    manager: '',
    purchaseDate: '',
    price: 0,
    remark: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑设备'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除设备「${row.name}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleView = (row: any) => {
  ElMessage.info(`查看详情：${row.name}`)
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
          <el-input v-model="searchForm.keyword" placeholder="搜索设备名称/编号" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="设备类别">
          <el-select v-model="searchForm.category" placeholder="全部类别" clearable style="width: 130px">
            <el-option label="分析仪器" value="分析仪器" />
            <el-option label="显微成像" value="显微成像" />
            <el-option label="分离设备" value="分离设备" />
            <el-option label="分子生物学" value="分子生物学" />
            <el-option label="培养设备" value="培养设备" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 110px">
            <el-option label="正常" value="normal" />
            <el-option label="维护中" value="maintenance" />
            <el-option label="故障" value="fault" />
            <el-option label="已报废" value="scrap" />
          </el-select>
        </el-form-item>
        <el-form-item label="存放位置">
          <el-input v-model="searchForm.location" placeholder="搜索位置" clearable style="width: 150px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增设备</el-button>
        <el-button :icon="Download">导出档案</el-button>
      </div>
      <div class="bar-right">
        <el-tag type="success" effect="light">正常 6</el-tag>
        <el-tag type="warning" effect="light">维护中 1</el-tag>
        <el-tag type="danger" effect="light">故障 1</el-tag>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="equipNo" label="设备编号" width="110" />
        <el-table-column prop="name" label="设备名称" width="160" />
        <el-table-column prop="category" label="类别" width="100">
          <template #default="{ row }">
            <el-tag size="small" type="info" effect="light">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="model" label="型号" width="160" />
        <el-table-column prop="manufacturer" label="生产厂家" width="120" />
        <el-table-column prop="location" label="存放位置" width="150" />
        <el-table-column prop="manager" label="管理员" width="90" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">详情</el-button>
            <el-button type="primary" size="small" link :icon="Edit" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="32"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="650px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="设备编号" required>
          <el-input v-model="formData.equipNo" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="设备名称" required>
          <el-input v-model="formData.name" placeholder="请输入设备名称" />
        </el-form-item>
        <el-form-item label="设备类别" required>
          <el-select v-model="formData.category" placeholder="请选择" style="width: 100%">
            <el-option label="分析仪器" value="分析仪器" />
            <el-option label="显微成像" value="显微成像" />
            <el-option label="分离设备" value="分离设备" />
            <el-option label="分子生物学" value="分子生物学" />
            <el-option label="培养设备" value="培养设备" />
          </el-select>
        </el-form-item>
        <el-form-item label="型号">
          <el-input v-model="formData.model" placeholder="请输入型号" />
        </el-form-item>
        <el-form-item label="生产厂家">
          <el-input v-model="formData.manufacturer" placeholder="请输入生产厂家" />
        </el-form-item>
        <el-form-item label="存放位置">
          <el-input v-model="formData.location" placeholder="请输入存放位置" />
        </el-form-item>
        <el-form-item label="管理员">
          <el-input v-model="formData.manager" placeholder="请输入管理员" />
        </el-form-item>
        <el-form-item label="购置日期">
          <el-date-picker v-model="formData.purchaseDate" type="date" placeholder="选择日期" style="width: 100%" />
        </el-form-item>
        <el-form-item label="购置金额">
          <el-input-number v-model="formData.price" :min="0" :precision="2" />
          <span style="margin-left: 8px">元</span>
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
