<template>
  <div class="login-container">
    <!-- 注册对话框 -->
    <el-dialog
        append-to-body
        :close-on-click-modal="false"
        :visible.sync="registerDialogFlag"
        title="用户注册"
        width="600px"
        class="custom-dialog"
    >
      <el-form
          ref="registerForm"
          :model="registerForm"
          :rules="registerRules"
          size="small"
          label-width="120px"
          class="register-form"
      >
        <div class="form-grid">
          <el-form-item label="姓名" prop="name">
            <el-input
                size="small"
                v-model="registerForm.name"
                placeholder="请输入姓名"
                class="form-input"
            />
          </el-form-item>

          <el-form-item label="性别" prop="sex">
            <el-select
                v-model="registerForm.sex"
                filterable
                clearable
                placeholder="请选择性别"
                class="form-input"
            >
              <el-option key="男" label="男" value="男" />
              <el-option key="女" label="女" value="女" />
            </el-select>
          </el-form-item>

          <el-form-item label="手机号" prop="phone">
            <el-input
                size="small"
                v-model="registerForm.phone"
                placeholder="请输入11位手机号"
                maxlength="11"
                class="form-input"
            />
          </el-form-item>

          <el-form-item label="身份证号" prop="idNumber">
            <el-input
                size="small"
                v-model="registerForm.idNumber"
                placeholder="请输入18位身份证号"
                maxlength="18"
                class="form-input"
            />
          </el-form-item>

          <el-form-item label="登录密码" prop="password">
            <el-input
                size="small"
                v-model="registerForm.password"
                type="password"
                placeholder="请设置登录密码"
                show-password
                class="form-input"
            />
          </el-form-item>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="registerDialogFlag = false" class="cancel-btn">取消</el-button>
        <el-button type="primary" @click="register" class="confirm-btn">注册</el-button>
      </div>
    </el-dialog>

    <!-- 主登录表单 -->
    <div class="login-card">
      <div class="login-header">
        <div class="logo-container">
          <div class="logo-icon">🏨</div>
          <h1 class="system-title">酒店预定管理系统</h1>
        </div>
        <p class="welcome-text">欢迎回来，请登录您的账户</p>
      </div>

      <el-form
          ref="loginForm"
          :model="loginForm"
          :rules="loginRules"
          class="login-form"
          label-width="auto"
      >
        <el-form-item label="" prop="account">
          <div class="input-group">
            <div class="input-icon">👤</div>
            <el-input
                v-model="loginForm.account"
                type="text"
                auto-complete="off"
                placeholder="请输入账号"
                class="custom-input"
            />
          </div>
        </el-form-item>

        <el-form-item label="" prop="password">
          <div class="input-group">
            <div class="input-icon">🔒</div>
            <el-input
                v-model="loginForm.password"
                type="password"
                auto-complete="off"
                placeholder="请输入密码"
                show-password
                class="custom-input"
                @keyup.enter.native="handleLogin"
            />
          </div>
        </el-form-item>

        <el-form-item label="" prop="role" class="role-selector">
          <div class="role-container">
            <div
                class="role-option"
                :class="{ 'active': loginForm.role === 'admin' }"
                @click="loginForm.role = 'admin'"
            >
              <div class="role-icon">👨‍💼</div>
              <span class="role-text">管理员</span>
            </div>
            <div
                class="role-option"
                :class="{ 'active': loginForm.role === 'user' }"
                @click="loginForm.role = 'user'"
            >
              <div class="role-icon">👤</div>
              <span class="role-text">用户</span>
            </div>
          </div>
        </el-form-item>

        <el-form-item class="action-buttons">
          <el-button
              :loading="loading"
              size="medium"
              type="primary"
              class="login-btn"
              @click.native.prevent="handleLogin"
          >
            <span v-if="!loading">登 录</span>
            <span v-else>登录中...</span>
          </el-button>

          <div class="divider">
            <span>或</span>
          </div>

          <el-button
              size="medium"
              class="register-btn"
              @click.native.prevent="registerDialogFlag = true"
          >
            注册新账户
          </el-button>
        </el-form-item>

        <div class="login-footer">
          <p class="tip-text">© 2023 酒店预定管理系统 版权所有</p>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data () {
    return {
      codeUrl: '',
      loginForm: {
        account: '',
        password: '',
        role: 'admin'
      },
      loginRules: {
        account: [
          { required: true, trigger: 'blur', message: '请输入您的账号' }
        ],
        password: [
          { required: true, trigger: 'blur', message: '请输入您的密码' }
        ],
        role: [
          { required: true, trigger: 'blur', message: '请选择角色' }
        ],
      },
      registerDialogFlag: false,
      registerForm: {
        name: '',
        sex: '',
        phone: '',
        idNumber: '',
        password: '',
      },
      registerRules: {
        name: [
          { required: true, message: '姓名不能为空', trigger: 'blur' }
        ],
        sex: [
          { required: true, message: '性别不能为空', trigger: 'change' }
        ],
        phone: [
          { required: true, message: '手机号不能为空', trigger: 'blur' },
          {
            min: 11,
            max: 11,
            message: '手机号格式不正确',
            trigger: 'blur'
          }
        ],
        idNumber: [
          { required: true, message: '身份证号不能为空', trigger: 'blur' },
          {
            min: 18,
            max: 18,
            message: '身份证号格式不正确',
            trigger: 'blur'
          }
        ],
        password: [
          { required: true, message: '登录密码不能为空', trigger: 'blur' }
        ],
      },
      loading: false,
    }
  },
  methods: {
    handleLogin () {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.$axios({
            url: '/api/login',
            method: 'post',
            data: this.loginForm
          }).then(res => {
            this.loading = false
            if (res.data.code === 0) {
              if (this.loginForm.role === 'admin') {
                this.$router.push({ path: '/AdminInfo' })
              } else {
                this.$router.push({ path: '/roomList' })
              }
              localStorage.setItem('token', res.data.data)
            } else {
              this.$notify.error({
                title: '错误',
                message: res.data.msg
              })
            }
          }).catch(e => {
            this.$notify.error({
              title: '错误',
              message: e
            })
            this.loading = false
          })
        }
      })
    },
    register() {
      this.$refs.registerForm.validate(valid => {
        if (valid) {
          this.$axios({
            url: '/api/user/add',
            method: 'post',
            data: this.registerForm
          }).then(res => {
            this.loading = false
            if (res.data.code === 0) {
              this.$notify.success({
                title: '成功',
                message: '注册成功，请登录'
              })
              this.registerDialogFlag = false
            } else {
              this.$notify.error({
                title: '错误',
                message: res.data.msg
              })
            }
          }).catch(e => {
            this.$notify.error({
              title: '错误',
              message: e
            })
            this.loading = false
          })
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh; /* 改为 vh 确保全屏显示 */
  background-image: url("../assets/images/login.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.login-card {
  width: 100%;
  max-width: 440px;
  background: rgba(255, 255, 255, 0.85); /* 改为半透明白色背景 */
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  padding: 40px 40px 30px;
  backdrop-filter: none;
  border: 1px solid rgba(255, 255, 255, 0.3); /* 添加半透明边框 */
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 12px;
}

.logo-icon {
  font-size: 32px;
  line-height: 1;
}

.system-title {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  letter-spacing: 1px;
}

.welcome-text {
  margin: 0;
  color: #5d6d7e; /* 调整颜色使文字在透明背景下更清晰 */
  font-size: 14px;
  font-weight: 400;
}

.login-form {
  .input-group {
    position: relative;
    display: flex;
    align-items: center;
  }

  .input-icon {
    position: absolute;
    left: 16px;
    z-index: 1;
    font-size: 18px;
    color: #5d6d7e;
  }

  .custom-input {
    width: 100%;

    ::v-deep .el-input__inner {
      height: 52px;
      padding-left: 48px;
      border-radius: 10px;
      border: 1px solid rgba(224, 224, 224, 0.8); /* 改为半透明边框 */
      font-size: 14px;
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.9); /* 输入框背景半透明 */
      color: #333; /* 确保文字颜色清晰 */

      &:focus {
        border-color: #3498db;
        box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
      }

      &::placeholder {
        color: rgba(189, 195, 199, 0.8);
      }
    }
  }
}

.role-selector {
  margin-top: 10px;
}

.role-container {
  display: flex;
  gap: 12px;
  width: 100%;
}

.role-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border: 2px solid rgba(241, 242, 246, 0.8); /* 改为半透明边框 */
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(248, 249, 250, 0.8); /* 改为半透明背景 */

  &:hover {
    border-color: rgba(223, 228, 234, 0.8);
    background: rgba(241, 242, 246, 0.9);
  }

  &.active {
    border-color: #3498db;
    background: rgba(52, 152, 219, 0.15); /* 半透明蓝色背景 */

    .role-text {
      color: #3498db;
      font-weight: 500;
    }

    .role-icon {
      transform: scale(1.1);
    }
  }
}

.role-icon {
  font-size: 28px;
  margin-bottom: 8px;
  transition: transform 0.3s ease;
}

.role-text {
  font-size: 14px;
  color: #2c3e50;
  font-weight: 400;
}

.action-buttons {
  margin-top: 30px;
}

.login-btn {
  width: 100%;
  height: 50px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 1px;
  background: #3498db;
  border: none;
  transition: all 0.3s ease;

  &:hover {
    background: #2980b9;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
}

.divider {
  display: flex;
  align-items: center;
  margin: 24px 0;
  color: #bdc3c7;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(241, 242, 246, 0.8); /* 改为半透明 */
  }

  span {
    padding: 0 16px;
    font-size: 13px;
    color: rgba(149, 165, 166, 0.9); /* 改为半透明 */
  }
}

.register-btn {
  width: 100%;
  height: 50px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 1px;
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid #3498db;
  color: #3498db;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(52, 152, 219, 0.1);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
}

.login-footer {
  margin-top: 30px;
  text-align: center;
}

.tip-text {
  margin: 0;
  color: rgba(149, 165, 166, 0.9); /* 改为半透明 */
  font-size: 13px;
  font-weight: 400;
}

// 注册对话框样式
.custom-dialog {
  ::v-deep .el-dialog {
    border-radius: 16px;
    overflow: hidden;
  }

  ::v-deep .el-dialog__header {
    padding: 24px 24px 16px;
    background: rgba(248, 249, 250, 0.95); /* 改为半透明 */
    border-bottom: 1px solid rgba(241, 242, 246, 0.8); /* 改为半透明 */
  }

  ::v-deep .el-dialog__title {
    font-size: 18px;
    font-weight: 600;
    color: #2c3e50;
  }

  ::v-deep .el-dialog__body {
    padding: 24px;
    background: rgba(255, 255, 255, 0.95); /* 改为半透明 */
  }

  ::v-deep .el-dialog__footer {
    padding: 16px 24px 24px;
    background: rgba(248, 249, 250, 0.95); /* 改为半透明 */
    border-top: 1px solid rgba(241, 242, 246, 0.8); /* 改为半透明 */
  }
}

.register-form {
  .form-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .form-input {
    width: 100%;

    ::v-deep .el-input__inner {
      height: 44px;
      border-radius: 8px;
      border: 1px solid rgba(224, 224, 224, 0.8); /* 改为半透明 */
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.9);
      color: #333;

      &:focus {
        border-color: #3498db;
        box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
      }
    }
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.cancel-btn {
  padding: 10px 24px;
  border-radius: 8px;
  border: 1px solid rgba(221, 221, 221, 0.8); /* 改为半透明 */
  background: rgba(255, 255, 255, 0.9);
  color: #666;

  &:hover {
    border-color: rgba(187, 187, 187, 0.9);
    background: rgba(248, 249, 250, 0.95);
    color: #333;
  }
}

.confirm-btn {
  padding: 10px 24px;
  border-radius: 8px;
  background: #3498db;
  border: none;
  color: white;

  &:hover {
    background: #2980b9;
  }
}

// 响应式调整
@media (max-width: 480px) {
  .login-card {
    padding: 30px 24px;
    margin: 0 16px;
    background: rgba(255, 255, 255, 0.9); /* 移动端增加透明度 */
  }

  .system-title {
    font-size: 20px;
  }

  .role-container {
    flex-direction: column;
  }
}
</style>
