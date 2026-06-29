<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Check,
  Close,
  Warning,
  Clock,
  User,
  View
} from '@element-plus/icons-vue'

const applyList = ref([
  { id: '1', type: 'ethics', typeName: '伦理申请', title: '糖尿病小鼠模型建立与药物筛选研究', applicant: '王研究员', applyTime: '2024-06-20 10:30:00', status: 'pending' },
  { id: '2', type: 'cage', typeName: '笼缸申请', title: 'SPF小鼠房笼缸申请-5笼', applicant: '李博士', applyTime: '2024-06-20 09:15:00', status: 'approving' },
  { id: '3', type: 'instrument', typeName: '仪器预约', title: '流式细胞仪预约-6月25日', applicant: '赵博士', applyTime: '2024-06-19 16:00:00', status: 'approving' },
  { id: '4', type: 'access', typeName: '门禁申请', title: '斑马鱼养殖房门禁权限申请', applicant: '吴技术员', applyTime: '2024-06-17 15:45:00', status: 'pending' }
])

const currentApply = ref<any>(null)

const reviewForm = reactive({
  result: '',
  opinion: ''
})

const flowNodes = ref([
  { name: '申请人提交', time: '2024-06-20 10:30:00', operator: '王研究员', status: 'done', content: '提交申请' },
  { name: '形式审查', time: '2024-06-20 11:00:00', operator: '李助理', status: 'done', content: '材料齐全，符合要求' },
  { name: '中心主任审批', time: '', operator: '', status: 'current', content: '' },
  { name: '备案', time: '', operator: '', status: 'pending', content: '' }
])

const handleSelectApply = (row: any) => {
  currentApply.value = row
}

const handlePass = () => {
  ElMessageBox.prompt('请输入审批意见：', '审核确认', {
    confirmButtonText: '确认通过',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入审批意见...'
  }).then(() => {
    ElMessage.success('审核通过')
  }).catch(() => {})
}

const handleReject = () => {
  ElMessageBox.prompt('请输入驳回原因：', '驳回确认', {
    confirmButtonText: '确认驳回',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入驳回原因...',
    type: 'warning'
  }).then(() => {
    ElMessage.success('已驳回')
  }).catch(() => {})
}

const handleReturn = () => {
  ElMessage.info('已退回修改')
}

onMounted(() => {
  if (applyList.value.length > 0) {
    handleSelectApply(applyList.value[0])
  }
})
</script>

<template>
  <div class="review-page">
    <div class="content-container">
      <div class="left-panel card">
        <div class="panel-header">待审核申请</div>
        <el-table
          :data="applyList"
          stripe
          style="width: 100%"
          highlight-current-row
          @row-click="handleSelectApply"
        >
          <el-table-column label="类型" width="80">
            <template #default="{ row }">
              <el-tag size="small" effect="light">{{ row.typeName }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
          <el-table-column prop="applicant" label="申请人" width="80" />
          <el-table-column label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.status === 'pending' ? 'warning' : 'primary'" size="small" effect="light">
                {{ row.status === 'pending' ? '待处理' : '审批中' }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="right-panel">
        <div class="apply-header card" v-if="currentApply">
          <div class="header-left">
            <div class="apply-type">
              <el-tag size="large" effect="dark">{{ currentApply.typeName }}</el-tag>
            </div>
            <h3>{{ currentApply.title }}</h3>
            <div class="meta">
              <span class="meta-item"><el-icon><User /></el-icon> {{ currentApply.applicant }}</span>
              <span class="meta-item"><el-icon><Clock /></el-icon> {{ currentApply.applyTime }}</span>
            </div>
          </div>
          <div class="header-right">
            <el-button type="danger" :icon="Close" @click="handleReject">驳回</el-button>
            <el-button type="warning" :icon="Warning" @click="handleReturn">退回</el-button>
            <el-button type="success" :icon="Check" @click="handlePass">通过</el-button>
          </div>
        </div>

        <div class="review-content card" v-if="currentApply">
          <el-tabs>
            <el-tab-pane label="申请详情" name="detail">
              <div class="tab-content">
                <el-descriptions :column="2" border>
                  <el-descriptions-item label="申请类型">{{ currentApply.typeName }}</el-descriptions-item>
                  <el-descriptions-item label="申请人">{{ currentApply.applicant }}</el-descriptions-item>
                  <el-descriptions-item label="申请时间" :span="2">{{ currentApply.applyTime }}</el-descriptions-item>
                  <el-descriptions-item label="申请事由" :span="2">
                    本项目旨在研究糖尿病小鼠模型的建立方法，并进行相关药物筛选实验。预计使用C57BL/6小鼠50只，饲养周期6个月。
                  </el-descriptions-item>
                  <el-descriptions-item label="关联项目">LAEC-2024-008</el-descriptions-item>
                  <el-descriptions-item label="项目负责人">王研究员</el-descriptions-item>
                </el-descriptions>
              </div>
            </el-tab-pane>

            <el-tab-pane label="审批流程" name="flow">
              <div class="tab-content">
                <el-steps :active="2" direction="vertical" finish-status="success">
                  <el-step title="申请人提交" description="2024-06-20 10:30 王研究员">
                    <template #icon>
                      <el-icon :size="18"><User /></el-icon>
                    </template>
                  </el-step>
                  <el-step title="形式审查" description="2024-06-20 11:00 李助理 - 材料齐全，符合要求">
                    <template #icon>
                      <el-icon :size="18"><Check /></el-icon>
                    </template>
                  </el-step>
                  <el-step title="中心主任审批" description="待处理">
                    <template #icon>
                      <el-icon :size="18"><Clock /></el-icon>
                    </template>
                  </el-step>
                  <el-step title="备案" description="待处理">
                    <template #icon>
                      <el-icon :size="18"><View /></el-icon>
                    </template>
                  </el-step>
                </el-steps>
              </div>
            </el-tab-pane>

            <el-tab-pane label="审批操作" name="review">
              <div class="tab-content">
                <el-form label-width="100px">
                  <el-form-item label="审批结果" required>
                    <el-radio-group v-model="reviewForm.result">
                      <el-radio value="pass">通过</el-radio>
                      <el-radio value="reject">驳回</el-radio>
                      <el-radio value="return">退回修改</el-radio>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="审批意见">
                    <el-input
                      v-model="reviewForm.opinion"
                      type="textarea"
                      :rows="6"
                      placeholder="请输入审批意见..."
                    />
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary">提交审批</el-button>
                  </el-form-item>
                </el-form>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>

        <el-empty v-else description="请选择左侧申请进行审核" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.review-page {
  .content-container {
    display: flex;
    gap: 16px;
    height: calc(100vh - 140px);
  }

  .left-panel {
    width: 420px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .right-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow: hidden;
  }

  .panel-header {
    padding: 12px 16px;
    font-weight: 600;
    font-size: 15px;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .apply-header {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .header-left {
      .apply-type {
        margin-bottom: 10px;
      }

      h3 {
        margin: 0 0 10px 0;
        font-size: 18px;
        color: #303133;
      }

      .meta {
        display: flex;
        align-items: center;
        gap: 20px;
        color: #606266;
        font-size: 13px;

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      }
    }

    .header-right {
      display: flex;
      gap: 10px;
    }
  }

  .review-content {
    flex: 1;
    padding: 16px 20px;
    overflow-y: auto;
  }

  .tab-content {
    padding: 10px 0;
  }
}
</style>
