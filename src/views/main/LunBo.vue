<template>
  <h3 class="hh3">轮播图管理</h3>
  <div class="container">
    <div class="data">
      <div class="zoreto03">
        <p>第一张图片地址</p>
        <input type="text" v-model="imgsrc[0]">
        <p>第二张图片地址</p>
        <input type="text" v-model="imgsrc[1]"></input>
        <p>第三张图片地址</p>
        <input type="text" v-model="imgsrc[2]"></input>
        <p>第四张图片地址</p>
        <input type="text" v-model="imgsrc[3]"></input>
      </div>
      <div class="zoreto47">
        <p>第五张图片地址</p>
        <input type="text" v-model="imgsrc[4]">
        <p>第六张图片地址</p>
        <input type="text" v-model="imgsrc[5]">
        <p>第七张图片地址</p>
        <input type="text" v-model="imgsrc[6]">
        <p>第八张图片地址</p>
        <input type="text" v-model="imgsrc[7]">
      </div>
      <button class="btn" @click="submit">提交修改</button>
    </div>
  </div>
</template>
<script setup>
import { useCounterStore } from '@/stores/counter';
import { reactive } from 'vue';
const store = useCounterStore();
const imgsrc = reactive([...store.imgsrc]);
function submit(imgsrc){
  store.setimgsrc(imgsrc)
  store.setmessage('轮播图地址')
}
</script>
<style scoped>
.btn{
  position: absolute;
  left: 230px;
  width: 120px;
  top:400px;
}
p{
  font-size: 20px;
  color: azure;
}
.zoreto03{
  width: 300px;
  height: 500px;

  position: absolute;
  left: 0px;
  top: 0px;
}
.zoreto47{
  width: 300px;
  height: 500px;

  position: absolute;
  left: 305px;
  top: 0px;
}
.hh3 {
  color: white;
  font-size: 60px;
}

.data {
  position: absolute;
  left: 50px;
  top: 50px;
}

.container {
  background-color: #3645881e;
  width: 900px;
  height: 600px;
  position: absolute;
  left: 50px;
  border: 2px solid #13222f;
  border-radius: 15px;
}
</style>