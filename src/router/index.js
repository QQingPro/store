import { createRouter, createWebHistory } from 'vue-router'
import Shouye from '@/views/main/Shouye.vue'
import Xtmanager from '../views/main/Xtmanager.vue'
import YongHu from '../views/main/YongHu.vue'
import Youzhan from '../views/main/YouZhan.vue'
import DingDan from '../views/main/DingDan.vue'
import FaPiao from '../views/main/FaPiao.vue'
import LunBo from '../views/main/LunBo.vue'
import RiZhi from '../views/main/RiZhi.vue'
import CanShu from '../views/main/CanShu.vue'
import Today from '@/views/data/Today.vue'
import Yesterday from '@/views/data/Yesterday.vue'
import ThisMonth from '@/views/data/ThisMonth.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      redirect:'home'
    },
    {
      path: '/home',
      component: Shouye,
      children:[
        {
          path:'/home',
          redirect:'/today'
        },
        {
          path:'/today',
          component:Today
        },
        {
          path:'/yesterday',
          component:Yesterday
        },
        {
          path:'/thismonth',
          component:ThisMonth
        }
      ]
    },
    
    {
      path: '/yonghu',
      component: YongHu
    },
    {
      path: '/youzhan',
      component: Youzhan
    },
    {
      path: '/dingdan',
      component: DingDan
    },
    {
      path: '/fapiao',
      component: FaPiao
    },
    {
      path: '/lunbo',
      component: LunBo
    },
    {
      path: '/rizhi',
      component: RiZhi
    },
    {
      path: '/canshu',
      component: CanShu
    }
  ],
})

export default router
