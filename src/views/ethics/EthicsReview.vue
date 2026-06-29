<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Check,
  Close,
  CircleCheck,
  Warning,
  Download,
  View,
  Clock,
  User
} from '@element-plus/icons-vue'

const projectList = ref([
  { id: 'E2024002', projectNo: 'LAEC-2024-002', projectName: '神经退行性疾病转基因大鼠模型研究', principal: '王博士', department: '神经科学研究所', status: 'reviewing' },
  { id: 'E2024003', projectNo: 'LAEC-2024-003', projectName: '抗肿瘤药物兔体内药效评价', principal: '赵教授', department: '肿瘤研究所', status: 'pending' },
  { id: 'E2024006', projectNo: 'LAEC-2024-006', projectName: '小鼠行为学测试与认知功能评估', principal: '周教授', department: '心理学系', status: 'pending' }
])

const currentProject = ref<any>(null)

const reviewForm = reactive({
  result: '',
  opinion: '',
  attachFiles: [] as string[]
})

const timelineData = ref([
  { time: '2024-06-15 09:30:00', name: '王博士', action: '提交伦理申请' },
  { time: '2024-06-16 10:15:00', name: '系统', action: '形式审查通过' },
  { time: '2024-06-17 14:00:00', name: '李委员', action: '分配主审委员' },
  { time: '2024-06-18 16:30:00', name: '张委员', action: '主审意见：动物使用数量合理，实验方案可行' }
])

const activeTab = ref('base')

const handleSelectProject = (row: any) => {
  currentProject.value = row
}

const handlePass = () => {
  ElMessageBox.confirm('确定要通过该伦理申请吗？', '审核确认', {
    confirmButtonText: '确认通过',
    cancelButtonText: '取消',
    type: 'success'
  }).then(() => {
    ElMessage.success('审核通过')
  }).catch(() => {})
}

const handleReject = () => {
  ElMessageBox.confirm('确定要驳回该伦理申请吗？', '审核确认', {
    confirmButtonText: '确认驳回',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('已驳回')
  }).catch(() => {})
}

const handleReturn = () => {
  ElMessage.info('已退回修改')
}

onMounted(() => {
  if (projectList.value.length > 0) {
    handleSelectProject(projectList.value[0])
  }
})
</script>

