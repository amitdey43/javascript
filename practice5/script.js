let lawra = gsap.timeline()


lawra.from(".box",{
    x:1200,
    duration:1,
    
})
lawra.from(".name",{
    opacity:0,
    y:50,
    duration:1,
    stagger:0.2
})
gsap.from(".box2",{
    x:300,
    duration:3,
    rotate:360,
    borderRadius:"50%",
    scrollTrigger:{
        trigger:".box2",
        scroller:"body",
        
        start:"top 20%",
        scrub:2,
        pin:true
    }
    
})
gsap.to(".page3 h1",{
    transform:"translateX(-150%)",
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        
        scrub:2,
        pin:true,
    
        
    }
})