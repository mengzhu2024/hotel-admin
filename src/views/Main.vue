<template>
  <el-container class="admin-layout">
    <!-- 左侧导航栏 -->
    <el-aside :class="['side-nav', { 'collapsed': isCollapsed }]" :width="isCollapsed ? '64px' : '220px'">
      <!-- Logo区域 -->
      <div class="logo-container" @click="toggleCollapse">
        <div class="logo-icon">🏨</div>
        <transition name="fade">
          <div v-show="!isCollapsed" class="logo-text">
            <h3>酒店管理系统</h3>
          </div>
        </transition>
      </div>

      <!-- 导航菜单 -->
      <el-scrollbar class="nav-scrollbar">
        <el-menu
            :default-active="activeMenu"
            router
            :collapse="isCollapsed"
            :collapse-transition="false"
            class="nav-menu"
            background-color="#ffffff"
            text-color="#333333"
            active-text-color="#409EFF"
        >
          <div class="menu-divider" v-show="!isCollapsed">用户管理</div>
          <el-menu-item index="/Employee" class="nav-item">
            <i class="el-icon-user"></i>
            <span slot="title">管理员管理</span>
          </el-menu-item>
          <el-menu-item index="/User" class="nav-item">
            <i class="el-icon-s-custom"></i>
            <span slot="title">用户管理</span>
          </el-menu-item>
          <div class="menu-divider" v-show="!isCollapsed">业务管理</div>
          <!-- 管理员菜单 -->
          <template>
            <el-menu-item index="/RoomType" class="nav-item">
              <i class="el-icon-menu"></i>
              <span slot="title">客房分类</span>
            </el-menu-item>
            <el-menu-item index="/Room" class="nav-item">
              <i class="el-icon-s-home"></i>
              <span slot="title">客房管理</span>
            </el-menu-item>
            <el-menu-item index="/Appointment" class="nav-item">
              <i class="el-icon-phone"></i>
              <span slot="title">预约管理</span>
            </el-menu-item>
            <el-menu-item index="/Settlement" class="nav-item">
              <i class="el-icon-s-home"></i>
              <span slot="title">入住管理</span>
            </el-menu-item>
            <el-menu-item index="/CheckOut" class="nav-item">
              <i class="el-icon-position"></i>
              <span slot="title">退房信息</span>
            </el-menu-item>
          </template>
          <!-- 公共菜单 -->
          <div class="menu-divider" v-show="!isCollapsed">个人中心</div>
          <el-menu-item index="/AdminInfo" class="nav-item">
            <i class="el-icon-user-solid"></i>
            <span slot="title">个人中心</span>
          </el-menu-item>
        </el-menu>
      </el-scrollbar>

      <!-- 折叠按钮 -->
      <div class="collapse-control">
        <el-button
            type="text"
            class="collapse-btn"
            @click="toggleCollapse"
        >
          <i :class="isCollapsed ? 'el-icon-d-arrow-right' : 'el-icon-d-arrow-left'"></i>
          <span v-show="!isCollapsed">收起</span>
        </el-button>
      </div>
    </el-aside>

    <!-- 主内容区 -->
    <el-container class="main-container">
      <!-- 顶部导航栏 -->
      <el-header class="main-header">
        <!-- 系统标题（绝对居中） -->
        <div class="header-title">
          <div class="system-title">
            <span class="title-icon">🏨</span>
            <h1>酒店预定管理系统</h1>
          </div>
        </div>

        <!-- 右侧用户信息 -->
        <div class="header-right">
          <el-dropdown
              trigger="click"
              class="user-dropdown"
              @command="handleCommand"
          >
            <div class="user-profile">
              <span class="user-name">{{ loginer.name || '用户' }}</span>
              <i class="el-icon-arrow-down arrow-icon"></i>
            </div>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="logout">
                <i class="el-icon-switch-button"></i>退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 页面内容区 -->
      <el-main class="page-content">
        <div class="content-wrapper">
          <router-view></router-view>
        </div>
      </el-main>

      <!-- 底部页脚 -->
      <el-footer class="main-footer">
        <div class="footer-content">
          <div class="footer-left">
            <p>© 2023 酒店预定管理系统 版权所有</p>
          </div>
          <div class="footer-right">
            <p>技术支持：酒店管理技术部</p>
          </div>
        </div>
      </el-footer>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'AdminLayout',
  data() {
    return {
      isCollapsed: false,
      loginer: {}
    }
  },
  computed: {
    activeMenu() {
      return this.$route.path
    },
    currentRouteTitle() {
      return this.$route.meta?.title || '控制面板'
    }
  },
  methods: {
    toggleCollapse() {
      this.isCollapsed = !this.isCollapsed
    },

    handleCommand(command) {
      if (command === 'logout') {
        this.logout()
      }
    },

    logout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$axios({
          url: '/api/logout',
          method: 'delete'
        }).then(() => {
          this.$message.success('退出成功')
          this.$router.push({ path: '/' })
        })
      }).catch(() => {})
    }
  },
  created() {
    this.$axios({
      url: '/api/loginer',
      method: 'get',
    }).then(res => {
      if (!res.data.data) {
        this.$message.error('用户已退出，请先登录')
        this.$router.push({ path: '/' })
        return
      }
      this.loginer = res.data.data
    })
  }
}
</script>

