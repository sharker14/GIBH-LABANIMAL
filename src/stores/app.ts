import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const isMobile = ref(false)
  const isLoading = ref(false)
  const unreadMessageCount = ref(3)

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const setIsMobile = (val: boolean) => {
    isMobile.value = val
  }

  const setLoading = (val: boolean) => {
    isLoading.value = val
  }

  const setUnreadCount = (count: number) => {
    unreadMessageCount.value = count
  }

  return {
    sidebarCollapsed,
    isMobile,
    isLoading,
    unreadMessageCount,
    toggleSidebar,
    setIsMobile,
    setLoading,
    setUnreadCount
  }
})
