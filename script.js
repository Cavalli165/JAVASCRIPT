//➕ Operadores Aritméticos//

//Calculadora Simples//
function calculadora(a, b) {
    console.log("Soma:", a + b);
    console.log("Subtração:", a - b);
    console.log("Multiplicação:", a * b);
    console.log("Divisão:", a / b);
}
calculadora(10, 5);

//Resto da Divisão//
function ehPar(numero) {
    return numero % 2 == 0;
}
console.log(ehPar(122));

//Operadores de Comparação//
function testarIgualdade(a, b) {
    console.log("Igualdade solta (==):", a == b);
    console.log("Igualdade estrita (===):", a === b);
}
testarIgualdade(5, "5");

//Potência//
function potencia(a, b) {
    let pot = a ** b;
    console.log(pot)
}
potencia(15, 7)

//Conversão de Temperatura//
function temperatura(C) {
    let conversao = (C * 9/5) + 32
    console.log(conversao)
}
temperatura(13)

//Média aritmética//
function mediana(a, b, c) {
    let media = (a + b + c)/ 3
    console.log (media.toFixed(2))
}
mediana(10, 6, 16)

//Cálculo de Troco//
function troco(a, b) {
    let areceber = (a - b)
    console.log(areceber)
}
troco(10, 8)

//⚖️ Operadores de Comparação//

//Igual ou diferente?//
function igualoudiferente(a, b) {
    if(a == b) {    
        console.log("igual")
    } else {console.log(diferente)}
}
igualoudiferente(5, "5")

//Maior ou menor?//
function maioroumenor(a, b) {
    if (a > b) {
        console.log("AMaior")
    } else {console.log("BMaior")}
}
maioroumenor(10, 13)

//Aprovado ou reprovado?//
function aprovadooureprovado(a) {
    if (a < 7) {
        console.log("Reprovado")
    } else {console.log("Aprovado")}
}
aprovadooureprovado(7)

//Verificação de idade//
function verificaridade(a) {
    if (a >= 18) {
        console.log("DeMaior")
    } else {console.log("DeMenor")}
}
verificaridade(18)

//Comparação de Strings//
function comparacao(a, b) {
    let comp = a === b;
    console.log(comp);
}
comparacao("pinto", "pinto");

//Faixa de Preço//
function valores(a) {
    if (a >= 10 && a <= 100) {
        console.log("Dentro") 
    } else (console.log("Fora"))
}
valores (5)

//🔗 Operadores Lógicos//

//E lógico//
function positivoEPar(a) {
    if (a > 0 && a % 2 === 0) {
        console.log(true);
    } else {
        console.log(false);
    }
}
positivoEPar(-10); //Verifica se é positivo
positivoEPar(4); //Verifica se é Par

//OU lógico//
function verify(funcao) {
    if (funcao == "admin" || funcao == "root") {
        console.log(true);
    } else {
        console.log(false);
    }
}
verify("qualquercoisa")

//NÃO lógico//
function seila() {
    let logico = false
    alert(!logico)
}
seila()