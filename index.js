//reaproveitando o código do desafio anterior (classificador de nivel de heroi), estarei utilizando a biblioteca 'readline-sync' 
//para obter a entrada de dados do usuário
const input = require('readline-sync');

//entradas de dados fornecidos pelo usuário, realizando a conversão para Number pois o dado que o usuário irá fornecer está em formato de texto
let playerName = input.question("Digite o nome do seu Jogador: ");
let numVitorias = Number(input.question("Digite a quantidade de Vitórias que seu Jogador possui: "));
let numDerrotas = Number(input.question("Digite a quantidade de Derrotas que seu Jogador possui: "));

//execução das funções para calcular o saldo de vitórias e o rank do jogador
let saldoVitorias = calcularSaldoVitorias(numVitorias, numDerrotas);
let rank = calcularRankJogador(saldoVitorias);


//função para calcular o rank do jogador com base no saldo de vitórias - derrotas
function calcularSaldoVitorias(numVitorias, numDerrotas){
    let saldoVitorias = numVitorias - numDerrotas;
    return saldoVitorias;
}

//função para calcular o rank do jogador utilizando o switch case para o enquadramento de rank
function calcularRankJogador(saldoVitorias){
    let rank = "";
    //switch case para classificação do rank do jogador com base no resultado do saldo de vitórias - derrotas
    switch (true){
        case (saldoVitorias <= 10):
            rank = "Ferro";
        break

        case (saldoVitorias >= 11 && saldoVitorias <= 20):
            rank = "Bronze";
        break

        case (saldoVitorias >= 21 && saldoVitorias <= 50):
            rank = "Prata";
        break

        case (saldoVitorias >= 51 && saldoVitorias <= 80):
            rank = "Ouro";
        break

        case (saldoVitorias >= 81 && saldoVitorias <= 90):
            rank = "Diamante";
        break

        case (saldoVitorias >= 91 && saldoVitorias <= 100):
            rank = "Lendário";
        break

        case (saldoVitorias >= 101):
            rank = "Imortal";
        break

        //valor default para um pequeno tratamento de erro caso o usuário não siga a tabela de ranks disposta no desafio
        default:
            rank = "Este rank não está compreendido dentro dos ranks existentes."
    }
    return rank;
}


//saída de dados com o nome do jogador, o seu saldo de vitórias e seu rank
console.log("O jogador de nome " +  playerName + " tem o saldo de vitórias de " + saldoVitorias + " e está no rank '" + rank + "'!");