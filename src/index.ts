import { ArraySimples } from "./ArraySimples";

// Função auxiliar para exibir resultados
function testar<T>(descricao: string, entrada: T[]) {
  const arraySimples = new ArraySimples<T>(entrada);
  console.log(`${descricao} -> Entrada:`, entrada, " Saída:", arraySimples.removeDuplicados());
}

// 🔹 Casos de teste
testar("Números com repetidos", [1, 2, 2, 3, 4, 4, 5]);
testar("Números todos iguais", [7, 7, 7, 7]);
testar("Array vazio", []);
testar("Strings com repetidos", ["maçã", "banana", "maçã", "laranja"]);
testar("Strings misturadas", ["a", "b", "a", "c", "b"]);
testar("Tipos mistos", [1, "1", 2, "2", 1, "1"]);
