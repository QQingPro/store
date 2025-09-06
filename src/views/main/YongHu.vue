<template>
    <h3>用户管理</h3>
    <div class="container">
        <div class="data">
            <div class="listbox" v-for="(value, index) in info" :key="index">

                <div class="list">
                    <p class="name">{{ value.name }}</p>
                    <p class="count">{{ value.count }}</p>
                    <p class="ifvip">{{ value.vip }}</p>
                </div>
            </div>
        </div>
        <div class="add">
            <span>添加用户:</span><br>
            姓名: <input type="text" v-model="name">金额: <input type="text" v-model="count"> 身份: <input type="text" v-model="vip">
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
const count = ref('')
const vip = ref('')
const info = reactive([
    {

        'name': '姓名',
        'count': '余额',
        'vip': '会员'
    },
    {

        'name': '张三',
        'count': 1330,
        'vip': '普通会员'
    },
    {

        'name': '张四',
        'count': 31239,
        'vip': '超级会员'
    },
    {

        'name': '张五',
        'count': 13909,
        'vip': '超级会员'
    },
    {

        'name': '张六',
        'count': 1330,
        'vip': '普通会员'
    },
    {

        'name': '张七',
        'count': 433,
        'vip': '普通会员'
    },
    {

        'name': '张八',
        'count': 99,
        'vip': '普通会员'
    }
])
function submit(){
    let i = {'name':name.value,'count':count.value,'vip':vip.value}
    if(i.vip){
        info.push(i)
    }
    name.value = count.value =vip.value =''
    store.setmessage('用户信息')

    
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