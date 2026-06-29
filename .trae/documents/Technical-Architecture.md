## 1. 架构设计

```mermaid
graph TB
    subgraph "前端展示层"
        A["Vue 3 + TypeScript"]
        B["Element Plus UI组件库"]
        C["ECharts 图表库"]
        D["Pinia 状态管理"]
        E["Vue Router 路由"]
    end

    subgraph "业务逻辑层"
        F["组合式API Composables"]
        G["通用组件 Components"]
        H["页面视图 Views"]
    end

    subgraph "数据服务层"
        I["Mock 数据服务"]
        J["API 请求封装"]
        K["类型定义 Types"]
    end

    subgraph "外部系统对接预留"
        L["统一身份认证 API"]
        M["物联网温湿度 API"]
        N["门禁系统 API"]
        O["仪器共享平台 API"]
        P["财务系统 API"]
    end

    A --> F
    A --> G
    A --> H
    B --> G
    C --> H
    D --> F
    E --> H
    F --> I
    F --> J
    G --> K
    H --> K
    J --> L
    J --> M
    J --> N
    J --> O
    J --> P
```

## 2. 技术栈说明

- **前端框架**：Vue 3 + TypeScript + Vite
- **UI组件库**：Element Plus
- **图表库**：ECharts 5.x
- **状态管理**：Pinia
- **路由管理**：Vue Router 4
- **HTTP客户端**：Axios
- **CSS方案**：Tailwind CSS 3 + SCSS
- **图标库**：@element-plus/icons-vue
- **代码规范**：ESLint + Prettier

## 3. 目录结构

```
src/
├── assets/              # 静态资源
│   ├── images/          # 图片资源
│   └── styles/          # 全局样式
├── components/          # 通用组件
│   ├── layout/          # 布局组件
│   │   ├── PcHeader.vue      # PC顶部导航
│   │   ├── PcSidebar.vue     # PC左侧菜单
│   │   ├── MobileHeader.vue  # 移动端顶部导航
│   │   └── MobileTabBar.vue  # 移动端底部Tab
│   ├── common/          # 通用业务组件
│   │   ├── DataTable.vue     # 通用数据表格
│   │   ├── SearchBar.vue     # 搜索筛选栏
│   │   ├── StatusTag.vue     # 状态标签
│   │   └── Pagination.vue    # 分页组件
│   └── popup/           # 弹窗组件
│       ├── FormPopup.vue     # 表单弹窗
│       └── DetailPopup.vue   # 详情弹窗
├── views/               # 页面视图
│   ├── login/           # 登录页
│   ├── dashboard/       # 工作台
│   ├── system/          # 系统管理（人员、角色、日志）
│   ├── access/          # 门禁管理
│   ├── ethics/          # 伦理管理
│   ├── animal/          # 动物管理（品系、台账）
│   ├── cage/            # 笼位管理
│   ├── environment/     # 环境监测
│   ├── inspection/      # 巡检健康
│   ├── approval/        # 审批中心
│   ├── instrument/      # 仪器共享
│   └── finance/         # 财务收费
├── router/              # 路由配置
│   └── index.ts
├── stores/              # Pinia状态管理
│   ├── user.ts          # 用户状态
│   ├── app.ts           # 应用状态
│   └── menu.ts          # 菜单状态
├── composables/         # 组合式函数
│   ├── useTable.ts      # 表格逻辑
│   ├── useForm.ts       # 表单逻辑
│   └── usePermission.ts # 权限逻辑
├── api/                 # API接口
│   ├── request.ts       # 请求封装
│   └── modules/         # 各模块接口
├── types/               # TypeScript类型定义
│   ├── api.d.ts
│   ├── user.d.ts
│   └── ...
├── utils/               # 工具函数
│   ├── index.ts
│   ├── validate.ts
│   └── format.ts
├── mock/                # Mock数据
│   └── modules/
├── App.vue
└── main.ts
```

## 4. 路由定义

