<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  Search,
  Scan,
  Filter
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

const title = computed(() => route.meta.title as string || '')

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="mobile-header">
    <div class="header-left" @click="goBack">
      <el-icon :size="20"><ArrowLeft /></el-icon>
    </div>
    <div class="header-title">{{ title }}</div>
    <div class="header-right">
      <el-icon :size="20" class="header-icon"><Search /></el-icon>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-header {
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left,
.header-right {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #374151;
}

.header-title {
  flex: 1;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-icon {
  color: #6b7280;
}
</style>
