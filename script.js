const canvas = document.querySelector("#myCanvas");
const vascan = document.getElementById("myCanvas");
let windowWidth = window.innerWidth;
let windowHeight = window.innerHeight;
let initialWidth = canvas
console.log(vascan.style.width)
console.log(canvas.style.width)
console.log("hello?")

console.log(vascan.style.width)

addEventListener("resize", (event) => {
    console.log("winduh changed");
    windowWidth = window.innerWidth;
    canvas.width = window.innerWidth;
    canvas.style.width = window.innerWidth;
})

