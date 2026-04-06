const nome = prompt("Digite o Nome do Funcionario: ");
const nivelF = parseFloat(prompt("Qual é o nivel do funcionario (1, 2, 3): "))
const valor = parseFloat(prompt("Qual foi a quantidade vendida pelo funcionario " + nome + ":"))


if (nivelF === 1) {
    if (valor > 80000) {
        alert("O vendedor " + nome + ", nível I foi promovido ao nível II");
    } 
    else if (valor > 50000) {
        alert("A bonificação será de 35%");
    } 
    else if (valor > 20000) {
        alert("A bonificação será de 20%");
    } 
    else if (valor < 5000) {
        alert("O vendedor " + nome + ", nível I, está em risco de demissão.");
    }
} 

if(nivelF === 2) {
    if(valor > 200000) {
        alert("O vendedor " + nome + ", nível II, foi promovido ao nível III")
    }
    else if(valor > 120000) {
        alert("A bonificação será de 40%")
    } 
    else if(valor > 90000) {
        alert("A bonificação será de 25%")
    }
    else if(valor < 50000) {
        alert("O vendedor " + nome + ", nível II, está em risco de virar nível I.")
    }
}

if(nivelF === 3) {
    if(valor > 500000) {
        alert("O vendedor " + nome + ", nível III, virou o dono da firma!")
    }
    else if(valor > 250000) {
        alert("A bonificação será de 45%")
    }
    else if(valor > 210000) {
        alert("A bonificação será de 30%")
    }
    else if(valor < 100000) {
        alert("O vendedor " + nome + ", nível III, está em risco de virar nível II")
    }
}