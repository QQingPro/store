<template>
    <div style="position: relative; width: 100%;height: 100%;">
        <van-swipe class="my-swipe chart" :autoplay="3000" indicator-color="white">
            <van-swipe-item ><img :src="imgsrc[4]" ></van-swipe-item>
            <van-swipe-item ><img :src="imgsrc[5]" ></van-swipe-item> 
            <van-swipe-item ><img :src="imgsrc[6]" ></van-swipe-item> 
            <van-swipe-item ><img :src="imgsrc[7]" ></van-swipe-item>
            <template #indicator="{ active, total }">
                <div class="custom-indicator">{{ active + 1 }}/{{ total }}</div>
            </template>
        </van-swipe>
    </div>

</template>
<script setup>
import { reactive, ref } from 'vue';
import { useCounterStore } from '@/stores/counter';
const store = useCounterStore();

const imgsrc = reactive([...store.imgsrc])
</script>
<style scoped>
.chart {
    width: 900px;
    height: 370px;
    position: absolute;
    top: 5%;
    left: 5%;

}
img{
width:  900px;
height: 370px;
}
.my-swipe .van-swipe-item {
    color: #fff;
    font-size: 20px;
    line-height: 150px;
    text-align: center;
    background-color: #39a9ed;
}


.custom-indicator {
    position: absolute;
    right: 5px;
    bottom: 5px;
    padding: 2px 5px;
    font-size: 12px;
    background: rgba(0, 0, 0, 0.1);
}
</style>