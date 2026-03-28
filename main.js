// let button = document.querySelector('.btn')

// function alertHello() {
//     alert('Hello Nodi')
// }

// button.addEventListener('click' , alertHello)


// // \//////////////////

// const title = document.getElementById("title")
// const btn = document.getElementById("btn")

// btn.addEventListener("click" , () => {
// title.textContent = "Hello mirzohid koti boq"
// });

// // //////////////////////////////////////////

// const input = document.getElementById("name")
// const result = document.getElementById("result")

// input.addEventListener("input" , () => {
//     result.textContent = input.value;
// })


let input = document.querySelector("input")
let sendBtn = document.querySelector("#sendBtn")
let son = document.querySelector(".son")
let increment = document.querySelector("#increment")
let decrement = document.querySelector('#decrement')
let count = 0

sendBtn.addEventListener("click", () => {
    count = input.value
    son.textContent = count

})
increment.addEventListener('click', () => {
    count++
    son.textContent = count
})

decrement.addEventListener("click", () => {
    count--
    son.textContent = count
})




console.log(count)