<template>
  <div class="review-page">
    <div class="content-container">
      <div class="left-panel card">
        <div class="panel-header">待审核项目</div>
        <el-table
          :data="projectList"
          stripe
          style="width: 100%"
          highlight-current-row
          @row-click="handleSelectProject"
        >
          <el-table-column prop="projectNo" label="项目编号" width="150" />
          <el-table-column prop="projectName" label="项目名称" min-width="200" show-overflow-tooltip />
          <el-table-column prop="principal" label="负责人" width="90" />
          <el-table-column label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.status === 'reviewing' ? 'warning' : 'info'" size="small" effect="light">
                {{ row.status === 'reviewing' ? '审核中' : '待审核' }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="right-panel">
        <div class="project-header card" v-if="currentProject">
          <div class="header-left">
            <h3>{{ currentProject.projectName }}</h3>
            <div class="meta">
              <el-tag type="warning" effect="light">{{ currentProject.projectNo }}</el-tag>
              <span class="meta-item">负责人：{{ currentProject.principal }}</span>
              <span class="meta-item">部门：{{ currentProject.department }}</span>
            </div>
          </div>
          <div class="header-right">
            <el-button type="danger" :icon="Close" @click="handleReject">驳回</el-button>
            <el-button type="warning" :icon="Warning" @click="handleReturn">退回修改</el-button>
            <el-button type="success" :icon="Check" @click="handlePass">通过</el-button>
          </div>
        </div>

        <div class="review-content card" v-if="currentProject">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="项目信息" name="base">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="项目编号">{{ currentProject.projectNo }}</el-descriptions-item>
                <el-descriptions-item label="项目名称" :span="2">{{ currentProject.projectName }}</el-descriptions-item>
                <el-descriptions-item label="负责人">王博士</el-descriptions-item>
                <el-descriptions-item label="所属部门">神经科学研究所</el-descriptions-item>
                <el-descriptions-item label="课题来源">国家自然科学基金</el-descriptions-item>
                <el-descriptions-item label="项目编号">NSFC-2024-12345</el-descriptions-item>
                <el-descriptions-item label="研究目的" :span="2">
                  研究阿尔茨海默病转基因大鼠模型的行为学特征及病理机制，探索潜在治疗靶点。
                </el-descriptions-item>
                <el-descriptions-item label="动物品系">SD大鼠</el-descriptions-item>
                <el-descriptions-item label="动物等级">SPF级</el-descriptions-item>
                <el-descriptions-item label="使用数量">80只</el-descriptions-item>
                <el-descriptions-item label="饲养周期">12个月</el-descriptions-item>
              </el-descriptions>
            </el-tab-pane>

            <el-tab-pane label="实验方案" name="experiment">
              <div class="tab-content">
                <h4>造模方式</h4>
                <p>采用Aβ1-42脑立体定位注射法建立阿尔茨海默病大鼠模型，注射部位为海马CA1区。</p>
                <h4>麻醉方式</h4>
                <p>戊巴比妥钠腹腔注射，剂量为50mg/kg体重。</p>
                <h4>实验操作</h4>
                <p>1. 大鼠适应性饲养1周后进行造模手术<br/>
                   2. 术后7天开始行为学测试<br/>
                   3. Morris水迷宫测试学习记忆能力<br/>
                   4. 实验结束后取脑组织进行病理检测</p>
              </div>
            </el-tab-pane>

            <el-tab-pane label="审核操作" name="review">
              <div class="tab-content">
                <el-form label-width="100px">
                  <el-form-item label="审核结果" required>
                    <el-radio-group v-model="reviewForm.result">
                      <el-radio value="pass">通过</el-radio>
                      <el-radio value="reject">驳回</el-radio>
                      <el-radio value="return">退回修改</el-radio>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="审核意见">
                    <el-input
                      v-model="reviewForm.opinion"
                      type="textarea"
                      :rows="6"
                      placeholder="请输入审核意见..."
                    />
                  </el-form-item>
                  <el-form-item label="审核附件">
                    <el-upload action="#" :auto-upload="false" multiple>
                      <el-button type="primary">上传文件</el-button>
                      <template #tip>
                        <div class="el-upload__tip">支持PDF格式，可上传审核意见书等</div>
                      </template>
                    </el-upload>
                  </el-form-item>
                </el-form>
              </div>
            </el-tab-pane>

            <el-tab-pane label="审核时间线" name="timeline">
              <div class="tab-content">
                <el-timeline>
                  <el-timeline-item
                    v-for="(item, index) in timelineData"
                    :key="index"
                    :timestamp="item.time"
                    :type="index === timelineData.length - 1 ? 'primary' : ''"
                  >
                    <div class="timeline-content">
                      <span class="action-user">{{ item.name }}</span>
                      <span class="action-text">{{ item.action }}</span>
                    </div>
                  </el-timeline-item>
                </el-timeline>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>

        <el-empty v-else description="请选择左侧项目进行审核" />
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
    width: 400px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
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

  .project-header {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .header-left {
      h3 {
        margin: 0 0 10px 0;
        font-size: 18px;
        color: #303133;
      }

      .meta {
        display: flex;
        align-items: center;
        gap: 16px;

        .meta-item {
          color: #606266;
          font-size: 13px;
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

    h4 {
      margin: 16px 0 8px 0;
      color: #303133;
      font-size: 14px;
    }

    p {
      line-height: 1.8;
      color: #606266;
      margin: 0 0 10px 0;
    }
  }

  .timeline-content {
    .action-user {
      font-weight: 600;
      color: #303133;
      margin-right: 8px;
    }

    .action-text {
      color: #606266;
    }
  }
}
</style>
