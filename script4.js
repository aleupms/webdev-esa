//Criando uma nova data no momento atual
const dataAtual = new Date();

//Exibe a data completa no console
console.log(dataAtual);

//Pegando apenas o dia do mês
console.log(dataAtual.getDate());

//Pegando apenas o mês
console.log(dataAtual.getMonth()+1);

//Pegando o ano completo
console.log(dataAtual.getFullYear());

const dataFormatada = dataAtual.getDate()+"/"+(dataAtual.getMonth()+1)+"/"+dataAtual.getFullYear();
console.log("Data formatada: "+dataFormatada);

const numeros = [1,2,3];

//Criando uma cópia usando spread
const copia = [...numeros];
console.log("Original: ",numeros);
console.log("Cópia: ",copia);

const lista1 = [1,2];
const lista2 = [3,4];

//Usando os arrays com spread
const listaCompleta = [...lista1,...lista2];

//Exibindo os arrays com spread
console.log(listaCompleta);

const nomes = ["Ana","Carlos"];

//Adicionando um novo nome usando o spread
const novosNomes = [...nomes,"Mariana"];
console.log(novosNomes);

let cores = ["azul","rosa","verde","vermelho"];
cores.push("preto");
console.log(cores);

cores.pop();
console.log(cores);

let numeros2 = [1,2,3,4];
numeros2.forEach(numero1 => {
    console.log(numero1);
});

let dobrados = numeros2.map(numero => numero * 2);
console.log(dobrados);

let numeros3 = [1,2,3,4,5,10,20,30,40,50];
let maioresQueDez = numeros3.filter(num => num>10);
console.log(maioresQueDez);

let numero11=10,numero22=0;

/*Executa as 4 operações Matemáticas */
console.log(`Soma: ${somar(numero11,numero22)}`);
console.log(`Subtração: ${subtrair(numero11,numero22)}`);
console.log(`Multiplicação: ${multiplicar(numero11,numero22)}`);

const divisao = dividir(numero11,numero22);

/*Valida o resultado da divisão */
if(divisao === Infinity)
    console.log("Não existe divisão por zero");
else
    console.log(`Divisão: ${divisao}`);

/* Funções de Cálculo */
function somar(numero11,numero22){
    return numero11+numero22;
}
function subtrair(numero11,numero22){
    return numero11-numero22;
}
function multiplicar(numero11,numero22){
    return numero11*numero22;
}
function dividir(numero11,numero22){
    return numero11/numero22;
}

try {
    //Tentar converter um número em letras maiúsculas
    const resultado = converte(123);
    console.log(resultado);
} catch(error){
    //Captura o erro e informa o usuário
    console.log("Não é possível converter para letras maiúsculas");
}
//Função para formatar uma string com todas as letras em maiúsculo
function converte (conteudo){
    return conteudo.toUpperCase();
}
