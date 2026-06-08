import type { PokemonResumo } from "../models/Pokemon.js";
import { BoxService } from "../services/BoxService.js";
import { formatarPokemon } from "../utils/textFormatters.js";

export class TerminalController {
  constructor(
    private readonly boxService: BoxService
  ) {}

  async adicionar(pokemon: PokemonResumo): Promise<void> {
    const catalogo = await this.boxService.carregar();

    const existe = catalogo.some(
      (item) => item.id === pokemon.id
    );

    if (existe) {
      console.log(
        `[AVISO] ${pokemon.nome} já está no catálogo.`
      );
      return;
    }

    catalogo.push(pokemon);

    await this.boxService.salvar(catalogo);

    console.log(
      `[OK] ${pokemon.nome} adicionado ao catálogo.`
    );
  }

  async listar(): Promise<void> {
    const catalogo = await this.boxService.carregar();

    if (catalogo.length === 0) {
      console.log("[AVISO] Catálogo vazio.");
      return;
    }

    console.log("\nCatálogo atual:\n");

    catalogo.forEach((pokemon) => {
      console.log(formatarPokemon(pokemon));
    });
  }

  async remover(id: number): Promise<void> {
    const catalogo = await this.boxService.carregar();

    const existe = catalogo.some(
      (pokemon) => pokemon.id === id
    );

    if (!existe) {
      console.log(
        "[AVISO] Nenhum Pokémon encontrado com esse ID."
      );
      return;
    }

    const atualizado = catalogo.filter(
      (pokemon) => pokemon.id !== id
    );

    await this.boxService.salvar(atualizado);

    console.log(
      "[OK] Pokémon removido do catálogo."
    );
  }
}