<style scoped lang="scss">
.admin-layout {
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7ed 100%);

  // 左侧导航栏
  .side-nav {
    background: linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%);
    box-shadow: 2px 0 20px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #e4e7ed;
    z-index: 100;

    &.collapsed {
      .logo-text,
      .menu-divider,
      .collapse-btn span {
        opacity: 0;
        width: 0;
        margin: 0;
        padding: 0;
        overflow: hidden;
      }
    }

    .logo-container {
      height: 64px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      cursor: pointer;
      border-bottom: 1px solid #e4e7ed;
      background: linear-gradient(90deg, #ffffff 0%, #f8f9fa 100%);
      transition: all 0.3s ease;

      &:hover {
        background: linear-gradient(90deg, #f8f9fa 0%, #f0f2f5 100%);
      }

      .logo-icon {
        font-size: 32px;
        min-width: 32px;
        background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        transition: all 0.3s ease;
      }

      .logo-text {
        margin-left: 12px;
        overflow: hidden;
        transition: all 0.3s ease;

        h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          white-space: nowrap;
          letter-spacing: 1px;
        }
      }
    }

    .nav-scrollbar {
      flex: 1;

      ::v-deep .el-scrollbar__wrap {
        overflow-x: hidden;
      }
    }

    .nav-menu {
      border: none;
      padding: 20px 0;

      .menu-divider {
        padding: 16px 20px 8px;
        color: #909399;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 1px;
        text-transform: uppercase;
        transition: all 0.3s ease;
      }

      .nav-item {
        margin: 4px 12px;
        height: 46px;
        line-height: 46px;
        border-radius: 8px;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;

        i {
          color: #606266;
          margin-right: 12px;
          font-size: 18px;
          transition: all 0.3s ease;
          min-width: 24px;
        }

        span {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        &:hover {
          background: linear-gradient(90deg, #ecf5ff 0%, #d9ecff 100%);
          transform: translateX(4px);
          box-shadow: 0 2px 8px rgba(64, 158, 255, 0.1);

          i {
            color: #409EFF;
            transform: scale(1.1);
          }

          span {
            color: #409EFF;
          }
        }

        &.is-active {
          background: linear-gradient(90deg, #ecf5ff 0%, #d9ecff 100%);
          border-left: 3px solid #409EFF;
          box-shadow: 0 2px 12px rgba(64, 158, 255, 0.15);

          i {
            color: #409EFF;
            animation: iconPulse 2s infinite;
          }

          span {
            color: #409EFF;
            font-weight: 600;
          }
        }
      }
    }

    .collapse-control {
      padding: 16px;
      border-top: 1px solid #e4e7ed;
      background: #f8f9fa;

      .collapse-btn {
        width: 100%;
        color: #909399;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;

        i {
          font-size: 16px;
          margin-right: 8px;
          transition: all 0.3s ease;
        }

        span {
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        &:hover {
          color: #409EFF;

          i {
            transform: translateX(-2px);
          }
        }
      }
    }
  }

  // 主内容区
  .main-container {
    flex-direction: column;
    overflow: hidden;
  }

  // 顶部导航栏
  .main-header {
    height: 64px;
    background: linear-gradient(90deg, #ffffff 0%, #f8f9fa 100%);
    border-bottom: 1px solid #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    position: relative;
    z-index: 10;

    .header-title {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);

      .system-title {
        display: flex;
        align-items: center;
        gap: 12px;

        .title-icon {
          font-size: 28px;
          animation: float 3s ease-in-out infinite;
        }

        h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
          background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 1px;
          white-space: nowrap;
        }
      }
    }

    .header-right {
      margin-left: auto;

      .user-dropdown {
        cursor: pointer;

        .user-profile {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 6px;
          transition: all 0.3s ease;
          background: #f5f7fa;
          border: 1px solid #e4e7ed;
          min-width: 120px;

          &:hover {
            border-color: #409EFF;
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.1);
            transform: translateY(-1px);
            background: linear-gradient(90deg, #ecf5ff 0%, #d9ecff 100%);

            .user-name {
              color: #409EFF;
            }

            .arrow-icon {
              transform: rotate(180deg);
              color: #409EFF;
            }
          }

          .user-name {
            font-weight: 600;
            color: #303133;
            font-size: 14px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100px;
            transition: all 0.3s ease;
          }

          .arrow-icon {
            color: #c0c4cc;
            font-size: 14px;
            transition: all 0.3s ease;
          }
        }
      }
    }
  }

  // 页面内容区
  .page-content {
    padding: 20px;
    background: #f5f7fa;
    overflow: auto;
    flex: 1;

    .content-wrapper {
      background: #ffffff;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
      min-height: calc(100vh - 148px); // 减去顶部64px和底部60px
      border: 1px solid #ebeef5;
    }
  }

  // 底部页脚
  .main-footer {
    height: 60px;
    background: linear-gradient(90deg, #ffffff 0%, #f8f9fa 100%);
    border-top: 1px solid #e4e7ed;
    display: flex;
    align-items: center;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);

    .footer-content {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 24px;

      .footer-left,
      .footer-right {
        p {
          margin: 0;
          font-size: 14px;
          color: #909399;
          transition: all 0.3s ease;
        }

        &:hover p {
          color: #606266;
        }
      }

      .footer-left {
        display: flex;
        align-items: center;

        p {
          display: flex;
          align-items: center;

          &::before {
            content: '©';
            margin-right: 4px;
          }
        }
      }

      .footer-right {
        p {
          display: flex;
          align-items: center;

          &::before {
            content: '👨‍💻';
            margin-right: 8px;
            font-size: 16px;
          }
        }
      }
    }
  }
}

// 动画效果
@keyframes iconPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes float {
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
  100% {
    transform: translateY(0px);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
  transform: translateX(-10px);
}

// 响应式设计
@media (max-width: 768px) {
  .admin-layout {
    .side-nav {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      z-index: 1000;

      &:not(.collapsed) {
        box-shadow: 4px 0 30px rgba(0, 0, 0, 0.1);
      }
    }

    .main-header {
      padding: 0 16px;

      .header-title {
        .system-title {
          h1 {
            font-size: 18px;
          }

          .title-icon {
            font-size: 24px;
          }
        }
      }

      .header-right {
        .user-dropdown {
          .user-profile {
            min-width: 100px;
            padding: 8px 12px;

            .user-name {
              max-width: 60px;
            }
          }
        }
      }
    }

    .page-content {
      padding: 16px;

      .content-wrapper {
        padding: 16px;
        min-height: calc(100vh - 124px);
      }
    }

    .main-footer {
      .footer-content {
        flex-direction: column;
        gap: 8px;
        padding: 0 16px;
        text-align: center;

        .footer-left,
        .footer-right {
          width: 100%;
          justify-content: center;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .admin-layout {
    .main-header {
      .header-title {
        .system-title {
          h1 {
            font-size: 16px;
          }

          .title-icon {
            font-size: 20px;
          }
        }
      }

      .header-right {
        .user-dropdown {
          .user-profile {
            min-width: 80px;

            .user-name {
              font-size: 12px;
              max-width: 50px;
            }
          }
        }
      }
    }
  }
}
</style>
