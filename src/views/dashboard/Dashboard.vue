<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import {
  Mouse,
  Box,
  DocumentChecked,
  Warning,
  TrendCharts,
  PieChart,
  ArrowRight,
  Plus
} from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()
const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)

const statsCards = ref([
  { title: '在笼动物总数', value: '3,286', unit: '只', icon: Mouse, color: '#3B82F6', bgColor: '#EFF6FF', trend: '+128 本周新增' },
  { title: '笼缸使用率', value: '78.5', unit: '%', icon: Box, color: '#10B981', bgColor: '#ECFDF5', trend: '空闲 21.5%' },
  { title: '今日待审批', value: '23', unit: '条', icon: DocumentChecked, color: '#F59E0B', bgColor: '#FFFBEB', trend: '待您处理 8 条' },
  { title: '温湿度告警', value: '3', unit: '条', icon: Warning, color: '#EF4444', bgColor: '#FEF2F2', trend: '待处理 2 条' }
])

const pendingApprovals = ref([
  { id: 'AP20240012', applicant: '李研究员', type: '动物申领', project: '糖尿病小鼠模型研究', time: '2024-01-15 09:30' },
  { id: 'AP20240011', applicant: '王博士', type: '笼位申请', project: '抗肿瘤药物筛选', time: '2024-01-15 08:45' },
  { id: 'AP20240010', applicant: '陈技术员', type: '仪器预约', project: '行为学测试系统', time: '2024-01-14 16:20' },
  { id: 'AP20240009', applicant: '刘教授', type: '门禁授权', project: 'SPF小鼠房临时进入', time: '2024-01-14 14:10' },
  { id: 'AP20240008', applicant: '赵博士后', type: '动物申领', project: '神经退行性疾病研究', time: '2024-01-14 10:30' }
])

const abnormalReports = ref([
  { cageNo: 'SPF-A-023', animalType: 'C57BL/6小鼠', desc: '3只小鼠精神萎靡，食欲下降', time: '2024-01-15 08:00', reporter: '张饲养员' },
  { cageNo: 'RAT-B-012', animalType: 'SD大鼠', desc: '饲养垫料潮湿，需更换', time: '2024-01-15 07:30', reporter: '李饲养员' },
  { cageNo: 'ZEB-C-005', animalType: '斑马鱼', desc: '水温偏高至29℃', time: '2024-01-15 06:45', reporter: '系统告警' }
])

const accessRecords = ref([
  { name: '张管理员', room: 'SPF小鼠房', time: '2024-01-15 09:30:15', result: '允许', photo: '' },
  { name: '李研究员', room: '大鼠繁育房', time: '2024-01-15 09:15:22', result: '允许', photo: '' },
  { name: '王博士', room: 'SPF小鼠房', time: '2024-01-15 08:45:10', result: '允许', photo: '' },
  { name: '外来人员', room: '兔饲养房', time: '2024-01-15 08:30:00', result: '拒绝', photo: '' },
  { name: '陈技术员', room: '豚鼠房', time: '2024-01-15 08:00:30', result: '允许', photo: '' }
])

const pieChartRef = ref<HTMLDivElement | null>(null)
const lineChartRef = ref<HTMLDivElement | null>(null)

const initPieChart = () => {
  if (!pieChartRef.value) return
  const chart = echarts.init(pieChartRef.value)
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}只 ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      itemWidth: 12,
      itemHeight: 12,
      textStyle: { fontSize: 12, color: '#6b7280' }
    },
    series: [
      {
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        data: [
          { value: 1850, name: '小鼠', itemStyle: { color: '#3B82F6' } },
          { value: 720, name: '大鼠', itemStyle: { color: '#10B981' } },
          { value: 320, name: '兔', itemStyle: { color: '#F59E0B' } },
          { value: 180, name: '豚鼠', itemStyle: { color: '#8B5CF6' } },
          { value: 216, name: '斑马鱼', itemStyle: { color: '#06B6D4' } }
        ]
      }
    ]
  }
  chart.setOption(option)
}

