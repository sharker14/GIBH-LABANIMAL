<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  HomeFilled,
  DocumentCopy,
  EditPen,
  User
} from '@element-plus/icons-vue'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const unreadCount = computed(() => appStore.unreadMessageCount)

const tabs = [
  { path: '/dashboard', name: '首页', icon: HomeFilled },
  { path: '/approval/list', name: '申请', icon: DocumentCopy },
  { path: '/inspection/daily', name: '巡检', icon: EditPen },
  { path: '/mobile/profile', name: '我的', icon: User }
]

const activePath = computed(() => {
  for (const tab of tabs) {
    if (route.path.startsWith(tab.path) || tab.path === '/dashboard' && route.path === '/dashboard') {
      return tab.path
    }
  }
  return tabs[0].path
})

const handleTabClick = (path: string) => {
  router.push(path)
}
</script>

<template>
  <div class="mobile-tabbar">
    <div
      v-for="tab in tabs"
      :key="tab.path"
      class="tab-item"
      :class="{ active: activePath === tab.path }"
      @click="handleTabClick(tab.path)"
    >
      <div class="tab-icon">
        <el-badge :value="unreadCount" :hidden="tab.name !== '申请' || unreadCount === 0">
          <el-icon :size="22">
            <component :is="tab.icon" />
          </el-icon>
        </el-badge>
      </div>
      <span class="tab-text">{{ tab.name }}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  display: flex;
  border-top: 1px solid #e5e7eb;
  z-index: 100;
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  transition: color 0.2s;
  cursor: pointer;

  &.active {
    color: #1E3A8A;
  }

  .tab-icon {
    margin-bottom: 2px;
    line-height: 1;
  }

  .tab-text {
    font-size: 11px;
    line-height: 1.2;
  }
}
</style>
