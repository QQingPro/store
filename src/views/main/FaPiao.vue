<template>
    <h3>发票管理</h3>
    <div class="container">
        <div class="data">
            <p>姓名: </p><input type="text" v-model="name"> <br>
            <p>订单号: </p><input type="text" v-model="num"><br>
            <button @click="submit">开发票</button>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';

    const name = ref('')
    const num = ref('')
    function submit(){
    if(num.value){
        alert(`${name.value}先生,您订单号为${num.value}的发票已开具`)
        num.value = name.value = ''
    }
    }
</script>
<style scoped>
button{
    margin-top: 30px;
}
p{
    font-size: 20px;
    color: aliceblue;
}
h3{
    color: white;
    font-size: 60px;
}
.data {
  position: absolute;
  left: 50px;
  top: 50px;
  width: 600px;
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