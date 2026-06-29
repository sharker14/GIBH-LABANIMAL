<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Download,
  Search,
  Edit,
  View,
  Refresh,
  CircleCheck,
  Warning
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  status: '',
  animalType: ''
})

const tableData = ref([
  { id: 'E2024001', projectNo: 'LAEC-2024-001', projectName: '糖尿病小鼠模型建立与药物筛选研究', principal: '李研究员', department: '代谢疾病研究所', animalTypes: 'C57BL/6小鼠', estimatedQuantity: 200, validFrom: '2024-01-01', validTo: '2024-12-31', status: 'approved' },
  { id: 'E2024002', projectNo: 'LAEC-2024-002', projectName: '神经退行性疾病转基因大鼠模型研究', principal: '王博士', department: '神经科学研究所', animalTypes: 'SD大鼠', estimatedQuantity: 80, validFrom: '2024-02-01', validTo: '2025-01-31', status: 'reviewing' },
  { id: 'E2024003', projectNo: 'LAEC-2024-003', projectName: '抗肿瘤药物兔体内药效评价', principal: '赵教授', department: '肿瘤研究所', animalTypes: '新西兰兔', estimatedQuantity: 60, validFrom: '2024-03-01', validTo: '2024-08-31', status: 'pending' },
  { id: 'E2024004', projectNo: 'LAEC-2024-004', projectName: '豚鼠过敏性哮喘模型建立', principal: '陈研究员', department: '呼吸疾病研究所', animalTypes: '豚鼠', estimatedQuantity: 40, validFrom: '2023-06-01', validTo: '2024-05-31', status: 'expired' },
  { id: 'E2024005', projectNo: 'LAEC-2024-005', projectName: '斑马鱼心血管发育基因功能研究', principal: '刘博士', department: '发育生物学实验室', animalTypes: '斑马鱼', estimatedQuantity: 500, validFrom: '2024-01-15', validTo: '2025-01-14', status: 'rejected' },
  { id: 'E2024006', projectNo: 'LAEC-2024-006', projectName: '小鼠行为学测试与认知功能评估', principal: '周教授', department: '心理学系', animalTypes: 'C57BL/6小鼠', estimatedQuantity: 120, validFrom: '2024-04-01', validTo: '2025-03-31', status: 'draft' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  draft: { label: '待提交', type: 'info' },
  pending: { label: '待审核', type: 'warning' },
  reviewing: { label: '审核中', type: 'warning' },
  approved: { label: '已通过', type: 'success' },
  rejected: { label: '已驳回', type: 'danger' },
  expired: { label: '已过期', type: 'info' }
}

const dialogVisible = ref(false)
const activeTab = ref('base')
const dialogTitle = ref('新增伦理申请')
const formData = reactive({
  source: '',
  projectName: '',
  researchPurpose: '',
  strains: [],
  quantity: 0,
  feedingPeriod: '',
  animalLevel: '',
  experimentPlan: '',
  disposalPlan: '',
  attachments: []
})

const handleAdd = () => {
  dialogTitle.value = '新增伦理申请'
  activeTab.value = 'base'
  dialogVisible.value = true
}

const handleReview = (row: any) => {
  // 跳转到审核页面
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定要删除项目「${row.projectName}」吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSubmit = (type: string) => {
  ElMessage.success(type === 'submit' ? '提交成功' : '草稿已保存')
  dialogVisible.value = false
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索项目编号/名称/负责人" clearable style="width: 260px" />
        </el-form-item>
        <el-form-item label="动物类型">
          <el-select v-model="searchForm.animalType" placeholder="全部类型" clearable style="width: 140px">
            <el-option label="小鼠" value="mouse" />
            <el-option label="大鼠" value="rat" />
            <el-option label="兔" value="rabbit" />
            <el-option label="豚鼠" value="guinea_pig" />
            <el-option label="斑马鱼" value="zebrafish" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 140px">
            <el-option label="待提交" value="draft" />
            <el-option label="待审核" value="pending" />
            <el-option label="审核中" value="reviewing" />
            <el-option label="已通过" value="approved" />
            <el-option label="已驳回" value="rejected" />
            <el-option label="已过期" value="expired" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search">搜索</el-button>
          <el-button :icon="Refresh">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增伦理申请</el-button>
        <el-button :icon="Download">批量导出</el-button>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="projectNo" label="项目编号" width="160" />
        <el-table-column prop="projectName" label="项目名称" min-width="220" show-overflow-tooltip />
        <el-table-column prop="principal" label="负责人" width="100" />
        <el-table-column prop="department" label="所属部门" width="150" />
        <el-table-column prop="animalTypes" label="使用动物" width="150" />
        <el-table-column prop="estimatedQuantity" label="预估数量" width="100" align="center" />
        <el-table-column label="伦理有效期" width="200">
          <template #default="{ row }">
            {{ row.validFrom }} ~ {{ row.validTo }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View">查看</el-button>
            <el-button 
              v-if="row.status === 'pending' || row.status === 'reviewing'" 
              type="success" 
              size="small" 
              link 
              :icon="CircleCheck"
              @click="handleReview(row)"
            >
              审核
            </el-button>
            <el-button type="primary" size="small" link :icon="Edit" v-if="row.status === 'draft'">编辑</el-button>
            <el-button type="warning" size="small" link :icon="Download">导出档案</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="56" :page-sizes="[10, 20, 50]" :page-size="10" />
      </div>
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="800px" :close-on-click-modal="false">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基础信息" name="base">
          <el-form label-width="120px" style="padding: 10px 0">
            <el-form-item label="课题来源">
              <el-select v-model="formData.source" placeholder="请选择课题来源" style="width: 100%">
                <el-option label="国家自然科学基金" value="NSFC" />
                <el-option label="省部级课题" value="provincial" />
                <el-option label="院所自主课题" value="institute" />
                <el-option label="横向合作课题" value="horizontal" />
              </el-select>
            </el-form-item>
            <el-form-item label="项目名称" required>
              <el-input v-model="formData.projectName" placeholder="请输入项目名称" />
            </el-form-item>
            <el-form-item label="研究目的">
              <el-input v-model="formData.researchPurpose" type="textarea" :rows="4" placeholder="请简要描述研究目的" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="动物使用计划" name="animal">
          <el-form label-width="120px" style="padding: 10px 0">
            <el-form-item label="动物品系">
              <el-select v-model="formData.strains" multiple placeholder="请选择动物品系" style="width: 100%">
                <el-option label="C57BL/6小鼠" value="C57BL/6" />
                <el-option label="BALB/c小鼠" value="BALB/c" />
                <el-option label="SD大鼠" value="SD" />
                <el-option label="Wistar大鼠" value="Wistar" />
                <el-option label="新西兰兔" value="NZ rabbit" />
              </el-select>
            </el-form-item>
            <el-form-item label="使用数量">
              <el-input-number v-model="formData.quantity" :min="1" />
            </el-form-item>
            <el-form-item label="饲养周期">
              <el-input v-model="formData.feedingPeriod" placeholder="如：3个月" />
            </el-form-item>
            <el-form-item label="动物等级">
              <el-select v-model="formData.animalLevel" placeholder="请选择" style="width: 100%">
                <el-option label="普通级" value="normal" />
                <el-option label="清洁级" value="clean" />
                <el-option label="SPF级" value="spf" />
              </el-select>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="实验操作方案" name="experiment">
          <el-form label-width="120px" style="padding: 10px 0">
            <el-form-item label="造模方式">
              <el-input type="textarea" :rows="3" v-model="formData.experimentPlan" placeholder="请描述造模方式" />
            </el-form-item>
            <el-form-item label="麻醉方式">
              <el-input placeholder="请描述麻醉方式" />
            </el-form-item>
            <el-form-item label="手术流程">
              <el-input type="textarea" :rows="4" placeholder="请描述手术流程" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="动物处置方案" name="disposal">
          <el-form label-width="120px" style="padding: 10px 0">
            <el-form-item label="安乐死操作">
              <el-input type="textarea" :rows="3" v-model="formData.disposalPlan" placeholder="请描述安乐死操作流程" />
            </el-form-item>
            <el-form-item label="无害化处理">
              <el-input type="textarea" :rows="3" placeholder="请描述无害化处理流程" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="附件上传" name="attachment">
          <el-form label-width="120px" style="padding: 10px 0">
            <el-form-item label="伦理申请表">
              <el-upload action="#" :auto-upload="false">
                <el-button type="primary">上传文件</el-button>
                <template #tip><div class="el-upload__tip">支持PDF格式</div></template>
              </el-upload>
            </el-form-item>
            <el-form-item label="实验方案">
              <el-upload action="#" :auto-upload="false">
                <el-button type="primary">上传文件</el-button>
              </el-upload>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button @click="handleSubmit('draft')">保存草稿</el-button>
        <el-button type="primary" @click="handleSubmit('submit')">提交审核</el-button>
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
