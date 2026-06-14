
let htmlTime = document.getElementById("timee")

setInterval(()=>{
    let time = new Date()
    htmlTime.innerHTML = time.toLocaleTimeString()
})


let stopWatch = document.getElementById("stopWatch");
let startBtn = document.getElementById('start')
let stopBtn = document.getElementById('stop')
let resetBtn = document.getElementById('reset')

let ms = 0;
let sec = 0;
let min = 0;
let hr = 0;

let interval = null;

function startTime (){
    ms++;
    if (ms === 100){
        ms = 0;
        sec++
    }
    if (sec === 60){
        sec = 0;
        min++ ;
    }
    if (min === 60){
        min = 0 ;
        hr++
    }
    stopWatch.innerHTML =
    String(hr).padStart(2,"0") + ' : ' +
    String(min).padStart(2,"0") + ' : ' +
    String(sec).padStart(2,'0') + ' : ' +
    String(ms).padStart(2, "0")
}
startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

function start(){
    if (interval) return;
    interval = setInterval(startTime,10);
}
function stop (){
    clearInterval(interval);
    interval = null;
}
function reset ( ){
    clearInterval(interval);
    interval = null;
    ms = 0;
    sec = 0;
    min = 0;
    hr = 0;
    stopWatch.innerHTML = '00 : 00 : 00 : 00'
}