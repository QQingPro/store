<template>
     <h3>参数管理</h3>
     <div class="container">
        <div class="data">
            <p>油品销量(升)</p><input type="text" v-model="num[0]">
        <p>油品销售额(￥)</p><input type="text" v-model="value[0]"><br>
        <p>油品总销量(升)</p><input type="text" v-model="num[1]"><br>
        <p>油品总销售额(￥)</p><input type="text" v-model="value[1]">
        <br><br>
        <button @click="submit">提交修改</button>
        </div>
     </div>
</template>
<script setup>
    import { useCounterStore } from '@/stores/counter';
    import { reactive, ref } from 'vue';
    const store = useCounterStore()
    const num = reactive([...store.num])
    const value = reactive([...store.value])        
    const i= ref(1)
    function submit(){

        store.setnum(num);
        store.setvalue(value);
        store.setmessage('参数');
        console.log(store.message);


    }

</script>
<style scoped>
p{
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