<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Check,
  Delete as DeleteIcon,
  Bell,
  Warning,
  SuccessFilled,
  InfoFilled,
  View
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  type: '',
  isRead: ''
})

const tableData = ref([
  { id: '1', type: 'system', title: '系统维护通知', content: '系统将于本周六凌晨2点至4点进行系统维护，届时系统将暂停服务，请提前做好相关工作安排。', sendTime: '2024-06-20 09:00:00', isRead: false },
  { id: '2', type: 'approval', title: '伦理申请审核通过', content: '您提交的伦理申请「LAEC-2024-008 糖尿病小鼠模型研究」已通过伦理委员会审核，请及时查看。', sendTime: '2024-06-19 15:30:25', isRead: false },
  { id: '3', type: 'warning', title: '环境告警：SPF小鼠房温度超标', content: 'SPF小鼠房温度超过上限26.5℃，当前温度27.2℃，请及时检查空调设备。', sendTime: '2024-06-19 14:20:18', isRead: false },
  { id: '4', type: 'approval', title: '仪器预约申请已批准', content: '您预约的「流式细胞仪」2024-06-21 09:00-12:00 时段已批准，请准时使用。', sendTime: '2024-06-19 10:15:42', isRead: true },
  { id: '5', type: 'system', title: '培训证书即将到期', content: '您的实验动物从业人员培训证书将于2024-07-15到期，请及时参加继续教育并更新证书。', sendTime: '2024-06-18 16:00:00', isRead: true },
  { id: '6', type: 'business', title: '笼缸分配成功', content: '您申请的SPF小鼠房笼缸已分配成功，笼缸编号：SPF-A-015，请到动物中心办理相关手续。', sendTime: '2024-06-18 11:30:12', isRead: true },
  { id: '7', type: 'warning', title: '伦理项目即将到期', content: '项目「LAEC-2024-003 抗肿瘤药物兔体内药效评价」将于30天后到期，请及时办理延期或结题手续。', sendTime: '2024-06-17 09:00:00', isRead: true },
  { id: '8', type: 'business', title: '账单生成通知', content: '2024年6月费用账单已生成，请及时登录系统查看并确认。', sendTime: '2024-06-16 08:00:00', isRead: true }
])

const typeMap: Record<string, { label: string; type: string; icon: any }> = {
  system: { label: '系统通知', type: 'primary', icon: InfoFilled },
  approval: { label: '审批通知', type: 'success', icon: SuccessFilled },
  warning: { label: '告警通知', type: 'danger', icon: Warning },
  business: { label: '业务通知', type: 'warning', icon: Bell }
}

const detailDialogVisible = ref(false)
const currentMsg = ref<any>(null)

const handleSearch = () => {
  ElMessage.info('搜索功能')
}

const handleReset = () => {
  searchForm.keyword = ''
  searchForm.type = ''
  searchForm.isRead = ''
}

const handleView = (row: any) => {
  currentMsg.value = row
  row.isRead = true
  detailDialogVisible.value = true
}

const handleMarkAllRead = () => {
  tableData.value.forEach(item => {
    item.isRead = true
  })
  ElMessage.success('已全部标为已读')
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm('确定要删除这条消息吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const unreadCount = () => {
  return tableData.value.filter(item => !item.isRead).length
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索标题/内容" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="消息类型">
          <el-select v-model="searchForm.type" placeholder="全部类型" clearable style="width: 140px">
            <el-option label="系统通知" value="system" />
            <el-option label="审批通知" value="approval" />
            <el-option label="告警通知" value="warning" />
            <el-option label="业务通知" value="business" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.isRead" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="未读" value="false" />
            <el-option label="已读" value="true" />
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
        <el-button type="primary" :icon="Check" @click="handleMarkAllRead">全部标为已读</el-button>
        <el-button :icon="DeleteIcon" type="danger" plain>批量删除</el-button>
      </div>
      <div class="bar-right">
        <el-badge :value="unreadCount()" class="item">
          <span style="color: #909399; font-size: 14px">未读消息</span>
        </el-badge>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column type="selection" width="50" />
        <el-table-column label="消息类型" width="110">
          <template #default="{ row }">
            <el-tag :type="typeMap[row.type]?.type" size="small" effect="light">
              {{ typeMap[row.type]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" min-width="200">
          <template #default="{ row }">
            <span :class="{ 'unread-title': !row.isRead }">{{ row.title }}</span>
            <el-dot v-if="!row.isRead" type="danger" style="margin-left: 4px" />
          </template>
        </el-table-column>
        <el-table-column prop="content" label="内容预览" min-width="300" show-overflow-tooltip>
          <template #default="{ row }">
            <span class="content-preview">{{ row.content }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="sendTime" label="发送时间" width="170" />
        <el-table-column label="未读标记" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.isRead ? 'info' : 'danger'" size="small" effect="light">
              {{ row.isRead ? '已读' : '未读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View" @click="handleView(row)">查看</el-button>
            <el-button type="danger" size="small" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="128"
          :page-sizes="[10, 20, 50]"
          :page-size="10"
        />
      </div>
    </div>

    <el-dialog v-model="detailDialogVisible" title="消息详情" width="600px">
      <div class="msg-detail" v-if="currentMsg">
        <div class="msg-header">
          <h3>{{ currentMsg.title }}</h3>
          <div class="msg-meta">
            <el-tag :type="typeMap[currentMsg.type]?.type" size="small">
              {{ typeMap[currentMsg.type]?.label }}
            </el-tag>
            <span class="msg-time">{{ currentMsg.sendTime }}</span>
          </div>
        </div>
        <div class="msg-content">
          {{ currentMsg.content }}
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="detailDialogVisible = false">关闭</el-button>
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
      align-items: center;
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

.unread-title {
  font-weight: 600;
  color: #303133;
}

.content-preview {
  color: #909399;
  font-size: 13px;
}

.msg-detail {
  .msg-header {
    padding-bottom: 16px;
    border-bottom: 1px solid var(--el-border-color-lighter);
    margin-bottom: 16px;

    h3 {
      margin: 0 0 12px 0;
      font-size: 18px;
      color: #303133;
    }

    .msg-meta {
      display: flex;
      align-items: center;
      gap: 12px;

      .msg-time {
        color: #909399;
        font-size: 13px;
      }
    }
  }

  .msg-content {
    line-height: 1.8;
    color: #606266;
    font-size: 14px;
  }
}
</style>
