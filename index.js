let resultado = rank(25, 12);

function rank(vitorias, derrotas) {
    let saldo = vitorias - derrotas;

    let playerRank = " "

if (vitorias < 10) {
    playerRank = "Ferro";
    return { saldo, playerRank };
} else if (vitorias >= 11 && vitorias <= 20) {
    playerRank = "Bronze";
    return { saldo, playerRank };
} else if (vitorias >= 21 && vitorias <= 50) {
    playerRank = "Prata";
    return { saldo, playerRank };
} else if (vitorias >= 51 && vitorias <= 80) {
    playerRank = "Ouro";
    return { saldo, playerRank };
} else if (vitorias >= 81 && vitorias <= 90) {
    playerRank = "Diamante";
    return { saldo, playerRank };
} else if (vitorias >= 91 && vitorias <= 100) {
    playerRank = "Lendário";
    return { saldo, playerRank };
} else if (vitorias >= 101) {  
    playerRank = "Imortal";
    return { saldo, playerRank };
}
}



console.log("O jogador tem o saldo de " + resultado.saldo + " pontos e está no rank " + resultado.playerRank);

