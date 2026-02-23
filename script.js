

tl = gsap.timeline()

tl.from(".section1 nav .part1,.section1 nav .part2 h4, .section1 nav .part2 button", {
    y:-30,
    duration:1,
    delay:1,
    opacity:0,
    ease: "slow(0.7,0.7, false)",
    stagger:0.3
})



// ===============section2=========