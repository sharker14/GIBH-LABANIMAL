import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/',
    redirect: '/dashboard',
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/dashboard/Dashboard.vue'),
    meta: { title: '工作台', icon: 'HomeFilled', requiresAuth: true }
  },
  {
    path: '/system',
    name: 'System',
    meta: { title: '系统管理', icon: 'Setting', requiresAuth: true },
    children: [
      {
        path: 'user',
        name: 'SystemUser',
        component: () => import('@/views/system/UserList.vue'),
        meta: { title: '人员列表', icon: 'User', requiresAuth: true }
      },
      {
        path: 'role',
        name: 'SystemRole',
        component: () => import('@/views/system/RoleList.vue'),
        meta: { title: '角色权限', icon: 'Lock', requiresAuth: true }
      },
      {
        path: 'log',
        name: 'SystemLog',
        component: () => import('@/views/system/OperationLog.vue'),
        meta: { title: '操作日志', icon: 'Document', requiresAuth: true }
      },
      {
        path: 'message',
        name: 'SystemMessage',
        component: () => import('@/views/system/MessageCenter.vue'),
        meta: { title: '消息中心', icon: 'Bell', requiresAuth: true }
      }
    ]
  },
  {
    path: '/access',
    name: 'Access',
    meta: { title: '门禁管理', icon: 'Lock', requiresAuth: true },
    children: [
      {
        path: 'device',
        name: 'AccessDevice',
        component: () => import('@/views/access/DeviceList.vue'),
        meta: { title: '门禁设备', icon: 'Monitor', requiresAuth: true }
      },
      {
        path: 'permission',
        name: 'AccessPermission',
        component: () => import('@/views/access/PermissionList.vue'),
        meta: { title: '门禁权限', icon: 'Key', requiresAuth: true }
      },
      {
        path: 'record',
        name: 'AccessRecord',
        component: () => import('@/views/access/AccessRecord.vue'),
        meta: { title: '门禁记录', icon: 'List', requiresAuth: true }
      }
    ]
  },
  {
    path: '/ethics',
    name: 'Ethics',
    meta: { title: '伦理管理', icon: 'Document', requiresAuth: true },
    children: [
      {
        path: 'list',
        name: 'EthicsList',
        component: () => import('@/views/ethics/EthicsList.vue'),
        meta: { title: '伦理列表', icon: 'Tickets', requiresAuth: true }
      },
      {
        path: 'review/:id',
        name: 'EthicsReview',
        component: () => import('@/views/ethics/EthicsReview.vue'),
        meta: { title: '伦理审核', icon: 'CircleCheck', requiresAuth: true, hidden: true }
      },
      {
        path: 'warning',
        name: 'EthicsWarning',
        component: () => import('@/views/ethics/EthicsWarning.vue'),
        meta: { title: '到期预警', icon: 'Warning', requiresAuth: true }
      },
      {
        path: 'archive',
        name: 'EthicsArchive',
        component: () => import('@/views/ethics/EthicsArchive.vue'),
        meta: { title: '档案归档', icon: 'Folder', requiresAuth: true }
      }
    ]
  },
  {
    path: '/animal',
    name: 'Animal',
    meta: { title: '动物管理', icon: 'Mouse', requiresAuth: true },
    children: [
      {
        path: 'strain',
        name: 'AnimalStrain',
        component: () => import('@/views/animal/StrainList.vue'),
        meta: { title: '品系字典', icon: 'CollectionTag', requiresAuth: true }
      },
      {
        path: 'breeding',
        name: 'AnimalBreeding',
        component: () => import('@/views/animal/BreedingRecord.vue'),
        meta: { title: '繁育记录', icon: 'Connection', requiresAuth: true }
      },
      {
        path: 'ledger',
        name: 'AnimalLedger',
        component: () => import('@/views/animal/AnimalLedger.vue'),
        meta: { title: '总台账', icon: 'Notebook', requiresAuth: true }
      },
      {
        path: 'transfer',
        name: 'AnimalTransfer',
        component: () => import('@/views/animal/TransferRecord.vue'),
        meta: { title: '转移记录', icon: 'SwitchButton', requiresAuth: true }
      }
    ]
  },
  {
    path: '/cage',
    name: 'Cage',
    meta: { title: '笼位管理', icon: 'Grid', requiresAuth: true },
    children: [
      {
        path: 'room',
        name: 'CageRoom',
        component: () => import('@/views/cage/RoomList.vue'),
        meta: { title: '房间管理', icon: 'OfficeBuilding', requiresAuth: true }
      },
      {
        path: 'list',
        name: 'CageList',
        component: () => import('@/views/cage/CageList.vue'),
        meta: { title: '笼缸列表', icon: 'Box', requiresAuth: true }
      },
      {
        path: 'visual',
        name: 'CageVisual',
        component: () => import('@/views/cage/CageVisual.vue'),
        meta: { title: '可视化大屏', icon: 'Picture', requiresAuth: true }
      },
      {
        path: 'history',
        name: 'CageHistory',
        component: () => import('@/views/cage/CageHistory.vue'),
        meta: { title: '使用历史', icon: 'History', requiresAuth: true }
      }
    ]
  },
  {
    path: '/environment',
    name: 'Environment',
    meta: { title: '环境监测', icon: 'DataLine', requiresAuth: true },
    children: [
      {
        path: 'device',
        name: 'EnvDevice',
        component: () => import('@/views/environment/DeviceList.vue'),
        meta: { title: '环境设备', icon: 'Cpu', requiresAuth: true }
      },
      {
        path: 'realtime',
        name: 'EnvRealtime',
        component: () => import('@/views/environment/RealtimeData.vue'),
        meta: { title: '实时数据', icon: 'Odometer', requiresAuth: true }
      },
      {
        path: 'chart',
        name: 'EnvChart',
        component: () => import('@/views/environment/TemperatureChart.vue'),
        meta: { title: '温湿度曲线', icon: 'TrendCharts', requiresAuth: true }
      },
      {
        path: 'alarm',
        name: 'EnvAlarm',
        component: () => import('@/views/environment/AlarmRecord.vue'),
        meta: { title: '告警记录', icon: 'AlarmClock', requiresAuth: true }
      }
    ]
  },
  {
    path: '/inspection',
    name: 'Inspection',
    meta: { title: '巡检健康', icon: 'Reading', requiresAuth: true },
    children: [
      {
        path: 'daily',
        name: 'InspectionDaily',
        component: () => import('@/views/inspection/DailyInspection.vue'),
        meta: { title: '巡检记录', icon: 'EditPen', requiresAuth: true }
      },
      {
        path: 'abnormal',
        name: 'InspectionAbnormal',
        component: () => import('@/views/inspection/AbnormalReport.vue'),
        meta: { title: '异常上报', icon: 'WarningFilled', requiresAuth: true }
      },
      {
        path: 'health',
        name: 'InspectionHealth',
        component: () => import('@/views/inspection/HealthRecord.vue'),
        meta: { title: '健康观察', icon: 'View', requiresAuth: true }
      },
      {
        path: 'disinfection',
        name: 'InspectionDisinfection',
        component: () => import('@/views/inspection/DisinfectionRecord.vue'),
        meta: { title: '消毒防疫', icon: 'MagicStick', requiresAuth: true }
      }
    ]
  },
  {
    path: '/approval',
    name: 'Approval',
    meta: { title: '审批中心', icon: 'Stamp', requiresAuth: true },
    children: [
      {
        path: 'list',
        name: 'ApprovalList',
        component: () => import('@/views/approval/ApplicationList.vue'),
        meta: { title: '申请列表', icon: 'DocumentCopy', requiresAuth: true }
      },
      {
        path: 'review/:id',
        name: 'ApprovalReview',
        component: () => import('@/views/approval/ApplicationReview.vue'),
        meta: { title: '申请审核', icon: 'CircleCheck', requiresAuth: true, hidden: true }
      },
      {
        path: 'flow',
        name: 'ApprovalFlow',
        component: () => import('@/views/approval/FlowConfig.vue'),
        meta: { title: '流程配置', icon: 'SetUp', requiresAuth: true }
      }
    ]
  },
  {
    path: '/instrument',
    name: 'Instrument',
    meta: { title: '仪器共享', icon: 'Cpu', requiresAuth: true },
    children: [
      {
        path: 'equipment',
        name: 'InstrumentEquipment',
        component: () => import('@/views/instrument/EquipmentList.vue'),
        meta: { title: '仪器档案', icon: 'Monitor', requiresAuth: true }
      },
      {
        path: 'calendar',
        name: 'InstrumentCalendar',
        component: () => import('@/views/instrument/BookingCalendar.vue'),
        meta: { title: '预约日历', icon: 'Calendar', requiresAuth: true }
      },
      {
        path: 'record',
        name: 'InstrumentRecord',
        component: () => import('@/views/instrument/BookingRecord.vue'),
        meta: { title: '预约记录', icon: 'Document', requiresAuth: true }
      }
    ]
  },
  {
    path: '/finance',
    name: 'Finance',
    meta: { title: '财务统计', icon: 'Money', requiresAuth: true },
    children: [
      {
        path: 'standard',
        name: 'FinanceStandard',
        component: () => import('@/views/finance/ChargeStandard.vue'),
        meta: { title: '收费标准', icon: 'PriceTag', requiresAuth: true }
      },
      {
        path: 'bill',
        name: 'FinanceBill',
        component: () => import('@/views/finance/BillList.vue'),
        meta: { title: '账单管理', icon: 'Wallet', requiresAuth: true }
      },
      {
        path: 'payment',
        name: 'FinancePayment',
        component: () => import('@/views/finance/PaymentRecord.vue'),
        meta: { title: '缴费记录', icon: 'CreditCard', requiresAuth: true }
      }
    ]
  },
  {
    path: '/mobile',
    name: 'Mobile',
    meta: { title: '移动端', icon: 'Iphone', requiresAuth: true, hidden: true },
    children: [
      {
        path: 'profile',
        name: 'MobileProfile',
        component: () => import('@/views/mobile/Profile.vue'),
        meta: { title: '个人中心', icon: 'User', requiresAuth: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  if (!userStore.isLoggedIn) {
    userStore.initUser()
  }
  
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLoggedIn) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
