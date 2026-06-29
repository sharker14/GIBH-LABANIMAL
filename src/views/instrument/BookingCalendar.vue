<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Plus,
  Refresh,
  Download,
  Calendar,
  View
} from '@element-plus/icons-vue'

const selectedDate = ref(new Date())
const selectedEquipment = ref('INS-001')

const equipments = [
  { value: 'INS-001', label: '流式细胞仪' },
  { value: 'INS-002', label: '激光共聚焦显微镜' },
  { value: 'INS-003', label: '高速离心机' },
  { value: 'INS-004', label: 'PCR仪' },
  { value: 'INS-006', label: '荧光显微镜' }
]

const bookings = ref([
  { id: '1', title: '王研究员 - 细胞周期检测', startTime: '2024-06-20 09:00', endTime: '2024-06-20 11:00', status: 'confirmed', equipment: 'INS-001' },
  { id: '2', title: '李博士 - 凋亡检测', startTime: '2024-06-20 14:00', endTime: '2024-06-20 16:30', status: 'confirmed', equipment: 'INS-001' },
  { id: '3', title: '赵教授 - 蛋白表达分析', startTime: '2024-06-21 08:30', endTime: '2024-06-21 10:30', status: 'pending', equipment: 'INS-001' },
  { id: '4', title: '陈博士 - 免疫荧光观察', startTime: '2024-06-20 10:00', endTime: '2024-06-20 12:00', status: 'confirmed', equipment: 'INS-002' },
  { id: '5', title: '刘研究员 - 共定位分析', startTime: '2024-06-20 15:00', endTime: '2024-06-20 17:00', status: 'confirmed', equipment: 'INS-002' },
  { id: '6', title: '周博士 - 样品离心', startTime: '2024-06-20 09:00', endTime: '2024-06-20 10:00', status: 'confirmed', equipment: 'INS-003' },
  { id: '7', title: '吴硕士 - 样本离心', startTime: '2024-06-21 14:00', endTime: '2024-06-21 15:30', status: 'pending', equipment: 'INS-003' },
  { id: '8', title: '孙研究员 - PCR扩增', startTime: '2024-06-20 13:00', endTime: '2024-06-20 15:00', status: 'confirmed', equipment: 'INS-004' }
])

const statusMap: Record<string, { label: string; type: string; bgColor: string }> = {
  confirmed: { label: '已确认', type: 'success', bgColor: '#67c23a' },
  pending: { label: '待审核', type: 'warning', bgColor: '#e6a23c' },
  rejected: { label: '已取消', type: 'danger', bgColor: '#f56c6c' }
}

const timeSlots = []
for (let i = 8; i <= 18; i++) {
  timeSlots.push(`${String(i).padStart(2, '0')}:00`)
}

const dialogVisible = ref(false)
const bookingForm = reactive({
  equipment: '',
  date: '',
  startTime: '',
  endTime: '',
  purpose: ''
})

const handleAdd = () => {
  dialogVisible.value = true
}

const handleView = (booking: any) => {
  ElMessage.info(`查看预约：${booking.title}`)
}

const handleDateChange = (date: any) => {
  selectedDate.value = date
}

const handleSubmit = () => {
  ElMessage.success('预约申请已提交')
  dialogVisible.value = false
}

const getDayBookings = (date: Date) => {
  const dateStr = formatDate(date)
  return bookings.value.filter(b => b.startTime.startsWith(dateStr) && b.equipment === selectedEquipment.value)
}

const formatDate = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const currentDateStr = () => formatDate(selectedDate.value)
</script>

