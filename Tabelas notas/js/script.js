// mensagem de alerta
// alert("Ola Mundo")

// let = criação de variável
// let msg = 'Olá mundo 2.0'

// Console.log = mensagem no console demonstrativo
// Console.log(msg)

// Prompt = uma forma de interação com o usuário. NÂO tem interação gráfica
// let nome = prompt('Olá diga o seu nome')

// console.log('Seja bem vindo ' + nome)

// DOM (Data Object Model)
//  ---> todo o conteúdo da página web está armazenado no DOM
//  ---> é organizado de forma hierárquica

// Seletores
/* 
    .corpo
    #myBody
    list corpo = document.querySelector('body')
    list corpo = document.querySelector('.corpo')
    list corpo = document.querySelector('#myBody')

    seleciona pela tag | classe | id (css)

    list corpo = document.querySelectById('myBody')
    list corpo = document.querySelectByClass('corpo')
*/

/*
let body = document.querySelector('body')
console.log(body)
let titulo = document.querySelector('.titulo')
let texto = document.querySelector('#texto')
*/
//titulo.textContent = 'MINHA PRIMEIRA AULA COM JS'

//texto.textContent = 'Entrada e saída de dados com JS'

import {calcularMedia, definirStatus} from './opc.js'

let linhas = document.querySelectorAll("tbody tr")

for (let i = 0; i < linhas.length; i++) {

    let linha = linhas[i]

    let nota1 = Number(linha.querySelector(".nota_1").textContent)
    let nota2 = Number(linha.querySelector(".nota_2").textContent)
    let nota3 = Number(linha.querySelector(".nota_3").textContent)

    let media = calcularMedia(nota1, nota2, nota3)

    linha.querySelector(".media").textContent = media.toFixed(2)

    definirStatus(media, linha)
}