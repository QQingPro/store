import { ref, computed, reactive } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const num = reactive([15101.60,153469.91])
  const value = reactive([109669.91,175843.68])
  const message = ref('')
  const imgsrc = reactive(['../../../public/chart1.png','../../../public/chart2.png','../../../public/chart1.png','../../../public/chart2.png','../../../public/chart2.png','../../../public/chart2.png','../../../public/chart2.png','../../../public/chart2.png'])
  const doubleCount = computed(() => count.value * 2)
  function setmessage(info){
    message.value = message.value + `发生了一次${info}修改\n `
  }
  function increment() {
    count.value++
  }
  function setnum(numm){
    num[0] = numm[0];
    num[1] = numm[1]
  }
  function setvalue(vvalue){
    value[0] = vvalue[0];
    value[1] = vvalue[1]
  }
  function setimgsrc(src){
    for(let i =0;i<src.lenth;i++){
      imgsrc[i] = src[i];
    }
  }
  return { count,value,num,message, doubleCount ,imgsrc,setnum,setvalue, increment, setmessage, setimgsrc}
})
