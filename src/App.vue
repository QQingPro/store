<template>
  <!-- <div class="common-layout">
    <el-container>
      <el-aside  class="aside">
        
      </el-aside>
      <el-container>
        <el-header class="header">

          
        </el-header>
        <el-main class="main">
          
        </el-main>
      </el-container>
    </el-container>
  </div> -->
  <div class="contain">
    <div class="side">
      <Side />
    </div>
    <div class="header">
      <button class="but" @click="help"><i class="iconfont1">&#xe60c;</i></button>
      <p class="welcome">欢迎使用运营管理平台!</p>
      <button class="back" @click="back"><i class="iconfont2">&#xe622;</i>退出系统</button>
    </div>
    <div class="main">
      <RouterView />
    </div>
  </div>
</template>



<style scoped>
.welcome {
  position: absolute;
  top: 15px;
  left: 1100px;
  font-size: 25px;
  color: white;
  margin-top: 0px;
}

.back {
  background-color: #13182F;
  height: 40px;
  display: flex;
  align-items: center;
  position: absolute;
  left: 1450px;
  top: 15px;
  color: white;
  padding: 0px;
  border: #13182F;
  border-radius: 10px;
}

.but {
  background-color: #484D62;
  border-radius: 6px;
  position: absolute;
  left: 50px;
  top: 20px;

}

.iconfont1 {
  font-family: "iconfont" !important;
  font-size: 30px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -webkit-text-stroke-width: 0.2px;
  -moz-osx-font-smoothing: grayscale;
  margin-left: 0px;
  color: white;
}

.iconfont2 {
  font-family: "iconfont" !important;
  font-size: 30px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -webkit-text-stroke-width: 0.2px;
  -moz-osx-font-smoothing: grayscale;
  margin-left: 0px;
  color: white;
}

@font-face {
  font-family: 'iconfont';
  /* Project id 5013762 */
  src: url('//at.alicdn.com/t/c/font_5013762_qq3h9humbd.woff2?t=1756975930956') format('woff2'),
    url('//at.alicdn.com/t/c/font_5013762_qq3h9humbd.woff?t=1756975930956') format('woff'),
    url('//at.alicdn.com/t/c/font_5013762_qq3h9humbd.ttf?t=1756975930956') format('truetype');
}

.contain {
  position: absolute;
  top: 0px;
  right: 0px;
  bottom: 0px;
  left: 0px;
  float: left;
  margin: 0px;
  border: 0px;
  padding: 0px;
  display: inline-flex;
}

.side {
  width: 270px;
  height: 100%;
  background-color: #2D324A;
  position: absolute;
  top: 0%;
  left: 0%;
  min-width: 250px;
}

.main {
  background-color: #13182F;
  height: 1500px;
  width: 3000px;
  margin: 0px;
  border: 0px;
  padding: 0px;
  position: absolute;
  left: 270px;
  top: 60px;
  min-width: 890px;
  overflow: hidden;
}

.header {
  background-color: #13182F;
  align-items: center;
  width: 3000px;
  height: 60px;
  margin: 0px;
  border: 0px;
  padding: 0px;
  position: absolute;
  top: 0%;
  left: 270px;
  display: flex;
  align-items: center;
}
</style>
<script setup>
import Side from './views/Side.vue';
import { RouterView, RouterLink } from 'vue-router';
import { Expand } from '@element-plus/icons-vue'
import { useCalcInputWidth } from 'element-plus';
function back(){
  alert('用户已退出')
}
function help(){
  alert('If you need help ,please call 13288888888')
}


</script>