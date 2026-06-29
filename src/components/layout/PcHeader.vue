<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import {
  Bell,
  User,
  Lock,
  Document,
  SwitchButton,
  CaretBottom,
  FullScreen,
  Refresh
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)
const unreadCount = computed(() => appStore.unreadMessageCount)

const userDropdownVisible = ref(false)
const messageVisible = ref(false)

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
  messageVisible.value = false
}

const handleRefresh = () => {
  window.location.reload()
}

const breadcrumbItems = computed(() => {
  const matched = route.matched.filter(item => item.meta && item.meta.title)
  return matched.map(item => ({
    title: item.meta.title,
    path: item.path
  }))
})
</script>

<template>
  <div class="pc-header">
    <div class="header-left">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbItems" :key="index">
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="header-right">
      <div class="header-icon" @click="handleRefresh" title="刷新">
        <el-icon :size="18"><Refresh /></el-icon>
      </div>

      <div class="header-icon" title="消息" @click="goToMessage">
        <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="message-badge">
          <el-icon :size="18"><Bell /></el-icon>
        </el-badge>
      </div>

      <el-dropdown trigger="click" @command="handleCommand" v-model="userDropdownVisible">
        <div class="user-info">
          <div class="user-avatar">
            <el-icon :size="20"><User /></el-icon>
          </div>
          <div class="user-detail">
            <span class="user-name">{{ userInfo?.name || '管理员' }}</span>
            <span class="user-dept">{{ userInfo?.department || '动物中心' }}</span>
          </div>
          <el-icon :size="12"><CaretBottom /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="password">
              <el-icon><Lock /></el-icon>
              修改密码
            </el-dropdown-item>
            <el-dropdown-item command="cert">
              <el-icon><Document /></el-icon>
              培训证书
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<style scoped lang="scss">
.pc-header {
  height: 60px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  position: relative;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #f3f4f6;
    color: #1f2937;
  }
}

.message-badge {
  :deep(.el-badge__content) {
    top: 2px;
    right: 2px;
  }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f3f4f6;
  }

  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1E3A8A, #3B82F6);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .user-detail {
    display: flex;
    flex-direction: column;
    line-height: 1.2;

    .user-name {
      font-size: 14px;
      font-weight: 500;
      color: #1f2937;
    }

    .user-dept {
      font-size: 12px;
      color: #6b7280;
      margin-top: 2px;
    }
  }
}
</style>
