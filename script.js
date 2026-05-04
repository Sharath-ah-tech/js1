// const p = document.createElement('p');
// p.textContent="Hello"
// document.body.appendChild(p)

// const pi = document.createElement('p')
// document.body.appendChild(pi)
// function btn(){
//     alert("Alert Message is Displayed")
//     pi.innerHTML="How Are You!"
// }

// document.querySelector(".heading").textContent="I'm Sharath"

// const ele = document.querySelectorAll(".list");
// for (let i = 0; i < ele.length; i++) {
//     ele[i].textContent = i+1;
// }

// var li = document.querySelector(".list");
// li.innerHTML="<b>Sai</b>"

// console.log(document.body.childNodes)
// function button(){
//     const d = document.getElementById("password").value 
//     var alpha=/[a-zA-Z]/.test(d)
//     if (d.length<4){
//         alert("Length is not sufficient")
//     }
//     else if(d.length>12){
//         alert("Length is too long")
//     }
//     else if(!alpha){
//         alert("Alphabets Required")
//     }
//     else{
//         alert("Password Created!")
//     }
// }

document.getElementById("butn").addEventListener("click", () => {
    console.log("button clicked");
});

const mouse = document.getElementById("mouse")
document.addEventListener("mouseover", (e) => {
    mouse.textContent = `X = ${e.clientX}, Y = ${e.clientY}`
})
let count = 0
document.getElementById("inc").addEventListener("click", () => {
    count++;
    update()
})
document.getElementById("dec").addEventListener("click", () => {
    count--;
    update()
})
document.getElementById("res").addEventListener("click", () => {
    count = 0;
    update()
})
function update() {
    document.getElementById("cal").textContent = count
}

document.addEventListener("keydown", (e) => {
    const el = document.getElementById("keyboard");

    switch (e.key) {
        case "ArrowUp":
            el.textContent = "Up arrow";
            break;
        case "ArrowDown":
            el.textContent = "Down arrow";
            break;
        case "ArrowLeft":
            el.textContent = "Left arrow";
            break;
        case "ArrowRight":
            el.textContent = "Right arrow";
            break;
    }
});

document.addEventListener("dblclick",()=>{
    document.body.style.backgroundColor = "lightblue";
})