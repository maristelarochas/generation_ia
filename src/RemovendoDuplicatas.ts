/*
Objetivo: Desenvolver uma classe em TypeScript que remova elementos duplicados de um array, 
retornando apenas elementos únicos, sem usar set, aplicando a lógica no array.

Exemplos de entrada e saída: 
Exemplo 1: [1, 2, 2, 3, 4, 4, 5] -> [1, 2, 3, 4, 5]
Exemplo 2: ["maçã", "banana", "maçã", "laranja"] -> ["maçã", "banana", "laranja"]

Recursos/ferramentas: node.je, typescript

Detalhes:
1. Criar uma classe ArraySimples que:
    a) Receba um array no construtor
    b) Tenha um método removeDuplicados() que retorne um array apenas com elementos únicos
    c) Atenda as boas práticas de POO com TypeScript.


2. Testar a classe com diferentes casos:
    a) Arrays vazios
    b) Arrays com todos os elementos iguais
    c) Arrays com elementos repetidos aleatoriamente
    d) Arrays com tipos primitivos diferentes e repetidos

3. Agir para:
    a) Auxiliar na implementação dos métodos
    b) Correção de erros
    c) Otimização da solução
*/

//Como o objetivo é poder remover duplicados de arrays com diferentes tipos de dados,
//utilizei generico para permitir que a classe trabalhe com qualquer tipo de array.

class ArraySimples<T> {
  private _dados: T[];

// Após declarar a minha variável privada, armazenei o valor recebido no construtor nela.
  constructor(dados: T[]) {
    this._dados = dados;
  }

// Criei um metodo para acessar cada item do array
  public removeDuplicados(): T[] {
    const resultado: T[] = [];

      for (let i = 0; i < this._dados.length; i++) {
    // Aqui, estou percorrendo meu array e adicionando o valor de cada índice a uma variável temporária para comparar.
      const elemento = this._dados[i];
      let duplicado = false;

      for (let j = 0; j < resultado.length; j++) {
        if (resultado[j] === elemento) {
          duplicado = true;
          break;
        }
      }

      if (!duplicado && elemento !== undefined) {
        resultado.push(elemento);
      }
    }
    return resultado;
  }
}

// Entrando com os dados dos exemplos do documento, para facilitar fiz um array de objetos, com duas propriedades: tipo e entrada.
const exemplos = [
  { tipo: "Números", entrada: [1, 2, 2, 3, 4, 4, 5] },
  { tipo: "Números", entrada: [7, 7, 7, 7] },
  { tipo: "Números", entrada: [] },
  { tipo: "Strings", entrada: ["maçã", "banana", "maçã", "laranja"] },
  { tipo: "Strings", entrada: ["a", "b", "a", "c", "b"] },
  { tipo: "Mistos", entrada: [1, "1", 2, "2", 1] },
];

// Minha saída será exibida no console, percorrendo todos os objetos do array exemplos.:
exemplos.forEach((exemplo, index) => {

    // Vou instanciar a classe ArraySimples, passando o array de entrada do exemplo atual.
  const arraySimples = new ArraySimples(exemplo.entrada);
  const resultado = arraySimples.removeDuplicados();

  console.log(`\nExemplo: ${index + 1} - Tipo: ${exemplo.tipo}`);
  console.log(`Entrada: ${JSON.stringify(exemplo.entrada)}`);
  console.log(`Saída: ${JSON.stringify(resultado)}`);
});