const initLineChart = () => {
  if (!lineChartRef.value) return
  const chart = echarts.init(lineChartRef.value)
  const days = Array.from({ length: 30 }, (_, i) => `${i + 1}日`)
  const tempData = Array.from({ length: 30 }, () => 22 + Math.random() * 3)
  const humidityData = Array.from({ length: 30 }, () => 45 + Math.random() * 15)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#e5e7eb',
      borderWidth: 1,
      textStyle: { color: '#374151' }
    },
    legend: {
      data: ['温度(℃)', '湿度(%)'],
      top: 0,
      right: 0,
      textStyle: { fontSize: 12, color: '#6b7280' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: days,
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisLabel: { fontSize: 11, color: '#9ca3af', interval: 4 }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#f3f4f6' } },
      axisLabel: { fontSize: 11, color: '#9ca3af' }
    },
    series: [
      {
        name: '温度(℃)',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 4,
        data: tempData,
        lineStyle: { color: '#EF4444', width: 2 },
        itemStyle: { color: '#EF4444' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(239, 68, 68, 0.15)' },
            { offset: 1, color: 'rgba(239, 68, 68, 0.01)' }
          ])
        }
      },
      {
        name: '湿度(%)',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 4,
        data: humidityData,
        lineStyle: { color: '#3B82F6', width: 2 },
        itemStyle: { color: '#3B82F6' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(59, 130, 246, 0.15)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0.01)' }
          ])
        }
      }
    ]
  }
  chart.setOption(option)
}

const goToApproval = () => {
  router.push('/approval/list')
}

const goToAbnormal = () => {
  router.push('/inspection/abnormal')
}

onMounted(() => {
  setTimeout(() => {
    initPieChart()
    initLineChart()
  }, 100)

  window.addEventListener('resize', () => {
    pieChartRef.value && echarts.getInstanceByDom(pieChartRef.value)?.resize()
    lineChartRef.value && echarts.getInstanceByDom(lineChartRef.value)?.resize()
  })
})
</script>

