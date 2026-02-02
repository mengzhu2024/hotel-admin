
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('../views/Login'),
    meta: {
      title: '欢迎登陆'
    }
  },
  {
    path: '/main',
    name: 'Main',
    component: () => import('../views/Main'),
    meta: {
      title: '主页面'
    },
    children: [
      {
        path: '/User',
        name: 'User',
        component: () => import('../views/User'),
        meta: {
          title: '用户管理'
        }
      },
      {
        path: '/CheckOut',
        name: 'CheckOut',
        component: () => import('../views/CheckOut'),
        meta: {
          title: '退房信息'
        }
      },
      {
        path: '/RoomType',
        name: '客房分类',
        component: () => import('../views/RoomType'),
        meta: {
          title: '客房分类'
        }
      },
      {
        path: '/Employee',
        name: '员工信息管理',
        component: () => import('../views/Employee'),
        meta: {
          title: '员工信息'
        }
      },
      {
        path: '/Room',
        name: '客房管理',
        component: () => import('../views/Room'),
        meta: {
          title: '客房管理'
        }
      },
      {
        path: '/User',
        name: '用户信息管理',
        component: () => import('../views/User'),
        meta: {
          title: '用户信息管理'
        }
      },
      {
        path: '/AdminInfo',
        name: '个人中心',
        component: () => import('../views/AdminInfo'),
        meta: {
          title: '个人中心'
        }
      },
      {
        path: '/Appointment',
        name: '预约管理',
        component: () => import('../views/Appointment'),
        meta: {
          title: '预约管理'
        }
      },
      {
        path: '/Settlement',
        name: '入住管理',
        component: () => import('../views/Settlement'),
        meta: {
          title: '入住管理'
        }
      },
      {
        path: '/ViewRoom',
        name: '客房打扫',
        component: () => import('../views/ViewRoom'),
        meta: {
          title: '客房打扫'
        }
      },
    ]
  },
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router
