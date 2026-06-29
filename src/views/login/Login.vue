<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
import {
  User,
  Lock,
  Picture,
  RefreshRight,
  Reading
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const loginForm = reactive({
  employeeId: '',
  password: '',
  captcha: '',
  remember: false
})

const loginLoading = ref(false)
const captchaCode = ref('A7K9')
const showPassword = ref(false)

const refreshCaptcha = () => {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  captchaCode.value = code
}

const handleUnifiedLogin = () => {
  loginLoading.value = true
  setTimeout(() => {
    const mockUser = {
      id: '1',
      employeeId: '2024001',
      name: '张管理员',
      department: '实验动物中心',
      phone: '13800138000',
      email: 'admin@gibh.ac.cn',
      role: '系统管理员',
      roleId: '1',
      trainingCertExpire: '2026-12-31',
      accessRooms: ['SPF小鼠房', '大鼠繁育房', '兔饲养房'],
      status: 'active' as const
    }
    userStore.login(mockUser, 'mock-token-xxx')
    ElMessage.success('登录成功')
    loginLoading.value = false
    router.push('/dashboard')
  }, 1000)
}

const handleLogin = () => {
  if (!loginForm.employeeId) {
    ElMessage.warning('请输入工号')
    return
  }
  if (!loginForm.password) {
    ElMessage.warning('请输入密码')
    return
  }
  if (!loginForm.captcha) {
    ElMessage.warning('请输入验证码')
    return
  }
  if (loginForm.captcha.toUpperCase() !== captchaCode.value) {
    ElMessage.error('验证码错误')
    refreshCaptcha()
    return
  }

  loginLoading.value = true
  setTimeout(() => {
    const mockUser = {
      id: '1',
      employeeId: loginForm.employeeId,
      name: '张管理员',
      department: '实验动物中心',
      phone: '13800138000',
      email: 'admin@gibh.ac.cn',
      role: '系统管理员',
      roleId: '1',
      trainingCertExpire: '2026-12-31',
      accessRooms: ['SPF小鼠房', '大鼠繁育房', '兔饲养房'],
      status: 'active' as const
    }
    userStore.login(mockUser, 'mock-token-xxx')
    ElMessage.success('登录成功')
    loginLoading.value = false
    router.push('/dashboard')
  }, 1000)
}
</script>

<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-decoration"></div>
    </div>
    <div class="login-container">
      <div class="login-left">
        <div class="brand-section">
          <div class="brand-logo">
            <el-icon :size="48"><Reading /></el-icon>
          </div>
          <h1 class="brand-title">研究所实验动物中心</h1>
          <h2 class="brand-subtitle">管理平台</h2>
          <p class="brand-desc">
            全生命周期数字化管理 · 伦理合规 · 生物安全
          </p>
        </div>
        <div class="feature-list">
          <div class="feature-item">
            <div class="feature-dot"></div>
            <span>统一身份认证对接</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot"></div>
            <span>温湿度物联网监测</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot"></div>
            <span>门禁系统集成</span>
          </div>
          <div class="feature-item">
            <div class="feature-dot"></div>
            <span>仪器共享与财务收费</span>
          </div>
        </div>
      </div>
      <div class="login-right">
        <div class="login-card">
          <h3 class="card-title">账号登录</h3>
          <p class="card-subtitle">欢迎使用实验动物中心管理系统</p>

          <el-button
            type="primary"
            size="large"
            class="unified-login-btn"
            :loading="loginLoading"
            @click="handleUnifiedLogin"
          >
            <el-icon><User /></el-icon>
            <span>统一身份认证登录</span>
          </el-button>

          <div class="divider-line">
            <span>账号密码登录</span>
          </div>

          <el-form :model="loginForm" size="large" @submit.prevent="handleLogin">
            <el-form-item>
              <el-input
                v-model="loginForm.employeeId"
                placeholder="研究所统一工号"
                :prefix-icon="User"
              />
            </el-form-item>

            <el-form-item>
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
                :prefix-icon="Lock"
                show-password
              />
            </el-form-item>

            <el-form-item>
              <div class="captcha-row">
                <el-input
                  v-model="loginForm.captcha"
                  placeholder="验证码"
                  :prefix-icon="Picture"
                  maxlength="4"
                />
                <div class="captcha-box" @click="refreshCaptcha">
                  <span class="captcha-text">{{ captchaCode }}</span>
                  <el-icon class="refresh-icon"><RefreshRight /></el-icon>
                </div>
              </div>
            </el-form-item>

            <div class="form-options">
              <el-checkbox v-model="loginForm.remember">记住登录状态</el-checkbox>
              <a href="#" class="forgot-link">忘记密码？</a>
            </div>

            <el-button
              type="primary"
              size="large"
              class="login-btn"
              :loading="loginLoading"
              @click="handleLogin"
            >
              登 录
            </el-button>
          </el-form>
        </div>
      </div>
    </div>
    <div class="login-footer">
      <p>© 2024 研究所实验动物中心 版权所有</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login-page {
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%);

  .bg-decoration {
    position: absolute;
    top: -50%;
    right: -20%;
    width: 80%;
    height: 200%;
    background: radial-gradient(ellipse, rgba(255,255,255,0.1) 0%, transparent 70%);
    transform: rotate(30deg);
  }
}