<template>
  <div class="dashboard-page">
    <div class="welcome-section">
      <div class="welcome-text">
        <h2>早上好，{{ userInfo?.name || '管理员' }} 👋</h2>
        <p>今天是 {{ new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }) }}</p>
      </div>
      <div class="quick-actions">
        <el-button type="primary" @click="router.push('/ethics/list')">
          <el-icon><Plus /></el-icon>
          新建伦理申请
        </el-button>
        <el-button @click="router.push('/animal/ledger')">
          <el-icon><Mouse /></el-icon>
          动物入库
        </el-button>
      </div>
    </div>

    <div class="stats-grid">
      <div v-for="(card, index) in statsCards" :key="index" class="stat-card">
        <div class="stat-icon" :style="{ backgroundColor: card.bgColor, color: card.color }">
          <el-icon :size="28"><component :is="card.icon" /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-title">{{ card.title }}</div>
          <div class="stat-value">
            <span class="value">{{ card.value }}</span>
            <span class="unit">{{ card.unit }}</span>
          </div>
          <div class="stat-trend" :style="{ color: card.color }">{{ card.trend }}</div>
        </div>
      </div>
    </div>

    <div class="charts-row">
      <div class="chart-card half">
        <div class="card-header">
          <h3><el-icon><PieChart /></el-icon> 动物品系分布</h3>
          <span class="view-more" @click="router.push('/animal/strain')">查看详情 <el-icon><ArrowRight /></el-icon></span>
        </div>
        <div class="chart-body">
          <div ref="pieChartRef" class="chart-container"></div>
        </div>
      </div>
      <div class="chart-card half">
        <div class="card-header">
          <h3><el-icon><TrendCharts /></el-icon> 近30天温湿度趋势</h3>
          <div class="view-toggle">
            <el-radio-group size="small" model-value="month">
              <el-radio-button value="day">日</el-radio-button>
              <el-radio-button value="week">周</el-radio-button>
              <el-radio-button value="month">月</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div class="chart-body">
          <div ref="lineChartRef" class="chart-container"></div>
        </div>
      </div>
    </div>

    <div class="tables-row">
      <div class="table-card">
        <div class="card-header">
          <h3><el-icon><DocumentChecked /></el-icon> 待办审批</h3>
          <span class="view-more" @click="goToApproval">全部审批 <el-icon><ArrowRight /></el-icon></span>
        </div>
        <div class="table-body">
          <el-table :data="pendingApprovals" style="width: 100%" size="default" :show-header="true">
            <el-table-column prop="id" label="申请单号" width="130" />
            <el-table-column prop="applicant" label="申请人" width="100" />
            <el-table-column prop="type" label="申请类型" width="100">
              <template #default="{ row }">
                <el-tag size="small" type="primary" effect="light">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="project" label="关联项目" show-overflow-tooltip />
            <el-table-column prop="time" label="提交时间" width="160" />
            <el-table-column label="操作" width="100" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" size="small" link @click="router.push('/approval/review/' + row.id)">
                  去审核
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>

    <div class="tables-row">
      <div class="table-card half">
        <div class="card-header">
          <h3><el-icon><Warning /></el-icon> 今日异常上报</h3>
          <span class="view-more" @click="goToAbnormal">查看全部 <el-icon><ArrowRight /></el-icon></span>
        </div>
        <div class="table-body">
          <el-table :data="abnormalReports" style="width: 100%" size="default">
            <el-table-column prop="cageNo" label="笼缸编号" width="120" />
            <el-table-column prop="animalType" label="动物类型" width="130" />
            <el-table-column prop="desc" label="异常描述" show-overflow-tooltip />
            <el-table-column prop="time" label="上报时间" width="140" />
            <el-table-column label="操作" width="80" fixed="right">
              <template #default>
                <el-button type="primary" size="small" link>处理</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <div class="table-card half">
        <div class="card-header">
          <h3>🚪 今日门禁记录</h3>
          <span class="view-more" @click="router.push('/access/record')">查看全部 <el-icon><ArrowRight /></el-icon></span>
        </div>
        <div class="table-body">
          <el-table :data="accessRecords" style="width: 100%" size="default">
            <el-table-column prop="name" label="人员" width="100" />
            <el-table-column prop="room" label="房间" width="120" />
            <el-table-column prop="time" label="进出时间" width="140" />
            <el-table-column prop="result" label="结果" width="80">
              <template #default="{ row }">
                <el-tag :type="row.result === '允许' ? 'success' : 'danger'" size="small" effect="light">
                  {{ row.result }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.dashboard-page {
  padding: 4px;
}

.welcome-section {
  background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%);
  border-radius: 12px;
  padding: 28px 32px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;

  .welcome-text {
    h2 {
      font-size: 22px;
      margin: 0 0 6px 0;
      font-weight: 600;
    }

    p {
      margin: 0;
      opacity: 0.8;
      font-size: 14px;
    }
  }

  .quick-actions {
    display: flex;
    gap: 12px;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  gap: 16px;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid #f3f4f6;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  .stat-icon {
    width: 56px;
    height: 56px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .stat-content {
    flex: 1;
    min-width: 0;
  }

  .stat-title {
    font-size: 13px;
    color: #6b7280;
    margin-bottom: 6px;
  }

  .stat-value {
    .value {
      font-size: 28px;
      font-weight: 700;
      color: #111827;
      line-height: 1.2;
    }

    .unit {
      font-size: 14px;
      color: #6b7280;
      margin-left: 4px;
    }
  }

  .stat-trend {
    font-size: 12px;
    margin-top: 4px;
  }
}

.charts-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.chart-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #f3f4f6;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  flex: 1;

  &.half {
    flex: 1;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #f3f4f6;

    h3 {
      font-size: 15px;
      font-weight: 600;
      margin: 0;
      color: #1f2937;
      display: flex;
      align-items: center;
      gap: 8px;

      .el-icon {
        color: #2563eb;
      }
    }

    .view-more {
      font-size: 13px;
      color: #2563eb;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 2px;

      &:hover {
        color: #1d4ed8;
      }
    }
  }

  .chart-body {
    padding: 16px 20px 20px;
  }

  .chart-container {
    width: 100%;
    height: 260px;
  }
}

.tables-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.table-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #f3f4f6;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  flex: 1;

  &.half {
    flex: 1;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #f3f4f6;

    h3 {
      font-size: 15px;
      font-weight: 600;
      margin: 0;
      color: #1f2937;
      display: flex;
      align-items: center;
      gap: 8px;

      .el-icon {
        color: #f59e0b;
      }
    }

    .view-more {
      font-size: 13px;
      color: #2563eb;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 2px;

      &:hover {
        color: #1d4ed8;
      }
    }
  }

  .table-body {
    padding: 12px 20px 16px;
  }
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .charts-row,
  .tables-row {
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .welcome-section {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
