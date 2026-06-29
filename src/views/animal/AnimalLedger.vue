<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search,
  Refresh,
  Plus,
  Download,
  Edit,
  View,
  SwitchButton
} from '@element-plus/icons-vue'

const searchForm = reactive({
  keyword: '',
  animalType: '',
  status: '',
  room: ''
})

const tableData = ref([
  { id: '1', animalId: 'M202400001', strainName: 'C57BL/6小鼠', animalType: '小鼠', cageNo: 'SPF-A-001', projectName: '糖尿病小鼠模型研究', principal: '李研究员', stockDate: '2024-01-10', feedingDays: 156, status: 'feeding', totalCost: 2340.50, gender: 'male', age: '8周龄' },
  { id: '2', animalId: 'M202400002', strainName: 'BALB/c小鼠', animalType: '小鼠', cageNo: 'SPF-A-002', projectName: '抗肿瘤药物筛选', principal: '王博士', stockDate: '2024-01-15', feedingDays: 151, status: 'experiment', totalCost: 1890.00, gender: 'female', age: '10周龄' },
  { id: '3', animalId: 'R202400001', strainName: 'SD大鼠', animalType: '大鼠', cageNo: 'RAT-B-005', projectName: '神经退行性疾病研究', principal: '赵教授', stockDate: '2024-02-01', feedingDays: 134, status: 'feeding', totalCost: 3210.80, gender: 'male', age: '12周龄' },
  { id: '4', animalId: 'RB202400001', strainName: '新西兰兔', animalType: '兔', cageNo: 'RAB-C-003', projectName: '皮肤刺激试验', principal: '陈研究员', stockDate: '2024-02-10', feedingDays: 125, status: 'feeding', totalCost: 4560.00, gender: 'female', age: '6月龄' },
  { id: '5', animalId: 'G202400001', strainName: 'Hartley豚鼠', animalType: '豚鼠', cageNo: 'GP-D-002', projectName: '过敏性哮喘模型', principal: '刘博士', stockDate: '2024-01-20', feedingDays: 146, status: 'experiment', totalCost: 2180.00, gender: 'male', age: '4周龄' },
  { id: '6', animalId: 'Z202400001', strainName: 'AB系斑马鱼', animalType: '斑马鱼', cageNo: 'ZEB-E-010', projectName: '心血管发育研究', principal: '周教授', stockDate: '2024-03-01', feedingDays: 105, status: 'feeding', totalCost: 890.50, gender: 'mixed', age: '3月龄' },
  { id: '7', animalId: 'M202400003', strainName: 'C57BL/6小鼠', animalType: '小鼠', cageNo: 'SPF-A-005', projectName: '免疫功能研究', principal: '吴研究员', stockDate: '2024-01-05', feedingDays: 161, status: 'dead', totalCost: 2560.00, gender: 'male', age: '16周龄' },
  { id: '8', animalId: 'M202400004', strainName: 'C57BL/6小鼠', animalType: '小鼠', cageNo: 'SPF-A-006', projectName: '行为学测试', principal: '郑博士', stockDate: '2024-02-20', feedingDays: 114, status: 'euthanized', totalCost: 1780.00, gender: 'female', age: '14周龄' }
])

const statusMap: Record<string, { label: string; type: string }> = {
  feeding: { label: '饲养中', type: 'success' },
  experiment: { label: '实验中', type: 'primary' },
  dead: { label: '死亡', type: 'danger' },
  euthanized: { label: '安乐死', type: 'info' }
}

const stockDialogVisible = ref(false)
const stockType = ref('purchase')

const handleAdd = () => {
  stockDialogVisible.value = true
}

const handleTransfer = (row: any) => {
  ElMessage.info('转移动物：' + row.animalId)
}

const handleStock = () => {
  ElMessage.success('入库成功')
  stockDialogVisible.value = false
}
</script>

