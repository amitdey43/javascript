let elem = document.querySelectorAll(".elem")
elem.forEach(function(val,idx){
    val.addEventListener("mousemove",(details)=>{
        val.childNodes[3].style.left= details.x+"px";
        val.childNodes[3].style.top= (details.y-130*idx)+"px";
    })
    val.addEventListener("mouseleave",()=>{
        val.childNodes[3].style.opacity=0;
    })
    val.addEventListener("mouseenter",()=>{
        val.childNodes[3].style.opacity=1;
    })
})
// let img = document.querySelector("#elem1 img")
// elem.addEventListener("mousemove",(details)=>{
//     img.style.left= details.clientX+"px";
//     img.style.top= details.screenY+"px";
//     img.style.opacity=1;
// })
// elem.addEventListener("mouseleave",(details)=>{
//     img.style.opacity=0;
// })
// elem.addEventListener("mouseenter",(details)=>{
//     img.style.opacity=1;
// })