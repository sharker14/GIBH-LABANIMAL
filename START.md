# 项目启动说明

## 环境要求

- Node.js 18+ (推荐 Node.js 20 LTS)
- npm 9+ 或 pnpm 8+

## 快速启动

### 方式一：使用命令行

1. 打开终端（Windows CMD 或 PowerShell）

2. 进入项目目录：
   ```bash
   cd D:\实验动物管理系统\GIBH-LABANIMAL
   ```

3. 安装依赖：
   ```bash
   npm install
   ```

4. 启动开发服务器：
   ```bash
   npm run dev
   ```

5. 打开浏览器访问：http://localhost:5173

### 方式二：使用 VS Code 终端

1. 在 VS Code 中打开项目文件夹
2. 打开集成终端 (Ctrl+`)
3. 依次运行：
   ```bash
   npm install
   npm run dev
   ```

### 方式三：使用 IDE 的运行配置

如果使用 WebStorm、VS Code 等 IDE，可以直接使用 IDE 的运行/调试功能。

## 登录信息

- **快速登录**：点击「统一身份认证登录」按钮
- **账号密码登录**：
  - 工号：任意（如 `admin`）
  - 密码：任意
  - 验证码：`A7K9`（点击验证码图片可刷新）

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |
| `npm run lint` | 代码检查 |

## 端口说明

- 开发服务器默认端口：5173
- 如果端口被占用，会自动尝试 5174, 5175 等

## 故障排除

### 问题：npm install 失败

解决方案：
1. 清除 npm 缓存：`npm cache clean --force`
2. 删除 node_modules 和 package-lock.json
3. 重新安装：`npm install`

### 问题：node 版本不兼容

解决方案：
```bash
# 使用 nvm (Node Version Manager) 切换版本
nvm install 20
nvm use 20
```

### 问题：权限错误 (Windows)

以管理员身份运行终端，或使用：
```bash
npm install --legacy-peer-deps
```

## 项目结构

```
GIBH-LABANIMAL/
├── src/
│   ├── components/     # 组件
│   │   └── layout/    # 布局组件
│   ├── views/         # 页面
│   │   ├── login/     # 登录页
│   │   ├── dashboard/ # 工作台
│   │   └── ...        # 其他模块
│   ├── router/        # 路由配置
│   ├── stores/        # 状态管理
│   └── ...
├── package.json
└── README.md
```

## 技术支持

如有问题，请检查：
1. Node.js 版本：`node --version` (需 >= 18)
2. npm 版本：`npm --version` (需 >= 9)
3. 依赖安装日志：查看终端输出
