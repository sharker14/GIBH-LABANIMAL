export interface UserInfo {
  id: string
  employeeId: string
  name: string
  department: string
  phone: string
  email: string
  role: string
  roleId: string
  trainingCertExpire: string
  accessRooms: string[]
  status: 'active' | 'disabled'
  avatar?: string
}

export interface Role {
  id: string
  name: string
  remark: string
  permissions: string[]
  menuIds: string[]
  dataScope: 'self' | 'department' | 'all'
}

export interface LoginForm {
  employeeId: string
  password: string
  captcha: string
  remember: boolean
}
