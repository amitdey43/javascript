let image= document.querySelector("img")
let love= document.querySelector(".love")
image.addEventListener("dblclick",function(){
    love.style.transform="scale(1)"
    love.style.opacity=1
    setTimeout(function(){
        love.style.opacity=0
        love.style.transform="scale(0)"
    },1000)
})