<template>
  <div class="list-page">
    <div class="search-bar card">
      <el-form :model="searchForm" inline>
        <el-form-item label="关键字">
          <el-input v-model="searchForm.keyword" placeholder="搜索动物ID/品系/负责人" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="动物类型">
          <el-select v-model="searchForm.animalType" placeholder="全部类型" clearable style="width: 120px">
            <el-option label="小鼠" value="小鼠" />
            <el-option label="大鼠" value="大鼠" />
            <el-option label="兔" value="兔" />
            <el-option label="豚鼠" value="豚鼠" />
            <el-option label="斑马鱼" value="斑马鱼" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="全部状态" clearable style="width: 120px">
            <el-option label="饲养中" value="feeding" />
            <el-option label="实验中" value="experiment" />
            <el-option label="死亡" value="dead" />
            <el-option label="安乐死" value="euthanized" />
          </el-select>
        </el-form-item>
        <el-form-item label="房间">
          <el-select v-model="searchForm.room" placeholder="全部房间" clearable style="width: 140px">
            <el-option label="SPF小鼠房" value="SPF小鼠房" />
            <el-option label="大鼠繁育房" value="大鼠繁育房" />
            <el-option label="兔饲养房" value="兔饲养房" />
            <el-option label="豚鼠房" value="豚鼠房" />
            <el-option label="斑马鱼养殖房" value="斑马鱼养殖房" />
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
        <el-button type="primary" :icon="Plus" @click="handleAdd">动物入库</el-button>
        <el-button :icon="Download">导出完整台账</el-button>
      </div>
      <div class="bar-right">
        <span class="total-text">共 <b>{{ tableData.length }}</b> 只动物在册</span>
      </div>
    </div>

    <div class="table-container card">
      <el-table :data="tableData" stripe style="width: 100%">
        <el-table-column prop="animalId" label="动物ID" width="130" />
        <el-table-column prop="strainName" label="品系" width="140" />
        <el-table-column prop="animalType" label="类型" width="80" />
        <el-table-column prop="cageNo" label="笼/缸编号" width="120" />
        <el-table-column prop="projectName" label="绑定项目" min-width="180" show-overflow-tooltip />
        <el-table-column prop="principal" label="负责人" width="100" />
        <el-table-column prop="stockDate" label="入库日期" width="110" />
        <el-table-column prop="feedingDays" label="饲养天数" width="90" align="center" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="statusMap[row.status]?.type" size="small" effect="light">
              {{ statusMap[row.status]?.label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalCost" label="累计费用" width="110" align="right">
          <template #default="{ row }">
            ¥{{ row.totalCost.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" link :icon="View">详情</el-button>
            <el-button type="primary" size="small" link :icon="SwitchButton" @click="handleTransfer(row)">转移</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination background layout="total, sizes, prev, pager, next, jumper" :total="3286" :page-sizes="[10, 20, 50]" :page-size="10" />
      </div>
    </div>

    <el-dialog v-model="stockDialogVisible" title="动物入库" width="600px" :close-on-click-modal="false">
      <el-radio-group v-model="stockType" style="margin-bottom: 20px">
        <el-radio value="purchase">外购入库</el-radio>
        <el-radio value="breeding">内部繁育入库</el-radio>
      </el-radio-group>
      <el-form label-width="100px">
        <el-form-item label="品系" required>
          <el-select placeholder="请选择品系" style="width: 100%">
            <el-option label="C57BL/6小鼠" value="C57BL/6" />
            <el-option label="SD大鼠" value="SD" />
            <el-option label="新西兰兔" value="rabbit" />
          </el-select>
        </el-form-item>
        <el-form-item label="周龄/体长">
          <el-input placeholder="请输入" />
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group>
            <el-radio value="male">雄性</el-radio>
            <el-radio value="female">雌性</el-radio>
            <el-radio value="mixed">混合</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="数量" required>
          <el-input-number :min="1" :value="10" />
        </el-form-item>
        <el-form-item label="来源单位" v-if="stockType === 'purchase'">
          <el-input placeholder="请输入来源单位" />
        </el-form-item>
        <el-form-item label="动物合格证" v-if="stockType === 'purchase'">
          <el-upload action="#" :auto-upload="false">
            <el-button type="primary" size="small">上传合格证</el-button>
          </el-upload>
        </el-form-item>
        <el-form-item label="经办人">
          <el-input placeholder="请输入经办人" />
        </el-form-item>
        <el-form-item label="入库日期">
          <el-date-picker type="date" placeholder="选择日期" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="stockDialogVisible = false">取消</el-button>
        <el-button>打印耳标</el-button>
        <el-button type="primary" @click="handleStock">提交入库</el-button>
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

    .total-text {
      font-size: 14px;
      color: #6b7280;

      b {
        color: #1E3A8A;
        font-size: 16px;
      }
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