.login-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  padding: 40px;
  gap: 60px;
}

.login-left {
  color: #fff;
  max-width: 450px;

  .brand-section {
    margin-bottom: 40px;
  }

  .brand-logo {
    width: 80px;
    height: 80px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
    backdrop-filter: blur(10px);
  }

  .brand-title {
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 8px 0;
    line-height: 1.3;
  }

  .brand-subtitle {
    font-size: 24px;
    font-weight: 500;
    margin: 0 0 16px 0;
    opacity: 0.9;
  }

  .brand-desc {
    font-size: 14px;
    opacity: 0.75;
    margin: 0;
  }
}

.feature-list {
  .feature-item {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    font-size: 14px;
    opacity: 0.85;

    .feature-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #fff;
      margin-right: 12px;
    }
  }
}

.login-right {
  .login-card {
    width: 400px;
    background: #fff;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  }

  .card-title {
    font-size: 24px;
    font-weight: 600;
    color: #1f2937;
    margin: 0 0 4px 0;
  }

  .card-subtitle {
    font-size: 14px;
    color: #6b7280;
    margin: 0 0 24px 0;
  }
}

.unified-login-btn {
  width: 100%;
  height: 44px;
  font-size: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.divider-line {
  position: relative;
  text-align: center;
  margin: 24px 0;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    height: 1px;
    background: #e5e7eb;
  }

  span {
    position: relative;
    padding: 0 16px;
    background: #fff;
    font-size: 13px;
    color: #9ca3af;
  }
}

.captcha-row {
  display: flex;
  gap: 12px;
  width: 100%;

  :deep(.el-input) {
    flex: 1;
  }

  .captcha-box {
    width: 110px;
    height: 40px;
    background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
    border: 1px solid #bae6fd;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: #7dd3fc;
    }

    .captcha-text {
      font-size: 18px;
      font-weight: 700;
      color: #0369a1;
      letter-spacing: 4px;
      font-family: 'Courier New', monospace;
    }

    .refresh-icon {
      color: #38bdf8;
      font-size: 14px;
    }
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -4px 0 20px 0;
  font-size: 13px;

  .forgot-link {
    color: #2563eb;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 15px;
  border-radius: 8px;
  letter-spacing: 4px;
}

.login-footer {
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  position: relative;
  z-index: 1;

  p {
    margin: 0;
  }
}

@media (max-width: 900px) {
  .login-container {
    flex-direction: column;
    gap: 30px;
    padding: 20px;
  }

  .login-left {
    text-align: center;

    .brand-logo {
      margin: 0 auto 16px;
    }

    .feature-list {
      display: none;
    }
  }

  .login-right .login-card {
    width: 100%;
    max-width: 360px;
    padding: 30px 24px;
  }
}
</style>
