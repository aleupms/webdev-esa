/*Criação de funções em javascript */
function digaOla(){
    return "Olá mundo";
}

function saudar(){
    console.log("Olá, aluno! Bem vindo as explicações de funções");
}

saudar();
digaOla();
/* Definimos que a função precisa de dois parâmetros/argumentos: a e b */

function somarDoisNumeros(a,b){

    let resultado = a + b; /* criar uma variável interna para guardar a soma */
    console.log("A soma de "+a+" + "+b+" é: "+resultado);
}

/* Chamamos a função passando valores reais (argumentos) */
somarDoisNumeros(10,5);
somarDoisNumeros(50,50);

/* Função que calcula o dobro de um número e DEVOLVE o valor */
function calcularDobro(numero){
    return numero * 2;
}

/* Guardamos o "retorno" da função dentro de uma nova variável */
let meuNumeroFavorito = 8;
let resultadoFinal = calcularDobro(meuNumeroFavorito);

console.log("O dobro de "+meuNumeroFavorito+" é: "+resultadoFinal);

/* Uma função que espera receber um "nome" para executar */
function saudarUsuario(nome){
    let saudacao = "Olá, "+ nome + " !Seja bem-vindo(a) ao sistema.";
    console.log(saudacao);
}

saudarUsuario("Maria da Silva");

/* Uma função que calcula a nédia e "entrega" o resultado da volta */
function calcularMedia(nota1,nota2){
    let media = (nota1+nota2) / 2;
    return media; /* o return envia o valor para fora da função */
}

let minhaMedia = calcularMedia(8,10);
console.log("A média final do aluno foi de: "+minhaMedia);

function multiplica (a,b){
    return a*b;
}

let multiplicacao = function (a,b) {return a * b};
let multiplicacao1 = (a,b) => a * b;
let res = multiplicacao(4,3);
document.getElementById("demo1").innerHTML = " O produto é: "+res;
console.log(res);