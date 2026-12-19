localStorage.setItem("demoNumber", 25);
localStorage.setItem("demoBoolean", true);

const num = Number(localStorage.getItem("demoNumber"));
const flag = localStorage.getItem("demoBoolean") === "true";

console.log(num, typeof num);
console.log(flag, typeof flag);