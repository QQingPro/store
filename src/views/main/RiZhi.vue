<template>
    <h3>操作日志</h3>
    <div class="container">
        <div class="data">
            <p class="wrap-text">{{ store.message }}</p>
        </div>
    </div>
</template>
<script setup>
import { useCounterStore } from '@/stores/counter'; 
const store = useCounterStore();
</script>
<style scoped>
.wrap-text {
    white-space: pre-wrap; 
    color: aliceblue;
  }
.data{
    position: absolute;
    left: 50px;
    top: 50px;
}
.container{
    background-color: #3645881e;
    width: 900px;
    height: 600px;
    position: absolute;
    left: 50px;
    border: 2px solid  #13222f;
    border-radius: 15px;
}
h3{
    color: white;
    font-size: 60px;
}
</style>