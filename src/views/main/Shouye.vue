<template>
    <div class="num">
        <p class='sale'>销量数据</p>
        <div class="custom-style">
            <el-segmented v-model="value" :options="options" />
        </div>

        <div class="data">
            <router-view/>
        </div>


    </div>
    <div class="chart1">
        <Chart1/>
    </div>
    <div class="chart2">
        <Chart2/>
    </div>
</template>
<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Chart1 from '../chart/Chart1.vue'
import Chart2 from '../chart/Chart2.vue'

const value = ref('今日')
const router = useRouter()
const options = ['今日', '昨日','本月']
watch(value,async(newvalue,oldvalue)=>{
    if(value.value == '今日'){
        router.push('/today')
    }else if(value.value == '昨日'){
        router.push('/yesterday')
    }else{
        router.push('/thismonth')
    }
})
</script>
<style scoped>
.sale{
    position: absolute;
    font-size: 30px;
    color: aliceblue;
    top: 0%;
    left: 5%;
}
.data{
    width: 100%;
    height: 80%;

    position: absolute;
    bottom: 5%;
    left: 0%;
}
.el-segmented {
  --el-segmented-item-selected-color: var(--el-text-color-primary);
  --el-segmented-item-selected-bg-color: #5145FF;
  --el-border-radius-base: 16px;
  font-size: 30px;
  color: white;
  background-color: #22273C;
}
.custom-style {
    position: absolute;
    right: 3%;
    top:3.85%;
    
    
}
.num {
    position: relative;
    width: 500px;
    height: 850px;
    background-color: #22273C;
    border-radius: 15px;
    border: 1px solid #000000;
    transition:
        transform 1.5s ease box-shadow 1.5s ease;
    margin-left: 10px;
    margin-top: 10px;
    position: absolute;
    left: 8px;
    top: 8px;
}

.num:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12)
}

.chart1 {
    width: 1000px;
    height: 420px;
    background-color: #22273C;
    border-radius: 15px;
    border: 1px solid #000000;
    margin-left: 10px;
    transition:
    transform 1.5s ease box-shadow 1.5s ease;
    margin-top: 10px;
    position: absolute;
    left: 520px;
    top: 9px;
    
}

.chart1:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12)
}

.chart2 {
    width: 1000px;
    height: 420px;
    background-color: #22273C;
    border-radius: 15px;
    border: 1px solid #000000;
    margin-left: 10px;
    transition:
    transform 1.5s ease box-shadow 1.5s ease;
    margin-top: 10px;
    position: absolute;
    left: 520px;
    top: 438px;
    
}

.chart2:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12)
}
</style>
