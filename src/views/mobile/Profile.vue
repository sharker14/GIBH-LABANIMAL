<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  User,
  Setting,
  Bell,
  Document,
  Wallet,
  Key,
  HelpFilled,
  InfoFilled,
  SwitchButton,
  ArrowRight
} from '@element-plus/icons-vue'

const userInfo = ref({
  name: '王研究员',
  department: '神经科学研究所',
  role: '科研人员',
  employeeId: '2024003',
  phone: '13800138002',
  email: 'wangyanjiuyuan@example.com',
  avatar: ''
})

const unreadCount = ref(3)

const menuGroups = ref([
  {
    title: '我的业务',
    items: [
      { icon: Document, label: '我的伦理申请', badge: 2, path: '/ethics/my' },
      { icon: Key, label: '我的门禁权限', badge: 0, path: '/access/my' },
      { icon: Wallet, label: '我的账单', badge: 1, path: '/finance/my-bills' },
      { icon: Bell, label: '我的消息', badge: 3, path: '/message' }
    ]
  },
  {
    title: '常用功能',
    items: [
      { icon: Document, label: '仪器预约', badge: 0, path: '/instrument/booking' },
      { icon: Document, label: '笼缸申请', badge: 0, path: '/cage/apply' },
      { icon: Document, label: '异常上报', badge: 0, path: '/inspection/abnormal' }
    ]
  },
  {
    title: '设置',
    items: [
      { icon: User, label: '个人信息', badge: 0, path: '/profile/edit' },
      { icon: Key, label: '修改密码', badge: 0, path: '/profile/password' },
      { icon: Bell, label: '消息设置', badge: 0, path: '/profile/notification' },
      { icon: HelpFilled, label: '帮助中心', badge: 0, path: '/help' },
      { icon: InfoFilled, label: '关于我们', badge: 0, path: '/about' }
    ]
  }
])

const handleMenuItemClick = (item: any) => {
  ElMessage.info(`跳转到：${item.label}`)
}

const handleLogout = () => {
  ElMessage.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('已退出登录')
  }).catch(() => {})
}
</script>

<template>
  <div class="mobile-profile">
    <div class="profile-header">
      <div class="user-info">
        <div class="avatar">
          <el-avatar :size="64" style="background-color: #409eff">
            <el-icon :size="32"><User /></el-icon>
          </el-avatar>
        </div>
        <div class="user-detail">
          <div class="user-name">{{ userInfo.name }}</div>
          <div class="user-dept">{{ userInfo.department }}</div>
          <div class="user-role">
            <el-tag size="small" effect="dark">{{ userInfo.role }}</el-tag>
          </div>
        </div>
        <div class="edit-btn">
          <el-icon :size="20"><Setting /></el-icon>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-item" @click="handleMenuItemClick({ label: '我的伦理申请' })">
          <div class="stat-num">5</div>
          <div class="stat-label">伦理申请</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item" @click="handleMenuItemClick({ label: '我的门禁权限' })">
          <div class="stat-num">3</div>
          <div class="stat-label">门禁房间</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item" @click="handleMenuItemClick({ label: '我的账单' })">
          <div class="stat-num">2</div>
          <div class="stat-label">待缴费</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item" @click="handleMenuItemClick({ label: '我的消息' })">
          <div class="stat-num" style="color: #f56c6c">{{ unreadCount }}</div>
          <div class="stat-label">未读消息</div>
        </div>
      </div>
    </div>

    <div class="menu-section" v-for="(group, gIndex) in menuGroups" :key="gIndex">
      <div class="section-title">{{ group.title }}</div>
      <div class="menu-list card">
        <div
          v-for="(item, index) in group.items"
          :key="index"
          class="menu-item"
          @click="handleMenuItemClick(item)"
        >
          <div class="menu-left">
            <div class="menu-icon">
              <el-icon><component :is="item.icon" /></el-icon>
            </div>
            <span class="menu-label">{{ item.label }}</span>
          </div>
          <div class="menu-right">
            <el-badge v-if="item.badge > 0" :value="item.badge" class="item">
            </el-badge>
            <el-icon class="arrow"><ArrowRight /></el-icon>
          </div>
        </div>
      </div>
    </div>

    <div class="logout-section">
      <el-button type="danger" plain @click="handleLogout" style="width: 100%">
        <el-icon style="margin-right: 6px"><SwitchButton /></el-icon>
        退出登录
      </el-button>
    </div>

    <div class="version-info">
      版本号 v1.0.0
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-profile {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 40px;

  .profile-header {
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
    color: #fff;
    padding: 40px 20px 30px;

    .user-info {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;

      .avatar {
        flex-shrink: 0;
      }

      .user-detail {
        flex: 1;

        .user-name {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .user-dept {
          font-size: 13px;
          opacity: 0.85;
          margin-bottom: 6px;
        }

        .user-role {
          .el-tag {
            background-color: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.3);
            color: #fff;
          }
        }
      }

      .edit-btn {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
    }

    .stats-row {
      display: flex;
      background-color: rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      padding: 16px 0;

      .stat-item {
        flex: 1;
        text-align: center;
        cursor: pointer;

        .stat-num {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 12px;
          opacity: 0.9;
        }
      }

      .stat-divider {
        width: 1px;
        background-color: rgba(255, 255, 255, 0.2);
        margin: 4px 0;
      }
    }
  }

  .menu-section {
    padding: 0 16px;
    margin-top: 16px;

    .section-title {
      font-size: 13px;
      color: #909399;
      margin-bottom: 8px;
      padding-left: 4px;
    }

    .menu-list {
      border-radius: 12px;
      overflow: hidden;
      padding: 0;

      .menu-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 16px;
        cursor: pointer;
        border-bottom: 1px solid var(--el-border-color-lighter);

        &:last-child {
          border-bottom: none;
        }

        &:active {
          background-color: var(--el-fill-color-light);
        }

        .menu-left {
          display: flex;
          align-items: center;
          gap: 12px;

          .menu-icon {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background-color: var(--el-color-primary-light-9);
            color: var(--el-color-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
          }

          .menu-label {
            font-size: 15px;
            color: #303133;
          }
        }

        .menu-right {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c0c4cc;
          font-size: 14px;

          .arrow {
            font-size: 16px;
          }
        }
      }
    }
  }

  .logout-section {
    padding: 24px 16px 16px;

    .el-button {
      height: 44px;
      font-size: 16px;
      border-radius: 8px;
    }
  }

  .version-info {
    text-align: center;
    color: #c0c4cc;
    font-size: 12px;
    margin-top: 16px;
  }
}
</style>
