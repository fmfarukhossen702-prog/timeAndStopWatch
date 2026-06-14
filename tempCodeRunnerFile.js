let stop = setInterval(()=>{
    console.log("hello world");
},1000)
let sstop = ()=>{
    clearInterval(stop)
}
sstop()