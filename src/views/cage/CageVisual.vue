<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Refresh,
  FullScreen,
  Warning,
  ZoomIn,
  ZoomOut
} from '@element-plus/icons-vue'

const currentRoom = ref('SPF小鼠房A区')

const rooms = [
  { name: 'SPF小鼠房A区', floor: '3F', total: 50, used: 42, warning: 0 },
  { name: 'SPF小鼠房B区', floor: '3F', total: 48, used: 35, warning: 2 },
  { name: '大鼠繁育房', floor: '4F', total: 30, used: 28, warning: 1 },
  { name: '兔饲养房', floor: '2F', total: 20, used: 15, warning: 0 },
  { name: '豚鼠房', floor: '2F', total: 15, used: 10, warning: 0 },
  { name: '斑马鱼养殖房', floor: '1F', total: 40, used: 32, warning: 0 },
  { name: '普通动物房', floor: '1F', total: 25, used: 18, warning: 0 },
  { name: '隔离观察室', floor: '1F', total: 10, used: 6, warning: 3 }
]

const cageData = reactive({
  rows: 6,
  cols: 8,
  cages: [] as any[]
})

const initCages = () => {
  const cages = []
  for (let row = 0; row < cageData.rows; row++) {
    for (let col = 0; col < cageData.cols; col++) {
      const index = row * cageData.cols + col + 1
      const statusList = ['occupied', 'occupied', 'occupied', 'idle', 'occupied', 'idle', 'disinfection', 'isolation']
      const status = statusList[index % statusList.length]
      cages.push({
        id: `C${index}`,
        cageNo: `SPF-A-${String(index).padStart(3, '0')}`,
        row,
        col,
        status,
        animalCount: status === 'occupied' ? Math.floor(Math.random() * 6) + 1 : 0,
        capacity: 6,
        projectName: status === 'occupied' ? '糖尿病小鼠模型研究' : '-'
      })
    }
  }
  cageData.cages = cages
}

initCages()

const statusColors: Record<string, string> = {
  idle: '#67c23a',
  occupied: '#409eff',
  isolation: '#e6a23c',
  disinfection: '#f56c6c'
}

const statusLabels: Record<string, string> = {
  idle: '空闲',
  occupied: '占用',
  isolation: '隔离',
  disinfection: '待消毒'
}

const selectedCage = ref<any>(null)
const cageDetailVisible = ref(false)

const handleSelectRoom = (room: any) => {
  currentRoom.value = room.name
  ElMessage.info(`切换到 ${room.name}`)
}

const handleCageClick = (cage: any) => {
  selectedCage.value = cage
  cageDetailVisible.value = true
}

const handleRefresh = () => {
  ElMessage.success('数据已刷新')
}

const zoom = ref(1)

const handleZoomIn = () => {
  zoom.value = Math.min(zoom.value + 0.1, 1.5)
}

const handleZoomOut = () => {
  zoom.value = Math.max(zoom.value - 0.1, 0.5)
}
</script>

