<template>
    <div class="up1">

        <p class="upp" style="color: aquamarine;"> 
            本月
        </p>
        <div class="line"></div>
        <div class="icon ic1"><i class="iconfont1 ">&#xe605;</i></div>
        <div class="icon ic2"><i class="iconfont2 ">&#xe6e0;</i></div>
        <div class="text text1">
            <p class="pp p1">油品销量</p>
            <span class="spansize">{{ store.num[0] }}</span><span class="spansize2">升</span>
            <p class="pp p2">周同比<span class="pp" style="color: red; font-size: 20px;">&nbsp;&nbsp;&nbsp;+8%</span></p>
            <br>

            <p class="pp p3">油品销售额</p>
            <span class="spansize2">￥<span class="spansize">{{store.value[0]}}</span>元</span>
        </div>

    </div>
    <div class="up2">

        <p class="upp">
            全部
        </p>
        <div class="line" style="background-color: #FF944D;"></div>
        <div class="icon ic1" style="background-color: #ff944d7c; border: #FB7F2C solid 3px;"><i class="iconfont1 " style="color: #FF944D;">&#xe605;</i></div>
        <div class="icon ic2" style="background-color: #ff944d7c; border: #FB7F2C solid 3px;"><i class="iconfont2 " style="color: #FF944D;">&#xe6e0;</i></div>
        <div class="text text1">
            <p class="pp p1">油品总销量</p>
            <span class="spansize">{{ store.num[1] }}</span><span class="spansize2">升</span>
            <p class="pp p2">周同比<span class="pp" style="color: green; font-size: 20px;">&nbsp;&nbsp;&nbsp;-10%</span></p>

            <br>

            <p class="pp p3">油品销售额</p>
            <span class="spansize2">￥<span class="spansize">{{store.value[1]}}</span>元</span>
        </div>

    </div>


</template>
<script setup>
    import { useCounterStore } from '@/stores/counter';
    const store = useCounterStore();
</script>
<style scoped>
.p2{
    margin-top: 0px;
}
.spansize {
    font-size: 30px;
    color: white;

}

.spansize2 {
    font-size: 30px;
    color: white;
}

.pp {
    color: rgb(197, 197, 197);
    font-size: 20px;
    margin: 0px;

}

.text {
    width: 60%;
    height: 30%;
    position: absolute;

}

.text1 {
    left: 25%;
    top: 18%;
}

.icon {
    width: 80px;
    height: 80px;
    border: #6d63f652 solid 3px;


    display: flex;
    justify-items: center;
    align-items: center;
    border-radius: 25%;
    background-color: #6d63f61c;
}

.ic1 {
    position: absolute;
    left: 5%;
    top: 20%;
}

.ic2 {
    position: absolute;
    left: 5%;
    top: 67%;
}

.iconfont1 {
    font-family: "iconfont" !important;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    -webkit-text-stroke-width: 0.2px;
    -moz-osx-font-smoothing: grayscale;
    margin-left: 5px;
    font-size: 70px;
    color: #6D63F6;
}

.iconfont2 {
    font-family: "iconfont" !important;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    -webkit-text-stroke-width: 0.2px;
    -moz-osx-font-smoothing: grayscale;
    margin-left: 10px;
    font-size: 50px;
    color: #6D63F6;
}

@font-face {
    font-family: 'iconfont';
    /* Project id 5014326 */
    src: url('//at.alicdn.com/t/c/font_5014326_vhz09g2sylr.woff2?t=1756992866281') format('woff2'),
        url('//at.alicdn.com/t/c/font_5014326_vhz09g2sylr.woff?t=1756992866281') format('woff'),
        url('//at.alicdn.com/t/c/font_5014326_vhz09g2sylr.ttf?t=1756992866281') format('truetype');
}

.up1 {
    height: 40%;
    width: 100%;
    position: absolute;

}

.up2 {
    height: 40%;
    width: 100%;
    position: absolute;

    top: 48%;
}

.upp {
    font-size: 25px;
    display: inline-block;
    position: absolute;
    top: 0%;
    left: 5%;
    color: white;
    margin: 0px;
}

.line {
    height: 3px;
    width: 70%;
    position: absolute;
    background-color: #6D63F6;
    display: inline-block;
    margin-left: 5%;
    left: 12%;
    top: 5%;
}
</style>