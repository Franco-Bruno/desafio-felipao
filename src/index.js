console.log('Classificador de nível de Herói.\n')

let nome = 'Ikki de Fênix';
let nivelXP = 2000;
const frase = 'O Herói de nome ' + nome + ' está no nível de ';

console.log('O Herói selecionado faz parte do anime Cavaleiros do Zodíaco.\n')

if(nivelXP <= 1000){
    console.log(frase + 'Ferro.');
} else if (nivelXP >=1001 && nivelXP <= 2000){
    console.log(frase + 'Bronze.');
} else if (nivelXP >=2001 && nivelXP <=5000){
    console.log(frase + 'Prata.');
} else if (nivelXP >= 5001 && nivelXP <=7000){
    console.log(frase + 'Ouro');
} else if (nivelXP >=7001 && nivelXP <=8000){
    console.log(frase + 'Platina');
} else if (nivelXP >=8001 && nivelXP <=9000){
    console.log(frase + 'Ascendente.');
} else if (nivelXP >=9001 && nivelXP <=10000){
    console.log(frase + 'Imortal.');
} else if (nivelXP >= 10001){
    console.log(frase + 'Radiante.');
}
