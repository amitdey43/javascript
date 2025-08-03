let body = document.querySelector("body")
let rect = document.querySelector(".box")
body.addEventListener("mousemove",(details)=>{
    let bodysize= body.getBoundingClientRect();
    let atkabo = gsap.utils.mapRange(0,bodysize.width/2,bodysize.width/6,0,details.clientX);
    rect.style.left= (details.x+atkabo)+"px"
})