<template>
  <div class="visual-page">
    <div class="visual-header card">
      <div class="header-left">
        <h2>笼缸可视化大屏</h2>
        <div class="room-info">
          <span style="margin-right: 20px">当前房间：<strong>{{ currentRoom }}</strong></span>
        </div>
      </div>
      <div class="header-right">
        <el-button :icon="ZoomOut" circle @click="handleZoomOut" />
        <span style="margin: 0 10px">{{ Math.round(zoom * 100) }}%</span>
        <el-button :icon="ZoomIn" circle @click="handleZoomIn" />
        <el-button :icon="Refresh" @click="handleRefresh">刷新</el-button>
        <el-button type="primary" :icon="FullScreen">全屏</el-button>
      </div>
    </div>

    <div class="visual-content">
      <div class="room-sidebar card">
        <div class="sidebar-title">房间列表</div>
        <div class="room-list">
          <div
            v-for="room in rooms"
            :key="room.name"
            class="room-item"
            :class="{ active: currentRoom === room.name }"
            @click="handleSelectRoom(room)"
          >
            <div class="room-name">
              <span class="room-floor">{{ room.floor }}</span>
              {{ room.name }}
            </div>
            <div class="room-stats">
              <span class="stat-item">
                <span class="stat-num" style="color: #409eff">{{ room.used }}</span>
                / {{ room.total }}
              </span>
              <el-tag v-if="room.warning > 0" type="danger" size="small" effect="dark">
                <el-icon><Warning /></el-icon>
                {{ room.warning }}
              </el-tag>
            </div>
            <div class="room-progress">
              <el-progress
                :percentage="Math.round(room.used / room.total * 100)"
                :show-text="false"
                :stroke-width="4"
                :color="room.used / room.total > 0.9 ? '#f56c6c' : '#67c23a'"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="cage-visual card">
        <div class="visual-title">
          <span>{{ currentRoom }} - 笼缸平面图</span>
          <div class="legend">
            <span v-for="(label, key) in statusLabels" :key="key" class="legend-item">
              <span class="legend-color" :style="{ backgroundColor: statusColors[key] }"></span>
              {{ label }}
            </span>
          </div>
        </div>
        <div class="cage-container" :style="{ transform: `scale(${zoom})` }">
          <div class="cage-grid">
            <div
              v-for="cage in cageData.cages"
              :key="cage.id"
              class="cage-cell"
              :style="{ borderColor: statusColors[cage.status] }"
              :class="[cage.status]"
              @click="handleCageClick(cage)"
            >
              <div class="cage-no">{{ cage.cageNo }}</div>
              <div class="cage-count" v-if="cage.status === 'occupied'">
                {{ cage.animalCount }}/{{ cage.capacity }}
              </div>
              <div class="cage-status">{{ statusLabels[cage.status] }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="cageDetailVisible" title="笼缸详情" width="500px">
      <el-descriptions :column="2" border v-if="selectedCage">
        <el-descriptions-item label="笼缸编号">{{ selectedCage.cageNo }}</el-descriptions-item>
        <el-descriptions-item label="所在房间">{{ currentRoom }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :color="statusColors[selectedCage.status]" effect="dark" size="small">
            {{ statusLabels[selectedCage.status] }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="动物数量" v-if="selectedCage.status === 'occupied'">
          {{ selectedCage.animalCount }} / {{ selectedCage.capacity }}
        </el-descriptions-item>
        <el-descriptions-item label="关联项目" :span="2" v-if="selectedCage.status === 'occupied'">
          {{ selectedCage.projectName }}
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.visual-page {
  .visual-header {
    padding: 20px;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-left {
      h2 {
        margin: 0 0 8px 0;
        font-size: 22px;
        color: #303133;
      }

      .room-info {
        color: #606266;
        font-size: 14px;
      }
    }

    .header-right {
      display: flex;
      gap: 10px;
      align-items: center;
    }
  }

  .visual-content {
    display: flex;
    gap: 16px;
    height: calc(100vh - 200px);
  }

  .room-sidebar {
    width: 280px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .sidebar-title {
      padding: 12px 16px;
      font-weight: 600;
      font-size: 15px;
      border-bottom: 1px solid var(--el-border-color-lighter);
    }

    .room-list {
      flex: 1;
      overflow-y: auto;
      padding: 8px;

      .room-item {
        padding: 12px;
        margin-bottom: 8px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.2s;
        border: 1px solid transparent;

        &:hover {
          background-color: var(--el-fill-color-light);
        }

        &.active {
          background-color: var(--el-color-primary-light-9);
          border-color: var(--el-color-primary);
        }

        .room-name {
          font-weight: 600;
          font-size: 13px;
          margin-bottom: 6px;
          color: #303133;

          .room-floor {
            font-size: 11px;
            color: #909399;
            font-weight: normal;
            margin-right: 6px;
          }
        }

        .room-stats {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
          font-size: 12px;
          color: #606266;

          .stat-num {
            font-weight: 600;
          }
        }

        .room-progress {
          width: 100%;
        }
      }
    }
  }

  .cage-visual {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .visual-title {
      padding: 12px 16px;
      font-weight: 600;
      font-size: 15px;
      border-bottom: 1px solid var(--el-border-color-lighter);
      display: flex;
      justify-content: space-between;
      align-items: center;

      .legend {
        display: flex;
        gap: 16px;

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #606266;
          font-weight: normal;

          .legend-color {
            width: 14px;
            height: 14px;
            border-radius: 3px;
          }
        }
      }
    }

    .cage-container {
      flex: 1;
      overflow: auto;
      padding: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      transform-origin: center center;
    }

    .cage-grid {
      display: grid;
      grid-template-columns: repeat(8, 1fr);
      gap: 10px;
    }

    .cage-cell {
      width: 80px;
      height: 80px;
      border: 2px solid #dcdfe6;
      border-radius: 6px;
      padding: 6px;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background-color: #fff;

      &:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      &.occupied {
        background-color: #ecf5ff;
      }

      &.isolation {
        background-color: #fdf6ec;
      }

      &.disinfection {
        background-color: #fef0f0;
      }

      .cage-no {
        font-size: 11px;
        font-weight: 600;
        color: #303133;
      }

      .cage-count {
        font-size: 16px;
        font-weight: bold;
        text-align: center;
        color: #409eff;
      }

      .cage-status {
        font-size: 10px;
        text-align: center;
        color: #909399;
      }
    }
  }
}
</style>
