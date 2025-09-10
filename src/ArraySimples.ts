export class ArraySimples<T> {
  private valores: T[];

  constructor(valores: T[]) {
    this.valores = valores;
  }

  public removeDuplicados(): T[] {
    const unicos: T[] = [];

    for (const item of this.valores) {
      // Verifica se o item já existe no array de únicos
      if (!unicos.includes(item)) {
        unicos.push(item);
      }
    }

    return unicos;
  }
}
