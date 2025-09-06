<template>
    <h3>油站管理</h3>
    <div class="container">
        <div class="data">
            <h2>油量剩余:{{ (Math.random()*1000).toFixed(2) }}吨</h2>
        </div>
    </div>
</template>
<script>
</script>
<style scoped>
h2{
    color: white;
    font-size: 30px;
}
h3{
    color: white;
    font-size: 60px;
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
</style>