const nome = 'John Doe';
var nome2 = 'maria silva';

nome2 = 'simas'; 

console.log(nome);
console.log(nome2);
console.log('---------------------');

var nomero1;
var nomero2;
var resultado;
numero1 = 10;
numero2 = 7;
resultado = numero1 + numero2;
console.log(resultado);
console.log('---------------------');

function soma(num1, num2) {
    var resultado;
 resultado = num1 + num2;
 console.log(resultado);
}
function subtracao(num1, num2) {
    
    var resultado;
  
  resultado = num1 - num2;
 console.log(resultado);
}
soma(10, 7);
subtracao(10, 7);


console.log('---------------------');

const prompt = require('prompt-sync')();

function multiplicacao() {
    console.log('bem vindo ao funçao multiplicacao');
    var num1 = prompt('Digite o primeiro numero: ');
    var num2 = prompt('Digite o segundo numero: ');
    var resultado = num1 * num2;
    console.log('O resultado da multiplicação é: ' , resultado);npm

}
multiplicacao();
console.log('---------------------')

console.log('bem vindo ao funçao divisao')
console.log('selecione a operação desejada: ')
console.log('1 - soma')
console.log('2 - subtração')
var opcao = prompt('')

 function soma2() {
    console. log('soma')
 }

 function subtracao2() {
    console.log('subtracao')
 }

  if (opcao == 1) {
    soma2()
} else if (opcao == 2) {
    subtracao2()
 }