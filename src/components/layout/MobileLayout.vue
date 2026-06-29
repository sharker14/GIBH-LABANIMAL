<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MobileHeader from './MobileHeader.vue'
import MobileTabBar from './MobileTabBar.vue'

const route = useRoute()
const router = useRouter()

const showTabBar = computed(() => {
  const tabPages = ['/dashboard', '/approval/list', '/inspection/daily', '/mobile/profile']
  return tabPages.includes(route.path)
})
</script>

<template>
  <div class="mobile-layout">
    <MobileHeader v-if="route.path !== '/login'" />
    <div class="mobile-content" :class="{ 'with-tabbar': showTabBar }">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
    <MobileTabBar v-if="showTabBar" />
  </div>
</template>

<style scoped lang="scss">
.mobile-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
  overflow: hidden;
}

.mobile-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;

  &.with-tabbar {
    padding-bottom: 60px;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
