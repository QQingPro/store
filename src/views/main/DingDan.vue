<template>
    <h3>订单管理</h3>
    <div class="container">
        <div class="data">
            <div class="listbox" v-for="(value, index) in info" :key="index">

                <div class="list">
                    <p class="name">{{ value.name }}</p>
                    <p class="count">{{ value.pay }}</p>
                    <p class="ifvip">{{ value.count }}</p>
                </div>
            </div>
        </div>
        <div class="add">
            <span>添加用户:</span><br>
            姓名: <input type="text" v-model="name">金额: <input type="text" v-model="pay"> 折扣: <input type="text" v-model="count">
            <br>
            <button @click="submit">添加</button>
        </div>
    </div>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { useCounterStore } from '@/stores/counter';
const store = useCounterStore()
const name = ref('')
const pay = ref('')
const count = ref('')
const info = reactive([
    {

        'name': '姓名',
        'pay': '消费',
        'count': '折扣'
    },
    {

        'name': '张三',
        'pay': 1330,
        'count': 0.9
    },
    {

        'name': '张四',
        'pay': 31239,
        'count': 0.7
    },
    {

        'name': '张五',
        'pay': 13909,
        'count': 0.7
    },
    {

        'name': '张六',
        'pay': 1330,
        'count': 0.9
    },
    {

        'name': '张七',
        'pay': 433,
        'count': 0.9
    },
    {

        'name': '张八',
        'pay': 99,
        'count': 0.9
    }
])
function submit(){
    let i = {'name':name.value,'pay':pay.value,'count':count.value}
    if(i.pay){
        info.push(i)
    }
    name.value = count.value =pay.value =''
    store.setmessage('订单')

    
}
</script>
<style scoped>
input{
    color: #13222f;
}
button {
    border-radius: 20%;
    color: black;
    position: relative;
    left: 30px;
    top: 10px;
}

* {
    color: aliceblue;
}

.add {
    width: 100%;
    height: 80px;

    position: absolute;
    top: 460px;
}

.ifvip {
    left: 500px;
}

.name {
    left: 10px;
}

.count {
    left: 250px;
    top: 3px;
}

p {
    margin: 3px 0px 0px 0px;
    display: inline-flex;
    position: absolute;
}

h3 {
    color: white;
    font-size: 60px;
}

.list {
    width: 100%;
    height: 30px;
    background-color: #3c87c912;
    border-top: 1px solid rgba(255, 255, 255, 0.269);
    position: relative;
}

.data {
    position: absolute;
    left: 0px;
    top: 50px;
    width: 900px;
    height: 400px;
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