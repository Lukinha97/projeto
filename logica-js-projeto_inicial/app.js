alert('Bem vindo ao progama da Ford');
let distanciaPercorrida = parseFloat(prompt('Qual a distância percorrida da sua casa até seu trabalho (em km)?'));
let consumoMedio = parseFloat(prompt(' Qual o cosumo médio do seu veículo (em km/L)?')); 
let consumoNecessario = distanciaPercorrida/consumoMedio;
  console.log(consumoNecessario);
alert(` O consumo necessário é ${consumoNecessario} Litros`);
let quantidadePostos = parseInt(prompt('Em quantos postos você pesquisou?'));
 