<template>
  <div class="calendar-page">
    <div class="calendar-header card">
      <div class="header-left">
        <el-select v-model="selectedEquipment" style="width: 200px" placeholder="选择仪器">
          <el-option v-for="eq in equipments" :key="eq.value" :label="eq.label" :value="eq.value" />
        </el-select>
      </div>
      <div class="header-right">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新增预约</el-button>
        <el-button :icon="Refresh">刷新</el-button>
        <el-button :icon="Download">导出</el-button>
      </div>
    </div>

    <div class="calendar-content">
      <div class="calendar-left card">
        <el-calendar v-model="selectedDate">
          <template #date-cell="{ data }">
            <div class="calendar-cell">
              <span>{{ data.day.split('-').slice(2).join('') }}</span>
            </div>
          </template>
        </el-calendar>
      </div>

      <div class="calendar-right card">
        <div class="day-header">
          <h3>{{ currentDateStr() }} 预约时间表</h3>
          <el-tag type="primary">{{ equipments.find(e => e.value === selectedEquipment)?.label }}</el-tag>
        </div>
        <div class="timeline-container">
          <div class="time-slot" v-for="time in timeSlots" :key="time">
            <div class="time-label">{{ time }}</div>
            <div class="slot-content">
              <template v-for="booking in getDayBookings(selectedDate)" :key="booking.id">
                <div
                  v-if="booking.startTime.includes(time)"
                  class="booking-item"
                  :style="{ backgroundColor: statusMap[booking.status]?.bgColor }"
                  @click="handleView(booking)"
                >
                  <div class="booking-title">{{ booking.title }}</div>
                  <div class="booking-time">{{ booking.startTime.split(' ')[1] }} - {{ booking.endTime.split(' ')[1] }}</div>
                  <el-tag size="mini" :type="statusMap[booking.status]?.type" effect="dark" style="margin-top: 4px">
                    {{ statusMap[booking.status]?.label }}
                  </el-tag>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-dialog v-model="dialogVisible" title="仪器预约" width="500px" :close-on-click-modal="false">
      <el-form label-width="100px" style="padding: 10px 0">
        <el-form-item label="仪器" required>
          <el-select v-model="bookingForm.equipment" placeholder="请选择仪器" style="width: 100%">
            <el-option v-for="eq in equipments" :key="eq.value" :label="eq.label" :value="eq.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="预约日期" required>
          <el-date-picker v-model="bookingForm.date" type="date" placeholder="选择日期" style="width: 100%" />
        </el-form-item>
        <el-form-item label="开始时间" required>
          <el-time-select v-model="bookingForm.startTime" placeholder="选择开始时间" style="width: 100%" />
        </el-form-item>
        <el-form-item label="结束时间" required>
          <el-time-select v-model="bookingForm.endTime" placeholder="选择结束时间" style="width: 100%" />
        </el-form-item>
        <el-form-item label="使用目的">
          <el-input v-model="bookingForm.purpose" type="textarea" :rows="3" placeholder="请描述使用目的" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交预约</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.calendar-page {
  .calendar-header {
    padding: 16px 20px;
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .header-right {
      display: flex;
      gap: 10px;
    }
  }

  .calendar-content {
    display: flex;
    gap: 16px;
    height: calc(100vh - 200px);
  }

  .calendar-left {
    width: 380px;
    flex-shrink: 0;
    padding: 16px;
  }

  .calendar-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .day-header {
      padding: 16px 20px;
      border-bottom: 1px solid var(--el-border-color-lighter);
      display: flex;
      justify-content: space-between;
      align-items: center;

      h3 {
        margin: 0;
        font-size: 16px;
        color: #303133;
      }
    }

    .timeline-container {
      flex: 1;
      overflow-y: auto;
      padding: 16px 20px;

      .time-slot {
        display: flex;
        min-height: 60px;
        border-bottom: 1px solid var(--el-border-color-lighter);

        .time-label {
          width: 70px;
          flex-shrink: 0;
          color: #909399;
          font-size: 13px;
          padding-top: 8px;
        }

        .slot-content {
          flex: 1;
          padding: 4px 0;
          position: relative;

          .booking-item {
            padding: 8px 12px;
            border-radius: 4px;
            color: #fff;
            cursor: pointer;
            transition: all 0.2s;
            margin-bottom: 4px;

            &:hover {
              opacity: 0.85;
              transform: translateX(2px);
            }

            .booking-title {
              font-weight: 500;
              font-size: 13px;
              margin-bottom: 2px;
            }

            .booking-time {
              font-size: 12px;
              opacity: 0.9;
            }
          }
        }
      }
    }
  }

  .calendar-cell {
    text-align: center;
  }
}
</style>
