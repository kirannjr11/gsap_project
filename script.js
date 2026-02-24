

tl = gsap.timeline()

tl.from(".section1 nav .part1,.section1 nav .part2 h4, .section1 nav .part2 button", {
    y:-30,
    duration:1,
    delay:0,
    opacity:0,
    ease: "slow(0.7,0.7, false)",
    stagger:0.3
},"start")



// ===============section2=========

tl.from(".section2 .left h1,.section2 .left p,.section2 .left button", {
    x:-300,
    opacity:0, 
    duration:1,
    delay:0,
    stagger:0.3
},"start")

tl.from (".section2 .right img", {
    x:300,
    opacity:0,
    delay:0,
    duration:1,
    stagger:0.3
},"start")