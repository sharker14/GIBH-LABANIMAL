<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import {
  Fold,
  Expand,
  Bell,
  User,
  Lock,
  Document,
  SwitchButton
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
const userInfo = computed(() => userStore.userInfo)
const unreadCount = computed(() => appStore.unreadMessageCount)

const dropdownVisible = ref(false)

const toggleSidebar = () => {
  appStore.toggleSidebar()
}

const handleCommand = (command: string) => {
  if (command === 'logout') {
    userStore.logout()
    router.push('/login')
  } else if (command === 'password') {
    // 修改密码
  } else if (command === 'cert') {
    // 培训证书
  }
}

const goToMessage = () => {
  router.push('/system/message')
}
</script>

<template>
  <div class="pc-sidebar" :class="{ collapsed: sidebarCollapsed }">
    <div class="logo-section">
      <div class="logo-icon">
        <el-icon :size="28" color="#fff"><Mouse /></el-icon>
      </div>
      <div class="logo-text" v-show="!sidebarCollapsed">
        <h2>实验动物中心</h2>
        <p>管理平台</p>
      </div>
    </div>

    <div class="menu-section">
      <el-menu
        :default-active="route.path"
        :collapse="sidebarCollapsed"
        router
        background-color="#1E3A8A"
        text-color="#CBD5E1"
        active-text-color="#ffffff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <template #title>工作台</template>
        </el-menu-item>

        <el-sub-menu index="/system">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>系统管理</span>
          </template>
          <el-menu-item index="/system/user">人员列表</el-menu-item>
          <el-menu-item index="/system/role">角色权限</el-menu-item>
          <el-menu-item index="/system/log">操作日志</el-menu-item>
          <el-menu-item index="/system/message">消息中心</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/access">
          <template #title>
            <el-icon><Lock /></el-icon>
            <span>门禁管理</span>
          </template>
          <el-menu-item index="/access/device">门禁设备</el-menu-item>
          <el-menu-item index="/access/permission">门禁权限</el-menu-item>
          <el-menu-item index="/access/record">门禁记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/ethics">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>伦理管理</span>
          </template>
          <el-menu-item index="/ethics/list">伦理列表</el-menu-item>
          <el-menu-item index="/ethics/warning">到期预警</el-menu-item>
          <el-menu-item index="/ethics/archive">档案归档</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/animal">
          <template #title>
            <el-icon><Mouse /></el-icon>
            <span>动物管理</span>
          </template>
          <el-menu-item index="/animal/strain">品系字典</el-menu-item>
          <el-menu-item index="/animal/breeding">繁育记录</el-menu-item>
          <el-menu-item index="/animal/ledger">总台账</el-menu-item>
          <el-menu-item index="/animal/transfer">转移记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/cage">
          <template #title>
            <el-icon><Grid /></el-icon>
            <span>笼位管理</span>
          </template>
          <el-menu-item index="/cage/room">房间管理</el-menu-item>
          <el-menu-item index="/cage/list">笼缸列表</el-menu-item>
          <el-menu-item index="/cage/visual">可视化大屏</el-menu-item>
          <el-menu-item index="/cage/history">使用历史</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/environment">
          <template #title>
            <el-icon><DataLine /></el-icon>
            <span>环境监测</span>
          </template>
          <el-menu-item index="/environment/device">环境设备</el-menu-item>
          <el-menu-item index="/environment/realtime">实时数据</el-menu-item>
          <el-menu-item index="/environment/chart">温湿度曲线</el-menu-item>
          <el-menu-item index="/environment/alarm">告警记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/inspection">
          <template #title>
            <el-icon><Reading /></el-icon>
            <span>巡检健康</span>
          </template>
          <el-menu-item index="/inspection/daily">巡检记录</el-menu-item>
          <el-menu-item index="/inspection/abnormal">异常上报</el-menu-item>
          <el-menu-item index="/inspection/health">健康观察</el-menu-item>
          <el-menu-item index="/inspection/disinfection">消毒防疫</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/approval">
          <template #title>
            <el-icon><Stamp /></el-icon>
            <span>审批中心</span>
          </template>
          <el-menu-item index="/approval/list">申请列表</el-menu-item>
          <el-menu-item index="/approval/flow">流程配置</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/instrument">
          <template #title>
            <el-icon><Cpu /></el-icon>
            <span>仪器共享</span>
          </template>
          <el-menu-item index="/instrument/equipment">仪器档案</el-menu-item>
          <el-menu-item index="/instrument/calendar">预约日历</el-menu-item>
          <el-menu-item index="/instrument/record">预约记录</el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="/finance">
          <template #title>
            <el-icon><Money /></el-icon>
            <span>财务统计</span>
          </template>
          <el-menu-item index="/finance/standard">收费标准</el-menu-item>
          <el-menu-item index="/finance/bill">账单管理</el-menu-item>
          <el-menu-item index="/finance/payment">缴费记录</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </div>

    <div class="collapse-btn" @click="toggleSidebar">
      <el-icon :size="18">
        <Fold v-if="!sidebarCollapsed" />
        <Expand v-else />
      </el-icon>
    </div>
  </div>
</template>

<style scoped lang="scss">
.pc-sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 240px;
  background: linear-gradient(180deg, #1E3A8A 0%, #172554 100%);
  transition: width 0.3s ease;
  z-index: 100;
  display: flex;
  flex-direction: column;

  &.collapsed {
    width: 64px;
  }
}

.logo-section {
  display: flex;
  align-items: center;
  padding: 0 16px;
  height: 60px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .logo-icon {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .logo-text {
    margin-left: 12px;
    white-space: nowrap;

    h2 {
      font-size: 16px;
      font-weight: 600;
      color: #fff;
      margin: 0;
      line-height: 1.2;
    }

    p {
      font-size: 12px;
      color: #94A3B8;
      margin: 2px 0 0 0;
    }
  }
}

.menu-section {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 8px 0;

  :deep(.el-menu) {
    border-right: none;
    background: transparent !important;

    .el-menu-item,
    .el-sub-menu__title {
      height: 44px;
      line-height: 44px;
      margin: 2px 8px;
      border-radius: 6px;

      &:hover {
        background-color: rgba(255, 255, 255, 0.1) !important;
      }
    }

    .el-menu-item.is-active {
      background-color: rgba(59, 130, 246, 0.3) !important;
      color: #fff !important;
    }

    .el-sub-menu .el-menu-item {
      margin: 0;
      padding-left: 52px !important;
      border-radius: 0;
      min-width: auto;
    }
  }
}

.collapse-btn {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94A3B8;
  cursor: pointer;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s;

  &:hover {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.05);
  }
}
</style>
