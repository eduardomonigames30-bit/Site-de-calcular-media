console.log('Yayyyyyy Luís aura + ego');    

//dados primitivos

let nome = "luís";
console.log("O GOAT É: " + nome);

//Numeros

let idade = 35;
console.log('tenho: ' + idade + "anos");
console.log("tenho " + idade * 2 + " anos")

//booleanos

let maioridade = idade <= 18;
console.log("18 anos ou mais " + maioridade)

//null e undefined

let testenull = null;
let testeundefined;

console.log(testenull);
console.log(testeundefined);
console.log(testeundefined - 2);
console.log(testenull * 2);

//conversão

console.log(6 + 7);
console.log("6" - 7);
console.log("6" / 7);
console.log("6" * 7);
//adição em string não é convertido pra numero

//conversão explicita

let numero = 1;
let numeroString = String(numero);
let string = "67";
let stringNumero = Number(string)

console.log(typeof numero, numero);
console.log(typeof numeroString, numeroString);

//condição

if (testenull != null)
    console.log('Não é nulo');
else
    console.log("é nulo")

//para uma linha de instrução não é necessário {}

if (idade) {
    console.log("Idade existe e foi definida");
}
else{
    console.log("Idade não definida");
}

if(testeundefined){
    console.log("Undefined tem valor");
}
else if(testenull){
    console.log("null tem valor");
}
else{
    console.log("pacotou no else");
}

//declaração de variaveis:

//let - variavel alteravel ao longo do tempo

//const - não variavel (constante)
const pi = 3.14;
console.log(pi);

//var - escopo global e pode ser alterado
if (pi === 3.14){
    var teste2 = 'ola'; 
}
console.log(teste2);

//operadores:

let contador = 0;
contador++;
contador++;
console.log(contador); 


//for e while VAMOOOOO

for (let i = 0; i <= 10; i++) {
    console.log('Printando: ' + i);
}

let cont = 3;
while (cont >= 0){
    console.log('contador: ' + cont);
    cont--;
}

//funções

function verificarParouImpar(num){
    if(num % 2 == 0)
        console.log("é par");
    else
        console.log("é impar");
}

verificarParouImpar(2);
verificarParouImpar(3);
verificarParouImpar(4);
verificarParouImpar(5);

function multiplicaPorDois(valor){
    return valor * 2;
}

let teste4 = multiplicaPorDois(2);
console.log(teste4);

//arrays que porra é essa?

let idades = [18, 24, 67, 4];

for (let i = 0; i < idades.length; i++){
    console.log('idade na posição' + i + ': ' + idades[i]);
}

//document object model

function botaoclicado(){
    const a = 5, b =3;
    const resultado = a+ b;

    window.location.href = "index2.html";
}
