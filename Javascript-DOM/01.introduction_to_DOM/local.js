let obj = {name:"sumit",age:"26"}

localStorage.setItem("obj",JSON.stringify(obj))
let a = JSON.parse(localStorage.getItem("obj"))
console.log(a.name)
let b = localStorage.getItem("obj")
console.log(b.name)

