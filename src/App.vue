<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useAppStore } from '@/stores/app'
import PcLayout from '@/components/layout/PcLayout.vue'
import MobileLayout from '@/components/layout/MobileLayout.vue'

const appStore = useAppStore()
const isMobile = computed(() => appStore.isMobile)

const checkDevice = () => {
  appStore.setIsMobile(window.innerWidth < 768)
}

onMounted(() => {
  checkDevice()
  window.addEventListener('resize', checkDevice)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkDevice)
})
</script>

<template>
  <PcLayout v-if="!isMobile" />
  <MobileLayout v-else />
</template>
