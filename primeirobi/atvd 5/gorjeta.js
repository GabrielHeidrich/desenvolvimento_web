// 1. Definindo os valores iniciais
const valorConta = 100; // valor da conta em reais
const percentualGorjeta = 15; // percentual da gorjeta

// 2. Calculando a gorjeta
const valorGorjeta = valorConta * (percentualGorjeta / 100);

// 3. Calculando o valor total
const valorTotal = valorConta + valorGorjeta;

// 4. Exibindo o resultado
console.log(
  `Valor da Conta: R$${valorConta.toFixed(2)}, ` +
  `Gorjeta (${percentualGorjeta}%): R$${valorGorjeta.toFixed(2)}, ` +
  `Total a pagar: R$${valorTotal.toFixed(2)}`
);
