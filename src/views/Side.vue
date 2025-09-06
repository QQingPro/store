<template>
    <div class="container">
        <img src="../../public/yltx.png" alt="油联天下" class="yltx">
        <p class="name">卿Pro</p>
        <div class="route">
            <div class="shouye"><router-link to="/">

                    <p class="mainp"><i class="iconfont">&#xe603;</i> 首页</p>

                </router-link> </div>
            <div class="manager">
                <div class="xitong">

                        <p class="mainp"><i class="iconfont">&#xe9c1;</i> 系统管理</p>

                    </div>
                <ul >
                    <li>
                        <RouterLink to="/lunbo"><p>轮播图管理</p></RouterLink>
                    </li>
                    <li>
                        <RouterLink to="/rizhi"><p>操作日志</p></RouterLink>
                    </li>
                    <li>
                        <RouterLink to="/canshu"><p>参数管理</p></RouterLink>
                    </li>
                </ul>
            </div>
            <div>
                <div class="manage">
                    <router-link to="/yonghu">
                        <p class="mainp"><i class="iconfont">&#xe6bf;</i> 用户管理</p>
                    </router-link>
                </div>
                <div class="manage">
                    <router-link to="/youzhan">
                        <p class="mainp"><i class="iconfont">&#xe6b9;</i> 油站管理</p>
                    </router-link>
                </div>
                <div class="manage">
                    <router-link to="/dingdan">
                        <p class="mainp"><i class="iconfont">&#xe6e4;</i> 订单管理</p>
                    </router-link>
                </div>
                <div class="manage">
                    <router-link to="/fapiao">
                        <p class="mainp"><i class="iconfont">&#xe61d;</i> 发票管理</p>
                    </router-link>
                </div>

            </div>

        </div>

    </div>

</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router';



</script>
<style scoped>

/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
@font-face {
  font-family: 'iconfont';  /* Project id 5013757 */
  src: url('//at.alicdn.com/t/c/font_5013757_8emcqo2y6wr.woff2?t=1756960968614') format('woff2'),
       url('//at.alicdn.com/t/c/font_5013757_8emcqo2y6wr.woff?t=1756960968614') format('woff'),
       url('//at.alicdn.com/t/c/font_5013757_8emcqo2y6wr.ttf?t=1756960968614') format('truetype');
}
.iconfont{
    font-family:"iconfont" !important;
    font-size:30px;font-style:normal;
    -webkit-font-smoothing: antialiased;
    -webkit-text-stroke-width: 0.2px;
    -moz-osx-font-smoothing: grayscale;
    margin-left: 10px;
}
li p{
    padding-bottom: 10px;
}
.block {
    display: block;
}

.none {
    display: none;
}

.route {
    width: 280px;

}

.manager {
    width: 200px;
    background-color: #22273B;
    border-radius: 15px;
    margin-left: 10px;
    height: auto;
    position: relative;
    left: 30px;

}

.shouye {
    position: relative;
    left: 40px;
    width: 200px;
    height: 50px;
    background-color: #22273B;
    border-radius: 15px;
}

.xitong {
    position: relative;
    top: 5px;
    width: 200px;
    background-color: #5145FF;
    border-radius: 15px;
    position: relative;

    height: 50px;
    
    
}

.manage {
    position: relative;
    left: 40px;
    width: 400px;
}

li {
    position: relative;
    left: 30px;
}

.mainp {

    margin-top: 25px;
    padding-top: 5px;
    font-size: 25px;
    color: white;
}

.route {
    background-color: #2B324B;
    width: 11%;
    height: 800px;
    display: flexbox;
    float: left;

}

.container {
    height: 100%;
    width: 100%;
    background-color: #2B324B;
    overflow: hidden; 
    align-items: center;
    display: flexbox;
    position: absolute;
    margin-left: 0px;

}

.yltx {
    width: 200px;
    margin: 50px 0px 0px 30px;


}

.name {
    font-size: 30px;
    color: aliceblue;
    text-align: center;
    margin-top: 0px;
    display: flexbox;

}

a {
    text-decoration: none;
}

p {
    color: rgb(184, 184, 184);

}
p:hover{
    cursor: default;
}
</style>