| 路由路径 | 页面名称 | 模块 | 说明 |
|----------|----------|------|------|
| /login | 登录页 | 登录 | 统一身份认证/账号密码登录 |
| /dashboard | 工作台 | Dashboard | 数据统计与概览 |
| /system/user | 人员列表 | 系统管理 | 人员管理 |
| /system/role | 角色权限 | 系统管理 | 角色与权限配置 |
| /system/log | 操作日志 | 系统管理 | 系统操作日志 |
| /system/message | 消息中心 | 系统管理 | 系统消息通知 |
| /access/device | 门禁设备 | 门禁管理 | 门禁设备管理 |
| /access/permission | 门禁权限 | 门禁管理 | 门禁权限分配 |
| /access/record | 门禁记录 | 门禁管理 | 进出记录查询 |
| /ethics/list | 伦理列表 | 伦理管理 | 伦理项目列表 |
| /ethics/review/:id | 伦理审核 | 伦理管理 | 伦理项目审核 |
| /ethics/warning | 到期预警 | 伦理管理 | 伦理到期预警 |
| /ethics/archive | 档案归档 | 伦理管理 | 伦理档案归档 |
| /animal/strain | 品系字典 | 动物管理 | 动物品系管理 |
| /animal/breeding | 繁育记录 | 动物管理 | 繁育孵化记录 |
| /animal/ledger | 总台账 | 动物管理 | 动物全生命周期 |
| /animal/transfer | 转移记录 | 动物管理 | 动物转移记录 |
| /cage/room | 房间管理 | 笼位管理 | 饲养房间管理 |
| /cage/list | 笼缸列表 | 笼位管理 | 笼位/饲养缸列表 |
| /cage/visual | 可视化大屏 | 笼位管理 | 笼缸平面可视化 |
| /cage/history | 使用历史 | 笼位管理 | 笼缸使用历史 |
| /environment/device | 环境设备 | 环境监测 | 监测设备管理 |
| /environment/realtime | 实时数据 | 环境监测 | 实时温湿度数据 |
| /environment/chart | 温湿度曲线 | 环境监测 | 历史趋势曲线 |
| /environment/alarm | 告警记录 | 环境监测 | 环境告警记录 |
| /inspection/daily | 巡检记录 | 巡检健康 | 日常巡检记录 |
| /inspection/abnormal | 异常上报 | 巡检健康 | 异常上报管理 |
| /inspection/health | 健康观察 | 巡检健康 | 动物健康记录 |
| /inspection/disinfection | 消毒防疫 | 巡检健康 | 消毒防疫记录 |
| /approval/list | 申请列表 | 审批中心 | 统一申请列表 |
| /approval/review/:id | 申请审核 | 审批中心 | 单条申请审核 |
| /approval/flow | 流程配置 | 审批中心 | 审批流程配置 |
| /instrument/equipment | 仪器档案 | 仪器共享 | 仪器设备档案 |
| /instrument/calendar | 预约日历 | 仪器共享 | 仪器预约日历 |
| /instrument/record | 预约记录 | 仪器共享 | 预约使用记录 |
| /finance/standard | 收费标准 | 财务统计 | 收费标准配置 |
| /finance/bill | 账单管理 | 财务统计 | 账单管理列表 |
| /finance/payment | 缴费记录 | 财务统计 | 缴费记录查询 |

## 5. 核心数据模型

### 5.1 用户数据模型

```typescript
interface User {
  id: string
  employeeId: string      // 工号
  name: string            // 姓名
  department: string      // 部门
  phone: string           // 手机号
  email: string           // 邮箱
  role: string            // 角色
  roleId: string
  trainingCertExpire: string  // 培训证有效期
  accessRooms: string[]   // 门禁权限房间
  status: 'active' | 'disabled'  // 账号状态
  avatar?: string
}
```

### 5.2 伦理项目数据模型

```typescript
interface EthicsProject {
  id: string
  projectNo: string       // 项目编号
  projectName: string     // 项目名称
  principal: string       // 负责人
  department: string      // 所属部门
  animalTypes: string[]   // 使用动物类型
  estimatedQuantity: number  // 预估总数量
  ethicsValidFrom: string // 伦理有效期起
  ethicsValidTo: string   // 伦理有效期止
  status: 'draft' | 'pending' | 'reviewing' | 'approved' | 'rejected' | 'expired'
  source: string          // 课题来源
  researchPurpose: string // 研究目的
  experimentPlan: string  // 实验方案
  attachmentUrls: string[]
  createdAt: string
  updatedAt: string
}
```

### 5.3 动物台账数据模型

```typescript
interface Animal {
  id: string
  animalId: string        // 动物唯一ID
  strainId: string
  strainName: string      // 品系名称
  animalType: 'mouse' | 'rat' | 'rabbit' | 'guinea_pig' | 'zebrafish'
  cageId: string
  cageNo: string          // 笼/缸编号
  ethicsProjectId: string
  ethicsProjectName: string
  principal: string       // 负责人
  stockDate: string       // 入库日期
  feedingDays: number     // 累计饲养天数
  status: 'feeding' | 'experiment' | 'dead' | 'euthanized'
  totalCost: number       // 累计费用
  gender: 'male' | 'female'
  age: string             // 周龄/体长
  source: string          // 来源
}
```

### 5.4 笼缸数据模型

```typescript
interface Cage {
  id: string
  cageNo: string          // 笼缸编号
  roomId: string
  roomName: string
  type: 'ivc' | 'zebrafish_tank'  // 类型
  status: 'idle' | 'occupied' | 'isolation' | 'disinfection'
  animalIds: string[]
  projectId: string
  projectName: string
  occupyStartTime: string
  capacity: number
  currentCount: number
}
```

### 5.5 环境监测数据模型

```typescript
interface EnvironmentData {
  id: string
  roomId: string
  roomName: string
  deviceId: string
  temperature: number     // 温度℃
  humidity: number        // 湿度%RH
  pressure: number        // 压差Pa
  collectionTime: string
  isNormal: boolean
  alarmType?: 'temp_high' | 'temp_low' | 'humidity_high' | 'humidity_low' | 'pressure'
}
```

## 6. 状态管理设计

### 6.1 User Store
- 用户基本信息
- 登录状态
- 权限列表
- 主题设置

### 6.2 App Store
- 侧边栏折叠状态
- 设备类型（PC/移动端）
- 全局loading状态
- 消息未读数

### 6.3 Menu Store
- 菜单列表
- 当前激活菜单
- 面包屑导航

## 7. 响应式适配方案

- 采用 CSS 媒体查询 + 动态组件切换
- 断点设置：
  - PC端：≥1200px（完整左侧菜单布局）
  - 平板端：768px-1199px（折叠菜单布局）
  - 移动端：<768px（底部Tab导航布局）
- 使用 `useDevice` composable 检测设备类型
- 关键页面提供 PC 和 Mobile 两套组件
