<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Download
} from '@element-plus/icons-vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'

use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

const searchForm = reactive({
  room: 'SPF小鼠房A区',
  dateRange: [] as string[]
})

const rooms = [
  'SPF小鼠房A区',
  'SPF小鼠房B区',
  '大鼠繁育房',
  '兔饲养房',
  '豚鼠房',
  '斑马鱼养殖房'
]

const generateTimeLabels = () => {
  const labels = []
  for (let i = 0; i < 24; i++) {
    labels.push(`${String(i).padStart(2, '0')}:00`)
  }
  return labels
}

const generateTempData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    const base = 23
    const variation = Math.sin((i - 6) * Math.PI / 12) * 2
    data.push((base + variation + (Math.random() - 0.5) * 0.5).toFixed(1))
  }
  return data
}

const generateHumidityData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    const base = 50
    const variation = Math.sin((i - 12) * Math.PI / 12) * 8
    data.push((base + variation + (Math.random() - 0.5) * 2).toFixed(0))
  }
  return data
}

const chartOption = computed(() => ({
  title: {
    text: `${searchForm.room} 温湿度趋势图`,
    left: 'center',
    textStyle: {
      fontSize: 16,
      fontWeight: 'normal',
      color: '#303133'
    }
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['温度(℃)', '湿度(%)'],
    top: 30
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: 80,
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: generateTimeLabels(),
    axisLabel: {
      fontSize: 11
    }
  },
  yAxis: [
    {
      type: 'value',
      name: '温度(℃)',
      min: 18,
      max: 30,
      position: 'left',
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e6a23c'
        }
      },
      axisLabel: {
        formatter: '{value}℃'
      }
    },
    {
      type: 'value',
      name: '湿度(%)',
      min: 30,
      max: 80,
      position: 'right',
      axisLine: {
        show: true,
        lineStyle: {
          color: '#409eff'
        }
      },
      axisLabel: {
        formatter: '{value}%'
      }
    }
  ],
  series: [
    {
      name: '温度(℃)',
      type: 'line',
      smooth: true,
      yAxisIndex: 0,
      data: generateTempData(),
      itemStyle: {
        color: '#e6a23c'
      },
      lineStyle: {
        width: 2
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(230, 162, 60, 0.3)' },
            { offset: 1, color: 'rgba(230, 162, 60, 0.05)' }
          ]
        }
      },
      markLine: {
        silent: true,
        data: [
          { yAxis: 26, lineStyle: { color: '#f56c6c', type: 'dashed' }, label: { formatter: '上限26℃', color: '#f56c6c' } },
          { yAxis: 20, lineStyle: { color: '#f56c6c', type: 'dashed' }, label: { formatter: '下限20℃', color: '#f56c6c' } }
        ]
      }
    },
    {
      name: '湿度(%)',
      type: 'line',
      smooth: true,
      yAxisIndex: 1,
      data: generateHumidityData(),
      itemStyle: {
        color: '#409eff'
      },
      lineStyle: {
        width: 2
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
            { offset: 1, color: 'rgba(64, 158, 255, 0.05)' }
          ]
        }
      },
      markLine: {
        silent: true,
        data: [
          { yAxis: 60, lineStyle: { color: '#67c23a', type: 'dashed' }, label: { formatter: '上限60%', color: '#67c23a' } },
          { yAxis: 40, lineStyle: { color: '#67c23a', type: 'dashed' }, label: { formatter: '下限40%', color: '#67c23a' } }
        ]
      }
    }
  ]
}))

const handleSearch = () => {
  ElMessage.info('查询数据')
}

const handleReset = () => {
  searchForm.room = 'SPF小鼠房A区'
  searchForm.dateRange = []
}

const handleRefresh = () => {
  ElMessage.success('数据已刷新')
}

const handleDownload = () => {
  ElMessage.success('正在导出数据')
}

onMounted(() => {
})
</script>

<template>
  <div class="chart-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" style="width: 180px">
            <el-option v-for="room in rooms" :key="room" :label="room" :value="room" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            style="width: 360px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
          <el-button :icon="Refresh" @click="handleRefresh">刷新</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="operation-bar">
      <div class="bar-left">
        <span style="font-weight: 600; font-size: 15px">温湿度曲线图</span>
      </div>
      <div class="bar-right">
        <el-button :icon="Download" @click="handleDownload">导出数据</el-button>
      </div>
    </div>

    <div class="chart-container card">
      <v-chart :option="chartOption" autoresize style="width: 100%; height: 450px" />
    </div>

    <div class="stats-row">
      <div class="stat-card card">
        <div class="stat-label">当前温度</div>
        <div class="stat-value temp">23.5 ℃</div>
        <div class="stat-status normal">正常</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">当前湿度</div>
        <div class="stat-value humidity">52 %</div>
        <div class="stat-status normal">正常</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">今日最高温度</div>
        <div class="stat-value temp-max">25.2 ℃</div>
        <div class="stat-status warning">接近上限</div>
      </div>
      <div class="stat-card card">
        <div class="stat-label">今日最低温度</div>
        <div class="stat-value temp-min">21.8 ℃</div>
        <div class="stat-status normal">正常</div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.chart-page {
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

  .chart-container {
    padding: 20px;
    margin-bottom: 16px;
  }

  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;

    .stat-card {
      padding: 20px;
      text-align: center;

      .stat-label {
        color: #909399;
        font-size: 13px;
        margin-bottom: 10px;
      }

      .stat-value {
        font-size: 28px;
        font-weight: bold;
        margin-bottom: 8px;

        &.temp {
          color: #e6a23c;
        }

        &.humidity {
          color: #409eff;
        }

        &.temp-max {
          color: #f56c6c;
        }

        &.temp-min {
          color: #67c23a;
        }
      }

      .stat-status {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 10px;
        font-size: 12px;

        &.normal {
          background-color: #f0f9eb;
          color: #67c23a;
        }

        &.warning {
          background-color: #fdf6ec;
          color: #e6a23c;
        }

        &.danger {
          background-color: #fef0f0;
          color: #f56c6c;
        }
      }
    }
  }
}
</style>
