import { readFile, writeFile } from "node:fs/promises";
import type { PokemonResumo } from "../models/Pokemon.js";

export class BoxService {
  private readonly caminhoArquivo = "./pc_box.json";

  async carregar(): Promise<PokemonResumo[]> {
    try {
      const dados = await readFile(
        this.caminhoArquivo,
        "utf-8"
      );

      return JSON.parse(dados);
    } catch {
      return [];
    }
  }

  async salvar(
    pokemons: PokemonResumo[]
  ): Promise<void> {
    await writeFile(
      this.caminhoArquivo,
      JSON.stringify(pokemons, null, 2)
    );
  }
}