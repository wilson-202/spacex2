const topCounter = document.querySelector('.topCounter')
const secondTopCounter = document.querySelectorAll('.secondTopCounter')
const Counter2 = document.querySelectorAll('.Counter2')
const topDate = document.querySelector('.topDate')
const Sbar = document.querySelector('.Sbar')
const SbarBtn = document.querySelector('.SbarBtn')
let countDown = null;
let secs =  59
let mins = 14
let hour = 14
function addZero(num){
    if (num < 10){
       return '0' + num
    }else{
        return num
    }
}
function startCountDown (){
    secs--
    if(secs == 0){
        secs = 59;
        mins--;
    if (mins == 0){
        mins = 59;
        hour --;
        if(hour < 0 ){
            clearInterval(countDown);
            return;
        }
    }
}
secondTopCounter.forEach(function(timer) {
        timer.innerText = 'T-' + addZero(hour) + ':' + addZero(mins) + ':' + addZero(secs)
})
    // secondTopCounter.innerText = 'T-' + addZero(hour) + ':' + addZero(mins) + ':' + addZero(secs)
    topCounter.innerText = 'T-' + addZero(hour) + ':' + addZero(mins) + ':' + addZero(secs)
}
startCountDown()
countDown = setInterval(startCountDown, 1000);
// second timer 
let secs2 =  59
let mins2 = 20
let hour2 = 20
let secondCountDown = null
function secondStartCountDown (){
    secs2--
    if(secs2 == 0){
        secs = 59;
        mins2--;
    if (mins2 == 0){
        mins2 = 59;
        hour2 --;
        if(hour2 < 0 ){
            clearInterval(countDown);
            return;
        }
    }
}
Counter2.forEach((time)=> {
        time.innerText = 'T-' + addZero(hour2) + ':' + addZero(mins2) + ':' + addZero(secs2)
})
}
secondStartCountDown()
secondCountDown = setInterval(secondStartCountDown, 1000);
const header = document.getElementById('header')
window.addEventListener('scroll', function( ){
    if(window.scrollY > 150){
        header.classList.add('opacity-0', 'invisible', 'translate-y-0', 'transition-all', 'duration-300')
        if(header.classList.contains('visible')){
             header.classList.remove('opacity-100', 'visible')
        }
    }else{
          header.classList.add('opacity-100', 'visible', '-translate-y-2', 'transition-all', 'duration-300')
          if(header.classList.contains('invisible'))
          header.classList.remove('opacity-0', 'invisible','translate-y-0', 'transition-all', 'duration-300')

    }
})
const Ndate = new Date();
const fDate = Ndate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
})
topDate.innerText = fDate

SbarBtn.addEventListener('click', ()=>{
    if(Sbar.classList.contains('hidden')){
        Sbar.classList.add('block')
        Sbar.classList.remove('hidden')
    }
})

const closeSbar = document.querySelector('.closeSbar')
closeSbar.addEventListener('click', ()=>{
     if(Sbar.classList.contains('block')){
        Sbar.classList.add('hidden')
        Sbar.classList.remove('block')
    }
})
const sbarMore = document.querySelectorAll('.sbarMore')
 const sbarMorechildren = document.querySelectorAll('.sbarMoreChild')

sbarMore.forEach(function(btn, index){
    btn.addEventListener('click', ()=>{
       
        const sbarMoreChild = sbarMorechildren[index]
        if(sbarMoreChild){
             if(sbarMoreChild.classList.contains('hidden')){
        sbarMoreChild.classList.remove('hidden')
        sbarMoreChild.classList.add('flex')
    }else{
         sbarMoreChild.classList.remove('flex')
        sbarMoreChild.classList.add('hidden')
    }
        }
    })
})