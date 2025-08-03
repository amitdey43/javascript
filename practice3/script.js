let body= document.querySelector("body")
let gol= document.querySelector(".gol")
body.addEventListener("mousemove",function(details){
    gol.style.left = details.clientX+"px"
    gol.style.top = details.screenY+"px"
})
body.addEventListener("mouseleave",function(details){
    gol.style.opacity = 0
    
})
body.addEventListener("mouseenter",function(details){
    gol.style.opacity = 1
    
})