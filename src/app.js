let valores = ["A", 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"] 
let simbolos = ["♠", "♥", "♦", "♣"]

let generarCartas = Math.floor(Math.random() * valores.length)
let generarSimbolos = Math.floor(Math.random() * simbolos.length)


let randomSimbolo = simbolos[generarSimbolos]
let randomValor = valores[generarCartas]
document.getElementById("pintaA").innerHTML= randomSimbolo
document.getElementById("pintaB").innerHTML= randomSimbolo
document.getElementById("valor").innerHTML= randomValor

if(randomSimbolo === "♥" || randomSimbolo === "♦" ){
document.getElementById("pintaA").style.color="red"
document.getElementById("pintaB").style.color="red"
document.getElementById("valor").style.color="red"
}
